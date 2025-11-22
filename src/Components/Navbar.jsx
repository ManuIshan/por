import React, { useState, useEffect } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import "./Navbar.css";
import Contact from "../pages/contact/Contact";

function Navbar() {
  const [contactOpen, setContactOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <nav className="navbar">

      <div className="nav-left">
        <img src="/myphoto.jpeg" alt="navbar img" className="nav-img" />
      </div>

      <div className="nav-links desktop-only">
        <a href="#home"><span>HOME</span></a>
        <a href="#services"><span>SERVICES</span></a>
        <a href="#work"><span>WORK</span></a>
        <a href="#pricing"><span>PRICING</span></a>
      </div>

      <div className="nav-right">

        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className="contact-btn" data-text="CONTACT" onClick={() => setContactOpen(true)}>
          <span>CONTACT</span>
        </button>

        <button className="hamburger mobile-only" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <a href="#home" onClick={() => setMenuOpen(false)}>HOME</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>SERVICES</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>WORK</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>PRICING</a>
        </div>
      )}

      {contactOpen && (
        <>
          <div className="contact-overlay" onClick={() => setContactOpen(false)}></div>

          <div className="contact-modal">
            <Contact onClose={() => setContactOpen(false)} />
          </div>
        </>
      )}

    </nav>
  );
}

export default Navbar;
