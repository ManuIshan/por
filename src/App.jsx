import './App.css';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './pages/home/Home';
import Service from './pages/services/Service';
import Work from './pages/work/Work';
import Pricing from './pages/pricing/Pricing';
import Footer from './Components/Footer';
import Contact from './pages/contact/Contact';
import { useState } from 'react';

function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <Router>
      {contactOpen && (
        <>
          <div className="contact-overlay" onClick={() => setContactOpen(false)} />
          <div className="contact-modal">
            <Contact onClose={() => setContactOpen(false)} />
          </div>
        </>
      )}

      <div className="page-wrapper">
        <Navbar setContactOpen={setContactOpen} />
        <Home />
        <Service />
        <Work />
        <Pricing />
        <Footer />
      </div>

      <div className="footer-wrapper"></div>

      <div className="bottom-gradient"></div>

    </Router>
  );
}

export default App;
