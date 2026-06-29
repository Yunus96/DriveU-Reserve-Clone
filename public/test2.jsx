"use client";

import { useMemo, useState } from "react";
import {
  FaMapMarkerAlt,
  FaClock,
  FaCalendarAlt,
  FaSearch,
  FaHeart,
  FaUsers,
  FaSuitcase,
  FaShieldAlt,
  FaLeaf,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer/Footer";
import "./cars.css";
import { cars, cities } from "./carsData";

export default function CarsPage() {

  /* ======================================
     Search Form State
  ====================================== */

  const [selectedCity, setSelectedCity] = useState("Bangalore");

  const [tripType, setTripType] = useState("Airport");

  const [startDate, setStartDate] = useState("2026-06-28");

  /* ======================================
     Search Result State
  ====================================== */

  const [searchCity, setSearchCity] = useState("Bangalore");

  const [searchTripType, setSearchTripType] =
    useState("Airport");

  const [searchDate, setSearchDate] =
    useState("2026-06-28");

  /* ======================================
     Filters
  ====================================== */

  const [favoritesOnly, setFavoritesOnly] =
    useState(false);

  const [selectedCarTypes, setSelectedCarTypes] =
    useState([]);

  const [selectedFuelTypes, setSelectedFuelTypes] =
    useState([]);

  const [price, setPrice] = useState(100000);

  const [passengers, setPassengers] =
    useState("any");

  /* ======================================
     Filter Handlers
  ====================================== */

  const toggleCarType = (type) => {

    setSelectedCarTypes((prev) =>
      prev.includes(type)
        ? prev.filter((item) => item !== type)
        : [...prev, type]
    );

  };

  const toggleFuelType = (type) => {

    setSelectedFuelTypes((prev) =>
      prev.includes(type)
        ? prev.filter((item) => item !== type)
        : [...prev, type]
    );

  };

  /* ======================================
     Search Button
  ====================================== */

  const handleSearch = () => {

    setSearchCity(selectedCity);

    setSearchTripType(tripType);

    setSearchDate(startDate);

  };

  /* ======================================
     Car Filtering
  ====================================== */

  const filteredCars = useMemo(() => {

    return cars.filter((car) => {

      if (car.city !== searchCity)
        return false;

      if (
        selectedCarTypes.length &&
        !selectedCarTypes.includes(car.type)
      )
        return false;

      if (
        selectedFuelTypes.length &&
        !selectedFuelTypes.includes(car.fuel)
      )
        return false;

      if (
        favoritesOnly &&
        !car.favorite
      )
        return false;

      if (car.price > price)
        return false;

      if (
        passengers === "4" &&
        car.passengers < 4
      )
        return false;

      if (
        passengers === "6" &&
        car.passengers < 6
      )
        return false;

      return true;

    });

  }, [
    searchCity,
    searchTripType,
    searchDate,
    selectedCarTypes,
    selectedFuelTypes,
    favoritesOnly,
    passengers,
    price,
  ]);

  return (
    <>
      <Navbar />

      <main className="cars-page">

        <div className="cars-container">
          {/* ======================================
              Search Summary
          ====================================== */}

          <div className="search-summary">

            {/* City */}

            <div className="summary-item">

              <FaMapMarkerAlt />

              <div>

                <small>City</small>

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

            </div>

            {/* Trip Type */}

            <div className="summary-item">

              <FaClock />

              <div>

                <small>Trip Type</small>

                <select
                  value={tripType}
                  onChange={(e) =>
                    setTripType(e.target.value)
                  }
                >
                  <option value="Airport">
                    Airport
                  </option>

                  <option value="Hourly Rental">
                    Hourly Rental
                  </option>

                  <option value="Outstation">
                    Outstation
                  </option>

                </select>

              </div>

            </div>

            {/* Date */}

            <div className="summary-item">

              <FaCalendarAlt />

              <div>

                <small>Start Date</small>

                <input
                  type="date"
                  value={startDate}
                  onChange={(e) =>
                    setStartDate(e.target.value)
                  }
                />

              </div>

            </div>

            {/* Search */}

            <button
              className="search-btn"
              onClick={handleSearch}
            >

              <FaSearch />

              Search

            </button>

          </div>

          {/* ======================================
              Layout
          ====================================== */}

          <div className="cars-layout">

            {/* ======================================
                Sidebar
            ====================================== */}

            <aside className="sidebar">

              {/* City */}

              <div className="filter-group">

                <h3>City</h3>

                <ul className="city-list">

                  {cities.map((city) => (

                    <li
                      key={city}
                      className={
                        selectedCity === city
                          ? "active"
                          : ""
                      }
                      onClick={() =>
                        setSelectedCity(city)
                      }
                    >
                      {city}
                    </li>

                  ))}

                </ul>

              </div>

              {/* Car Type */}

              <div className="filter-group">

                <h3>Car Type</h3>

                <label>

                  <input
                    type="checkbox"
                    checked={selectedCarTypes.includes(
                      "Sedan"
                    )}
                    onChange={() =>
                      toggleCarType("Sedan")
                    }
                  />

                  Sedan

                </label>

                <label>

                  <input
                    type="checkbox"
                    checked={selectedCarTypes.includes(
                      "SUV"
                    )}
                    onChange={() =>
                      toggleCarType("SUV")
                    }
                  />

                  SUV

                </label>

              </div>

              {/* Fuel Type */}

              <div className="filter-group">

                <h3>Fuel Type</h3>

                <label>

                  <input
                    type="checkbox"
                    checked={selectedFuelTypes.includes(
                      "Fossil Fuel"
                    )}
                    onChange={() =>
                      toggleFuelType(
                        "Fossil Fuel"
                      )
                    }
                  />

                  Fossil Fuel

                </label>

                <label>

                  <input
                    type="checkbox"
                    checked={selectedFuelTypes.includes(
                      "Electric"
                    )}
                    onChange={() =>
                      toggleFuelType(
                        "Electric"
                      )
                    }
                  />

                  Electric

                </label>

              </div>

              {/* Price */}

              <div className="filter-group">

                <h3>Price Per Day</h3>

                <div className="price-label">

                  Max ₹{price.toLocaleString()}

                </div>

                <input
                  type="range"
                  min="1000"
                  max="100000"
                  step="500"
                  value={price}
                  onChange={(e) =>
                    setPrice(
                      Number(e.target.value)
                    )
                  }
                />

              </div>

              {/* Passengers */}

              <div className="filter-group">

                <h3>Passengers</h3>

                <label>

                  <input
                    type="radio"
                    name="passengers"
                    checked={
                      passengers === "any"
                    }
                    onChange={() =>
                      setPassengers("any")
                    }
                  />

                  Any

                </label>

                <label>

                  <input
                    type="radio"
                    name="passengers"
                    checked={
                      passengers === "4"
                    }
                    onChange={() =>
                      setPassengers("4")
                    }
                  />

                  4+

                </label>

                <label>

                  <input
                    type="radio"
                    name="passengers"
                    checked={
                      passengers === "6"
                    }
                    onChange={() =>
                      setPassengers("6")
                    }
                  />

                  6+

                </label>

              </div>

            </aside>

            {/* Cars Content Starts Here */}
            <section className="cars-content"></section>
              <div className="cars-header">

                <h3>
                  {filteredCars.length} variants available
                </h3>

                <label className="favorite-toggle">

                  <input
                    type="checkbox"
                    checked={favoritesOnly}
                    onChange={() =>
                      setFavoritesOnly(!favoritesOnly)
                    }
                  />

                  <span>Favorites only</span>

                </label>

              </div>

              <div className="cars-list">

                {filteredCars.length === 0 ? (

                  <div className="empty-state">

                    <h2>No cars found</h2>

                    <p>
                      Try changing your filters.
                    </p>

                  </div>

                ) : (

                  filteredCars.map((car) => (

                    <div
                      className="car-card"
                      key={car.id}
                    >

                      {/* ========================= */}
                      {/* Car Image */}
                      {/* ========================= */}

                      <div className="car-image">

                        <img
                          src={car.image}
                          alt={car.name}
                        />

                      </div>

                      {/* ========================= */}
                      {/* Car Details */}
                      {/* ========================= */}

                      <div className="car-details">

                        <div className="car-top">

                          <div>

                            <h2>{car.name}</h2>

                            <span className="badge">
                              {car.type}
                            </span>

                          </div>

                          <button
                            className="wishlist-btn"
                          >
                            <FaHeart />
                          </button>

                        </div>

                        <div className="specs">

                          <span>
                            <FaUsers />
                            {car.passengers} Passengers
                          </span>

                          <span>
                            <FaSuitcase />
                            {car.bags} Bags
                          </span>

                          <span>
                            <FaLeaf />
                            {car.fuel}
                          </span>

                        </div>

                        <div className="features">

                          <span>
                            <FaShieldAlt />
                            No waiting charges
                          </span>

                          <span>
                            <FaLeaf />
                            Flight tracking included
                          </span>

                        </div>

                      </div>

                      {/* ========================= */}
                      {/* Price */}
                      {/* ========================= */}

                      <div className="price-box">

                        <h2>
                          ₹{car.price.toLocaleString()}
                        </h2>

                        <small>+ GST</small>

                        <button>
                          Book Now
                        </button>

                      </div>

                    </div>

                  ))

                )}

              </div>


          </div>

        </div>

      </main>

      <Footer />

    </>

  );

}