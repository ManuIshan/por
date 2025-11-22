import React from "react";
import "./Contact.css";
import { X } from "lucide-react";

function Contact({ onClose }) {
  return (
    <div className="contact-box">

      <button className="contact-close" onClick={onClose}>
        <X size={20} />
      </button>

      <h2 className="contact-title">Let's work together</h2>

      <div className="form-grid">
        <div className="form-group">
          <label>NAME</label>
          <input type="text" placeholder="John Doe" />
        </div>

        <div className="form-group">
          <label>EMAIL</label>
          <input type="email" placeholder="Email" />
        </div>
      </div>

      <div className="form-group">
        <label>SUBJECT</label>
        <input type="text" placeholder="Type of project" />
      </div>

      <div className="form-group">
        <label>MESSAGE</label>
        <textarea placeholder="Tell us about your project"></textarea>
      </div>

      <div className="terms">
        <input type="checkbox" />
        <p>
          By sending this form, I agree to the{" "}
          <a href="#">Terms of Service</a> and{" "}
          <a href="#">Privacy Policy</a>.
        </p>
      </div>

      <button className="send-btn">Send Inquiry</button>
    </div>
  );
}

export default Contact;
