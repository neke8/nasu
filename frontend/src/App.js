import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Agency from './pages/Agency';
import Contact from './pages/Contact';
import Services from './pages/Services';
import About from './pages/About';
import Offerings from './pages/Offerings';
import BlogIndex from './pages/BlogIndex';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Agency />} />
          <Route path="/agency" element={<Agency />} />
          <Route path="/agency/services" element={<Services />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/management/about" element={<About />} />
          <Route path="/agency/about" element={<About />} />
          <Route path="/offerings" element={<Offerings />} />
          <Route path="/management/offerings" element={<Offerings />} />
          <Route path="/what-we-offer" element={<Offerings />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/agency/blog" element={<BlogIndex />} />
          <Route path="/management/blog" element={<BlogIndex />} />
          <Route path="/enquiry" element={<Contact />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
