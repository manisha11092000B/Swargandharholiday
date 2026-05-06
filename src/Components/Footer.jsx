import React from "react";
import "./Footer.css";
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";

function Footer() {
  return (
    <footer id="Footer" className="footer-section">
      <div className="container">
        <div className="row text-center text-md-start">

          {/* 📍 Address */}
          <div className="col-md-4 mb-4">
            <h5>Our Address</h5>
            <p>
              <FaMapMarkerAlt className="me-2" />
              Donde Tarf Nandgaon, Murud, Maharashtra 402401
            </p>
          </div>

          {/* 📞 Contact */}
          <div className="col-md-4 mb-4">
            <h5>Contact</h5>

            <p>
              <FaPhoneAlt className="me-2" />
              <a href="tel:+917276570788">+91 7276570788</a>
            </p>

            <p>
              <FaWhatsapp className="me-2 text-success" />
              <a
                href="https://wa.me/917276570788"
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </a>
            </p>
          </div>

          {/* 🧾 About */}
          <div className="col-md-4 mb-4">
            <h5>Swar gandhar holiday</h5>
            <p>Comfortable & Affordable Stay for Visitor.</p>
          </div>

        </div>

        {/* Bottom */}
        <div className="footer-bottom text-center mt-4">
          <p>
            © 2026 Swar gandhar holiday | Made by <span>KA IT Solution</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;