import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Agency from './pages/Agency';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Agency />} />
          <Route path="/agency" element={<Agency />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
