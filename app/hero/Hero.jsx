"use client";

import { useEffect, useMemo, useState } from "react";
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

  const banners = [
    {
      id: 1,
      image: "/d1.webp",
      title: "",
      subtitle:
        "",
    },
    {
      id: 2,
      image: "/d2.webp",
      title: "",
      subtitle:
        "",
    },
    {
      id: 3,
      image: "/d3.webp",
      title: "",
      subtitle:
        "",
    },
  ];

  /* ==========================================
     Banner
  ========================================== */

  const [currentBanner, setCurrentBanner] =
    useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) =>
        (prev + 1) % banners.length
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [banners.length]);

  const activeBanner = useMemo(
    () => banners[currentBanner],
    [currentBanner]
  );

  /* ==========================================
     Form State
  ========================================== */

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

    // router.push("/cars");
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

          {/* Part 2 starts here */}
          {/* ==========================================
              Hero Content
          ========================================== */}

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

          {/* ==========================================
              Desktop Search Card
          ========================================== */}

          <div className="hero-search-card">

            {/* =========================
                City Tabs
            ========================= */}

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

            {/* =========================
                Trip Types
            ========================= */}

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

            {/* =========================
                Booking Row
            ========================= */}

            <div className="booking-row">

              {/* Date */}

              <div className="booking-box">

                <span className="booking-label">

                  <FaCalendarAlt />

                  DATES

                </span>

                <h4>{pickupDate}</h4>

              </div>

              {/* Pickup Time */}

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

          {/* ==========================================
              Mobile Search Card
              (Part 3 starts here)
          ========================================== */}
                    {/* ==========================================
              Mobile Search Card
          ========================================== */}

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

            {/* Pickup Date */}

            <div className="mobile-field">

              <label>Pickup Date</label>

              <input
                type="date"
                onChange={(e) =>
                  setPickupDate(e.target.value)
                }
              />

            </div>

            {/* Pickup Time */}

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