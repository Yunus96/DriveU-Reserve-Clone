"use client";

import { useState } from "react";
import {
  FaCalendarAlt,
  FaClock,
  FaSearch,
  FaArrowRight,
} from "react-icons/fa";
import "./Hero.css";

export default function Hero() {
  /* ==========================================
     Data
  ========================================== */

  const cities = [
    "Bangalore",
    "Mumbai",
    "Hyderabad",
    "Delhi",
    "Chennai",
    "Pune",
    "Kolkata",
  ];

  const tripTypes = [
    "Airport",
    "In-City",
    "Outstation",
  ];

  const   banners =[
    {
      id: 2,
      title: "Airport Arrivals\nto Doorstep",
      subtitle:
        "Skip the airport taxi queue. Book a professional chauffeur-driven ride and travel comfortably.",
      image: "/d3.webp",
    },
    {
      id: 3,
      title: "",
      subtitle:
        "",
      image: "/d2.webp",
    },
    {
      id: 4,
      title: "Travel Beyond\nCity Limits",
      subtitle:
        "Book chauffeur-driven outstation rides with transparent pricing and reliable service.",
      image: "/d1.webp",
    }
  ]


  /* ==========================================
     State
  ========================================== */

  const [currentBanner, setCurrentBanner] =
    useState(1);

  const [selectedCity, setSelectedCity] =
    useState("Bangalore");

  const [selectedTripType, setSelectedTripType] =
    useState("Outstation");

  const [pickupDate, setPickupDate] =
    useState("29 Jun – 30 Jun, 26");

  const [pickupTime, setPickupTime] =
    useState("10:00 AM");

  /* ==========================================
     Handlers
  ========================================== */

  const activeBanner =
    banners[currentBanner];

  const handleCityChange = (city) => {
    setSelectedCity(city);
  };

  const handleTripType = (type) => {
    setSelectedTripType(type);
  };

  const handleSearch = () => {
    console.log({
      city: selectedCity,
      tripType: selectedTripType,
      pickupDate,
      pickupTime,
    });

    // router.push("/cars")
  };

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${activeBanner.image})`,
      }}
    >
      <div className="hero-overlay">

        <div className="hero-container">

          {/* Hero Content Starts Here */}
          {/* ========================= */}
          {/* Left Content */}
          {/* ========================= */}

          <div className="hero-content">

            <h1>
              {activeBanner.title
                .split("\n")
                .map((line, index) => (
                  <span key={index}>
                    {line}
                    <br />
                  </span>
                ))}
            </h1>

            <p>{activeBanner.subtitle}</p>

          </div>

          {/* ========================= */}
          {/* Desktop Booking Card */}
          {/* ========================= */}

          <div className="hero-search-card">

            {/* ========================= */}
            {/* City Tabs */}
            {/* ========================= */}

            <div className="city-tabs">

              {cities.map((city) => (

                <button
                  key={city}
                  className={
                    selectedCity === city
                      ? "city-tab active"
                      : "city-tab"
                  }
                  onClick={() =>
                    handleCityChange(city)
                  }
                >
                  {city}
                </button>

              ))}

            </div>

            {/* ========================= */}
            {/* Trip Types */}
            {/* ========================= */}

            <div className="trip-types">

              {tripTypes.map((type) => (

                <button
                  key={type}
                  className={
                    selectedTripType === type
                      ? "trip-btn active"
                      : "trip-btn"
                  }
                  onClick={() =>
                    handleTripType(type)
                  }
                >
                  {type}
                </button>

              ))}

            </div>

            {/* ========================= */}
            {/* Booking Inputs */}
            {/* ========================= */}

            <div className="booking-row">

              {/* Date */}

              <div className="booking-box">

                <span className="booking-label">

                  <FaCalendarAlt />

                  DATES

                </span>

                <h4>{pickupDate}</h4>

              </div>

              {/* Time */}

              <div className="booking-box">

                <span className="booking-label">

                  <FaClock />

                  PICKUP TIME

                </span>

                <h4>{pickupTime}</h4>

              </div>

              {/* Search */}

              <button
                className="search-button"
                onClick={handleSearch}
              >

                <FaSearch />

                Search

                <FaArrowRight />

              </button>

            </div>

          </div>

          {/* ========================= */}
          {/* Mobile Layout Starts Here */}
          {/* ========================= */}
                    {/* ========================= */}
          {/* Mobile Booking Card */}
          {/* ========================= */}

          <div className="hero-search-mobile">

            {/* City */}

            <div className="mobile-field">

              <label>City</label>

              <select
                value={selectedCity}
                onChange={(e) =>
                  setSelectedCity(e.target.value)
                }
              >
                {cities.map((city) => (
                  <option
                    key={city}
                    value={city}
                  >
                    {city}
                  </option>
                ))}
              </select>

            </div>

            {/* Trip Type */}

            <div className="mobile-field">

              <label>Trip Type</label>

              <select
                value={selectedTripType}
                onChange={(e) =>
                  setSelectedTripType(e.target.value)
                }
              >
                {tripTypes.map((type) => (
                  <option
                    key={type}
                    value={type}
                  >
                    {type}
                  </option>
                ))}
              </select>

            </div>

            {/* Date */}

            <div className="mobile-field">

              <label>Pickup Date</label>

              <input
                type="date"
                onChange={(e) =>
                  setPickupDate(e.target.value)
                }
              />

            </div>

            {/* Time */}

            <div className="mobile-field">

              <label>Pickup Time</label>

              <input
                type="time"
                defaultValue="10:00"
                onChange={(e) =>
                  setPickupTime(e.target.value)
                }
              />

            </div>

            <button
              className="mobile-search-btn"
              onClick={handleSearch}
            >

              <FaSearch />

              Search

            </button>

          </div>

        </div>

      </div>

    </section>

  );

}