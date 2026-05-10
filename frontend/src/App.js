import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Agency from './pages/Agency';
import Contact from './pages/Contact';
import Services from './pages/Services';
import About from './pages/About';
import Offerings from './pages/Offerings';
import BlogIndex from './pages/BlogIndex';
import LegalPage from './pages/LegalPage';
import { privacyPolicy, termsOfService, cookiePolicy } from './data/legal';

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
          <Route path="/privacy-policy" element={<LegalPage doc={privacyPolicy} />} />
          <Route path="/agency/privacy-policy" element={<LegalPage doc={privacyPolicy} />} />
          <Route path="/management/privacy-policy" element={<LegalPage doc={privacyPolicy} />} />
          <Route path="/terms-conditions" element={<LegalPage doc={termsOfService} />} />
          <Route path="/terms" element={<LegalPage doc={termsOfService} />} />
          <Route path="/agency/terms-conditions" element={<LegalPage doc={termsOfService} />} />
          <Route path="/management/terms-conditions" element={<LegalPage doc={termsOfService} />} />
          <Route path="/cookie-policy" element={<LegalPage doc={cookiePolicy} />} />
          <Route path="/agency/cookie-policy" element={<LegalPage doc={cookiePolicy} />} />
          <Route path="/management/cookie-policy" element={<LegalPage doc={cookiePolicy} />} />
          <Route path="/enquiry" element={<Contact />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
