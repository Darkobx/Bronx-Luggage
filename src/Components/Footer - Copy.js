// Footer.jsx

import React from "react";
import "../CSS/Footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* BRAND SECTION */}
        <div className="footer-section">
          <h2 className="footer-logo">BRONX</h2>

          <p className="footer-text">
            THE BRONX crafts luxury luggage for travelers
            who move with confidence, elegance, and purpose.

            Built for every journey — designed to leave
            a lasting impression.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-sectionQ">
          <h3 className="footer-title">Quick Links</h3>

          <Link to="/" className="footer-link">
            Home
          </Link>

          <Link to="/about" className="footer-link">
            About
          </Link>

          <Link to="/contact" className="footer-link">
            Contact
          </Link>
        </div>

        {/* CONTACT */}
        <div className="footer-sectionC">
          <h3 className="footer-title">Contact</h3>

          <p className="footer-text">
            Lagos, Nigeria
          </p>

          <p className="footer-text">
            info@bronx.com
          </p>

          <p className="footer-text">
            +234 800 000 0000
          </p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        © 2026 BRONX. All Rights Reserved.
      </div>

    </footer>
  );
}