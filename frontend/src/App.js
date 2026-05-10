import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Agency from './pages/Agency';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Agency />} />
          <Route path="/agency" element={<Agency />} />
          <Route path="/enquiry" element={<Contact />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
