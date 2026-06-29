"use client";

import Link from "next/link";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Explore Rides", href: "/cars" },
    { name: "Create Package", href: "/package" },
    { name: "Events", href: "/events" },
  ];

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <Link href="/" className="logo">
          <img src="/DriveU-Reserve-Logo.svg" alt="DriveU Reserve" />
        </Link>

        {/* Desktop Navigation */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              className={index === 0 ? "active-link" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}

          {/* Mobile Sign In */}
          <Link
            href="/auth"
            className="mobile-signin"
            onClick={() => setMenuOpen(false)}
          >
            Sign In
          </Link>
        </nav>

        {/* Desktop Button */}
        <Link href="/auth" className="signin-btn">
          Sign In
        </Link>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </header>
  );
}