from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Literal
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
PROJECT_ROOT = ROOT_DIR.parent
FRONTEND_BUILD_DIR = PROJECT_ROOT / "frontend" / "build"
load_dotenv(ROOT_DIR / '.env')

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

try:
    from motor.motor_asyncio import AsyncIOMotorClient
    MOTOR_IMPORT_ERROR = None
except Exception as exc:
    AsyncIOMotorClient = None
    MOTOR_IMPORT_ERROR = exc


def _get_database():
    if AsyncIOMotorClient is None:
        logger.warning("MongoDB driver is unavailable. API write/read routes will return 503 until the motor dependency imports correctly.")
        if MOTOR_IMPORT_ERROR is not None:
            logger.warning("Motor import error: %s", MOTOR_IMPORT_ERROR)
        return None, None
    mongo_url = os.environ.get("MONGO_URL")
    db_name = os.environ.get("DB_NAME")
    if not mongo_url or not db_name:
        logger.warning("MongoDB is not configured. API write/read routes will return 503 until MONGO_URL and DB_NAME are set.")
        return None, None
    mongo_client = AsyncIOMotorClient(mongo_url)
    return mongo_client, mongo_client[db_name]


client, db = _get_database()

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


def require_database():
    if db is None:
        raise HTTPException(status_code=503, detail="Database is not configured")
    return db

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    database = require_database()
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await database.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    database = require_database()
    # Exclude MongoDB's _id field from the query results
    status_checks = await database.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# ---------- Enquiries ----------
class EnquiryCreate(BaseModel):
    type: Literal['talent', 'brand'] = 'talent'
    firstName: str = Field(..., min_length=1, max_length=80)
    lastName: str = Field(..., min_length=1, max_length=80)
    phone: str = Field(..., min_length=4, max_length=40)
    email: EmailStr
    instagram: Optional[str] = ''
    tiktok: Optional[str] = ''
    facebook: Optional[str] = ''
    youtube: Optional[str] = ''
    company: Optional[str] = ''
    role: Optional[str] = ''
    niche: Optional[str] = ''
    followers: Optional[str] = ''
    budget: Optional[str] = ''
    timeline: Optional[str] = ''
    platforms: List[str] = Field(default_factory=list)
    message: Optional[str] = ''


class Enquiry(EnquiryCreate):
    model_config = ConfigDict(extra='ignore')
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    createdAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


@api_router.post("/enquiries", response_model=Enquiry, status_code=201)
async def create_enquiry(payload: EnquiryCreate):
    database = require_database()
    obj = Enquiry(**payload.model_dump())
    doc = obj.model_dump()
    doc['createdAt'] = doc['createdAt'].isoformat()
    try:
        await database.enquiries.insert_one(doc)
    except Exception as e:
        logger.exception("Failed to insert enquiry")
        raise HTTPException(status_code=500, detail="Failed to save enquiry")
    return obj


@api_router.get("/enquiries", response_model=List[Enquiry])
async def list_enquiries(limit: int = 100):
    database = require_database()
    items = await database.enquiries.find({}, {"_id": 0}).sort("createdAt", -1).to_list(limit)
    for it in items:
        if isinstance(it.get('createdAt'), str):
            try:
                it['createdAt'] = datetime.fromisoformat(it['createdAt'])
            except Exception:
                pass
    return items


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
@app.get("/health")
async def healthcheck():
    return {
        "status": "ok",
        "frontend_built": FRONTEND_BUILD_DIR.exists(),
        "database_driver_available": AsyncIOMotorClient is not None,
        "database_configured": db is not None,
    }


if FRONTEND_BUILD_DIR.exists():
    assets_dir = FRONTEND_BUILD_DIR / "static"
    if assets_dir.exists():
        app.mount("/static", StaticFiles(directory=assets_dir), name="static")

    @app.get("/{full_path:path}", include_in_schema=False)
    async def serve_frontend(full_path: str):
        requested_path = FRONTEND_BUILD_DIR / full_path
        if full_path and requested_path.exists() and requested_path.is_file():
            return FileResponse(requested_path)
        return FileResponse(FRONTEND_BUILD_DIR / "index.html")

@app.on_event("shutdown")
async def shutdown_db_client():
    if client is not None:
        client.close()
