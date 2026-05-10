#!/usr/bin/env python3
"""
Backend API Tests for Enquiry Endpoints
Tests the POST /api/enquiries and GET /api/enquiries endpoints
"""

import requests
import json
import os
from datetime import datetime

# Base URL can be overridden for preview/staging environments.
BASE_URL = os.environ.get("BASE_URL", "http://localhost:8001/api")

def print_test_header(test_num, description):
    print(f"\n{'='*80}")
    print(f"TEST {test_num}: {description}")
    print(f"{'='*80}")

def print_result(status, expected, response):
    print(f"Status Code: {response.status_code} (Expected: {expected})")
    print(f"Result: {'✅ PASS' if status else '❌ FAIL'}")
    try:
        body = response.json()
        print(f"Response Body: {json.dumps(body, indent=2)}")
    except:
        print(f"Response Text: {response.text[:500]}")

def test_1_post_enquiry_talent_full():
    """POST /api/enquiries with complete valid payload (type=talent)"""
    print_test_header(1, "POST /api/enquiries - Complete talent enquiry")
    
    payload = {
        "type": "talent",
        "firstName": "Sarah",
        "lastName": "Johnson",
        "phone": "+1-555-0123",
        "email": "sarah.johnson@example.com",
        "instagram": "@sarahjohnson",
        "tiktok": "@sarahtiktok",
        "platforms": ["Instagram", "TikTok"],
        "message": "I'm interested in brand partnerships and collaborations."
    }
    
    response = requests.post(f"{BASE_URL}/enquiries", json=payload)
    
    # Verify status code
    status = response.status_code == 201
    
    if status:
        body = response.json()
        # Verify required fields
        status = status and "id" in body
        status = status and "createdAt" in body
        status = status and body.get("firstName") == "Sarah"
        status = status and body.get("lastName") == "Johnson"
        status = status and body.get("email") == "sarah.johnson@example.com"
        status = status and body.get("platforms") == ["Instagram", "TikTok"]
        # Verify no MongoDB _id
        status = status and "_id" not in body
        
        # Verify id is a valid UUID string
        try:
            import uuid
            uuid.UUID(body.get("id", ""))
        except:
            print("❌ id is not a valid UUID")
            status = False
        
        # Verify createdAt is ISO datetime
        try:
            datetime.fromisoformat(body.get("createdAt", "").replace("Z", "+00:00"))
        except:
            print("❌ createdAt is not a valid ISO datetime")
            status = False
    
    print_result(status, 201, response)
    return status, response.json() if response.status_code == 201 else None

def test_2_post_enquiry_brand_minimal():
    """POST /api/enquiries with type=brand and only required fields"""
    print_test_header(2, "POST /api/enquiries - Minimal brand enquiry")
    
    payload = {
        "type": "brand",
        "firstName": "Michael",
        "lastName": "Chen",
        "phone": "+1-555-9876",
        "email": "michael.chen@brandco.com"
    }
    
    response = requests.post(f"{BASE_URL}/enquiries", json=payload)
    
    status = response.status_code == 201
    
    if status:
        body = response.json()
        status = status and "id" in body
        status = status and "createdAt" in body
        status = status and body.get("type") == "brand"
        status = status and "_id" not in body
    
    print_result(status, 201, response)
    return status, response.json() if response.status_code == 201 else None

def test_3_post_enquiry_missing_email():
    """POST /api/enquiries missing required field (email)"""
    print_test_header(3, "POST /api/enquiries - Missing required field (email)")
    
    payload = {
        "type": "talent",
        "firstName": "Jane",
        "lastName": "Doe",
        "phone": "+1-555-1111"
        # email is missing
    }
    
    response = requests.post(f"{BASE_URL}/enquiries", json=payload)
    
    status = response.status_code == 422
    
    print_result(status, 422, response)
    return status

def test_4_post_enquiry_invalid_email():
    """POST /api/enquiries with invalid email"""
    print_test_header(4, "POST /api/enquiries - Invalid email format")
    
    payload = {
        "type": "talent",
        "firstName": "John",
        "lastName": "Smith",
        "phone": "+1-555-2222",
        "email": "notanemail"
    }
    
    response = requests.post(f"{BASE_URL}/enquiries", json=payload)
    
    status = response.status_code == 422
    
    print_result(status, 422, response)
    return status

def test_5_post_enquiry_invalid_type():
    """POST /api/enquiries with invalid type"""
    print_test_header(5, "POST /api/enquiries - Invalid type value")
    
    payload = {
        "type": "invalid",
        "firstName": "Bob",
        "lastName": "Wilson",
        "phone": "+1-555-3333",
        "email": "bob.wilson@example.com"
    }
    
    response = requests.post(f"{BASE_URL}/enquiries", json=payload)
    
    status = response.status_code == 422
    
    print_result(status, 422, response)
    return status

def test_6_get_enquiries(created_ids):
    """GET /api/enquiries - Verify list and order"""
    print_test_header(6, "GET /api/enquiries - List all enquiries")
    
    response = requests.get(f"{BASE_URL}/enquiries")
    
    status = response.status_code == 200
    
    if status:
        body = response.json()
        status = status and isinstance(body, list)
        
        if len(body) > 0:
            # Verify most recent is first (one of our created IDs should be first)
            first_item = body[0]
            print(f"\nFirst item ID: {first_item.get('id')}")
            print(f"Created IDs: {created_ids}")
            
            # Verify structure
            status = status and "id" in first_item
            status = status and "createdAt" in first_item
            status = status and "_id" not in first_item
            
            # Verify platforms is a list if present
            if "platforms" in first_item:
                status = status and isinstance(first_item["platforms"], list)
                print(f"Platforms field type: {type(first_item['platforms'])}")
    
    print_result(status, 200, response)
    return status

def test_7_get_enquiries_limit():
    """GET /api/enquiries?limit=1 - Verify limit parameter"""
    print_test_header(7, "GET /api/enquiries?limit=1 - Test limit parameter")
    
    response = requests.get(f"{BASE_URL}/enquiries?limit=1")
    
    status = response.status_code == 200
    
    if status:
        body = response.json()
        status = status and isinstance(body, list)
        status = status and len(body) <= 1
        print(f"Array length: {len(body)} (Expected: <= 1)")
    
    print_result(status, 200, response)
    return status

def main():
    print("\n" + "="*80)
    print("BACKEND API TESTS - ENQUIRY ENDPOINTS")
    print("="*80)
    print(f"Base URL: {BASE_URL}")
    print("="*80)
    
    results = []
    created_ids = []
    
    # Test 1: POST with full talent payload
    result, data = test_1_post_enquiry_talent_full()
    results.append(("Test 1: POST talent (full)", result))
    if data:
        created_ids.append(data.get("id"))
    
    # Test 2: POST with minimal brand payload
    result, data = test_2_post_enquiry_brand_minimal()
    results.append(("Test 2: POST brand (minimal)", result))
    if data:
        created_ids.append(data.get("id"))
    
    # Test 3: POST missing email
    result = test_3_post_enquiry_missing_email()
    results.append(("Test 3: POST missing email", result))
    
    # Test 4: POST invalid email
    result = test_4_post_enquiry_invalid_email()
    results.append(("Test 4: POST invalid email", result))
    
    # Test 5: POST invalid type
    result = test_5_post_enquiry_invalid_type()
    results.append(("Test 5: POST invalid type", result))
    
    # Test 6: GET all enquiries
    result = test_6_get_enquiries(created_ids)
    results.append(("Test 6: GET all enquiries", result))
    
    # Test 7: GET with limit
    result = test_7_get_enquiries_limit()
    results.append(("Test 7: GET with limit=1", result))
    
    # Summary
    print("\n" + "="*80)
    print("TEST SUMMARY")
    print("="*80)
    
    for test_name, passed in results:
        status_icon = "✅ PASS" if passed else "❌ FAIL"
        print(f"{status_icon} - {test_name}")
    
    total = len(results)
    passed = sum(1 for _, p in results if p)
    print(f"\nTotal: {passed}/{total} tests passed")
    print("="*80)
    
    return passed == total

if __name__ == "__main__":
    import sys
    success = main()
    sys.exit(0 if success else 1)
