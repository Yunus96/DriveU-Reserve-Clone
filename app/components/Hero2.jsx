"use client";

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
    <section
      className="relative flex min-h-screen items-center bg-cover bg-center px-5 lg:px-[7%]"
      style={{
        backgroundImage: "url('/d1.webp')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto">

        {/* Hero Text */}

        <div className="max-w-xl text-white">
        </div>

        {/* Booking Card */}
        <div className="absolute bottom-[-70px] right-0 w-full  max-w-5xl bg-white shadow-[0_20px_60px_rgba(0,0,0,0.2)]"></div>
        <div className="mt-16 ml- w-full max-w-5xl overflow-hidden rounded-[24px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.2)]">

          {/* City Tabs */}

          <div className="flex overflow-x-auto border-b scrollbar-hide">

            {cities.map((city, index) => (
              <button
                key={city}
                className={`min-w-[135px] flex-1 py-7 text-lg font-semibold transition-all duration-300
                ${
                  index === 0
                    ? "bg-green-500 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {city}
              </button>
            ))}

          </div>

          {/* Ride Types */}

          <div className="flex flex-wrap justify-center gap-5 py-8">

            {rideTypes.map((type) => (
              <button
                key={type}
                className="rounded-full border border-gray-300 px-8 py-3 text-lg font-medium transition hover:border-green-500 hover:text-green-600"
              >
                {type}
              </button>
            ))}

          </div>

          {/* Booking Form */}

          <div className="grid grid-cols-1 gap-6 px-8 pb-8 lg:grid-cols-[1fr_1fr_280px]">

            {/* Date */}

            <div className="rounded-2xl border border-green-500 p-6">

              <label className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-green-600">

                <FaCalendarAlt />

                Dates

              </label>

              <input
                readOnly
                value="27 Jun – 28 Jun, 26"
                className="w-full border-none bg-transparent text-3xl font-semibold outline-none"
              />

            </div>

            {/* Pickup */}

            <div className="rounded-2xl border border-green-500 p-6">

              <label className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-green-600">

                <FaClock />

                Pickup Time

              </label>

              <input
                readOnly
                value="10:00 AM"
                className="w-full border-none bg-transparent text-3xl font-semibold outline-none"
              />

            </div>

            {/* Search */}

            <button className="flex h-[92px] items-center justify-center gap-4 rounded-2xl bg-green-500 text-2xl font-bold text-white transition hover:bg-green-600">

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