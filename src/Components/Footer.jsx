import React from "react";
import "./Footer.css";
import { Instagram, Dribbble, Linkedin, X } from "lucide-react";

function Footer() {
  return (
    <footer className="footer-wrapper">

      <div className="footer-left">
        <img
          src="/public/myphoto.jpeg"
          alt="Profile"
          className="footer-img"
        />

        <p className="footer-desc">
          Every project starts with a story. I turn those stories into digital
          experiences that feel effortless and expressive.
        </p>

        <div className="footer-icons">
          <a href="https://www.instagram.com/manuuishan?igsh=MWUyd3M3a2psc2VuYg=="><Instagram size={20} /></a>
          <a href="https://www.linkedin.com/in/manu-ishan-43a526361?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"><Linkedin size={20} /></a>
          <a href="https://x.com/manuhereee?s=21"><X size={20} /></a>
        </div>
      </div>

      <div className="footer-right">
        <h4 className="footer-heading">COMPANY</h4>

        <ul className="footer-links">
                      <li><a href="#home">Home</a></li>

          <li><a href="#services">Services</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>

    </footer>
  );
}

export default Footer;
