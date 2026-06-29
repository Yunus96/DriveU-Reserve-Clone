"use client";

import "./Hero.css";
import {
  FaCalendarAlt,
  FaClock,
  FaSearch,
  FaArrowRight,
} from "react-icons/fa";

export default function Hero() {
  const cities = [
    "Bangalore",
    "Mumbai",
    "Hyderabad",
    "Delhi",
    "Chennai",
    "Pune",
    "Kolkata",
  ];

  const rideTypes = ["Airport", "In-City", "Outstation"];

  return (
    <section className="hero">

      <div className="overlay"></div>

      <div className="hero-content">

        <div className="hero-text">

        </div>

        <div className="booking-card">

          {/* Cities */}

          <div className="city-tabs">
            {cities.map((city, index) => (
              <button
                key={city}
                className={index === 0 ? "active" : ""}
              >
                {city}
              </button>
            ))}
          </div>

          {/* Ride Type */}

          <div className="ride-tabs">
            {rideTypes.map((type) => (
              <button key={type}>{type}</button>
            ))}
          </div>

          {/* Form */}

          <div className="booking-form">

            <div className="input-box">
              <label>
                <FaCalendarAlt />
                Dates
              </label>

              <input
                type="text"
                value="27 Jun - 28 Jun, 26"
                readOnly
              />
            </div>

            <div className="input-box">
              <label>
                <FaClock />
                Pickup Time
              </label>

              <input
                type="text"
                value="10:00 AM"
                readOnly
              />
            </div>

            <button className="search-btn">
              <FaSearch />
              Search
              <FaArrowRight />
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}