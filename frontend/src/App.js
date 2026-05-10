import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Agency from './pages/Agency';
import Contact from './pages/Contact';
import Services from './pages/Services';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Agency />} />
          <Route path="/agency" element={<Agency />} />
          <Route path="/agency/services" element={<Services />} />
          <Route path="/services" element={<Services />} />
          <Route path="/enquiry" element={<Contact />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
