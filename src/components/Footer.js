import React, { useState } from "react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import "./Footer.css";
import { FaCcVisa, FaCcMastercard, FaGooglePay } from "react-icons/fa";
import { SiPaytm } from "react-icons/si";
const Footer = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <h3 className="footer-heading">BE THE FIRST TO KNOW</h3>
        <p className="footer-text">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. this is simply dummy text.
        </p>
        <div className="subscribe">
          <input type="email" placeholder="Enter your e-mail..." />
          <button>SUBSCRIBE</button>
        </div>
        <div className="contact">
          <p>CALL US</p>
          <span>+44 221 133 5360 • customercare@mettamuse.com</span>
        </div>
        <div className="currency">
          <p>CURRENCY</p>
          <span>🇺🇸 USD</span>
        </div>
      </div>

      {/* COLLAPSIBLE SECTION - MOBILE */}
      <div className="footer-collapsible">
        <div className="footer-section">
          <button onClick={() => toggleSection("metta")} className="footer-toggle">
            mettä muse
            <span>{openSection === "metta" ? "−" : "+"}</span>
          </button>
          {openSection === "metta" && (
            <ul>
              <li>About Us</li>
              <li>Stories</li>
              <li>Artisans</li>
              <li>Boutiques</li>
              <li>Contact Us</li>
              <li>EU Compliances Docs</li>
            </ul>
          )}
        </div>

        <div className="footer-section">
          <button onClick={() => toggleSection("quick")} className="footer-toggle">
            QUICK LINKS
            <span>{openSection === "quick" ? "−" : "+"}</span>
          </button>
          {openSection === "quick" && (
            <ul>
              <li>Orders & Shipping</li>
              <li>Join/Login as a Seller</li>
              <li>Payment & Pricing</li>
              <li>Return & Refunds</li>
              <li>FAQs</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          )}
        </div>

        <div className="footer-section">
          <button onClick={() => toggleSection("follow")} className="footer-toggle">
            FOLLOW US
            <span>{openSection === "follow" ? "−" : "+"}</span>
          </button>
          {openSection === "follow" && (
            <div className="social-icons">
              <FaInstagram />
              <FaLinkedin />
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="footer-bottom">
        <p className="accepts">mettä muse ACCEPTS</p>
        <div className="payment-icons">
          <FaGooglePay size={28} />
  <SiPaytm size={28} />
  <FaCcVisa size={28} />
  <FaCcMastercard size={28} />
        </div>
        <p className="copyright">
          Copyright © 2023 mettamuse. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
