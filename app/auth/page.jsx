"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer/Footer";
import "./auth.css";

export default function AuthPage() {
  return (
    <>
      <Navbar />

      <main className="auth-page">
        <div className="auth-container">

          <h1>Welcome to DriveU Reserve</h1>

          <p className="subtitle">
            Enter your mobile number to get started
          </p>

          <div className="login-card">

            <label>Mobile Number</label>

            <div className="phone-input">

              <div className="country-code">
                <span className="flag">🇮🇳</span>
                <span>+91</span>
              </div>

              <input
                type="tel"
                placeholder="Enter mobile number"
                maxLength={10}
              />

            </div>

            <button className="otp-btn">
              Send OTP
            </button>

          </div>

          <p className="offer">
            Login to avail ₹500 discount on first booking.
          </p>

          <Link href="/" className="back-home">
            ← Back to home
          </Link>

        </div>
      </main>

      <Footer />
    </>
  );
}