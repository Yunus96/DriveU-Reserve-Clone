"use client";

import "./Footer.css";
import {
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaHeart,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left */}

        <div className="footer-brand">

          <img
            src="/DriveU-Reserve-Logo.svg"
            alt="DriveU Reserve"
            className="footer-logo"
          />

          <p>
            Pristine Cars. Vetted Chauffeurs.
            On Time. Every Time!
          </p>

          <div className="social-icons">

            <a href="#">
              <FaXTwitter />
            </a>

            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

            <a href="#">
              <FaYoutube />
            </a>

          </div>

        </div>

        {/* Customers */}

        <div className="footer-column">

          <h3>Customers</h3>

          <a href="#">Explore Rides</a>

          <a href="#">How It Works</a>

          <a href="#">FAQ</a>

          <a href="#">Testimonials</a>

        </div>

        {/* Company */}

        <div className="footer-column">

          <h3>Company</h3>

          <a href="#">Terms of Service</a>

          <a href="#">Privacy Policy</a>

          <a href="#">Refund and Cancellation Policy</a>

        </div>

        {/* About */}

        <div className="footer-column">

          <h3>About</h3>

          <a href="#">Team</a>

          <a href="#">Hire a Driver</a>

          <a href="#">Chat with Us</a>

        </div>

      </div>

      {/* Bottom */}

      <div className="footer-bottom">

        <div className="copyright">

          © DRIVEU MOBILITY SOLUTIONS PRIVATE LIMITED
          (Erstwhile "Humble Mobile Solutions Private Limited")
          <br />
          No.19, 3rd Floor, 1st Cross Road,
          KHB Colony, 5th Block Koramangala,
          Bengaluru 560095. All Rights Reserved.

        </div>

        <div className="made-in">

          Made with <FaHeart className="heart" /> in India

        </div>

      </div>

    </footer>
  );
}