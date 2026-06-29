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

  const [selectedCity, setSelectedCity] = useState("Bangalore");

  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const [selectedCarTypes, setSelectedCarTypes] = useState([]);

  const [selectedFuelTypes, setSelectedFuelTypes] = useState([]);

  const [price, setPrice] = useState(100000);

  const [passengers, setPassengers] = useState("any");

  /* ========================= */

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

  /* ========================= */

  const filteredCars = useMemo(() => {

    return cars.filter((car) => {

      if (car.city !== selectedCity) return false;

      if (
        selectedCarTypes.length &&
        !selectedCarTypes.includes(car.type)
      ) {
        return false;
      }

      if (
        selectedFuelTypes.length &&
        !selectedFuelTypes.includes(car.fuel)
      ) {
        return false;
      }

      if (favoritesOnly && !car.favorite) {
        return false;
      }

      if (car.price > price) {
        return false;
      }

      if (
        passengers === "4" &&
        car.passengers < 4
      ) {
        return false;
      }

      if (
        passengers === "6" &&
        car.passengers < 6
      ) {
        return false;
      }

      return true;

    });

  }, [
    selectedCity,
    selectedCarTypes,
    selectedFuelTypes,
    favoritesOnly,
    price,
    passengers,
  ]);

  return (
    <>
      <Navbar />

      <main className="cars-page">

        <div className="cars-container">

          {/* ========================= */}
          {/* Search Summary */}
          {/* ========================= */}

          <div className="search-summary">

            <div className="summary-item">

              <FaMapMarkerAlt />

              <div>

                <small>City</small>

                <strong>{selectedCity}</strong>

              </div>

            </div>

            <div className="summary-item">

              <FaClock />

              <div>

                <small>Trip Type</small>

                <strong>Airport</strong>

              </div>

            </div>

            <div className="summary-item">

              <FaCalendarAlt />

              <div>

                <small>Date</small>

                <strong>28 Jun 2026</strong>

              </div>

            </div>

            <button className="search-btn">

              <FaSearch />

              Search

            </button>

          </div>

          {/* ========================= */}

          <div className="cars-layout">

            {/* ========================= */}
            {/* Sidebar */}
            {/* ========================= */}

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

              {/* Fuel */}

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
                      toggleFuelType("Electric")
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

              {/* Passenger */}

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

            {/* Cars list starts here... (continued in Part 4B) */}
            {/* ========================= */}
            {/* Cars Content */}
            {/* ========================= */}

            <section className="cars-content">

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

                      {/* ================= */}
                      {/* Image */}
                      {/* ================= */}

                      <div className="car-image">

                        <img
                          src={car.image}
                          alt={car.name}
                        />

                      </div>

                      {/* ================= */}
                      {/* Details */}
                      {/* ================= */}

                      <div className="car-details">

                        <div className="car-top">

                          <div>

                            <h2>{car.name}</h2>

                            <span className="badge">
                              {car.type}
                            </span>

                          </div>

                          <button className="wishlist-btn">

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

                      {/* ================= */}
                      {/* Price */}
                      {/* ================= */}

                      <div className="price-box">

                        <h2>
                          ₹
                          {car.price.toLocaleString()}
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

            </section>

          </div>

        </div>

      </main>

      <Footer />

    </>
  );
}