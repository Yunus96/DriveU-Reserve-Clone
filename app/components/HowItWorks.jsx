"use client";

import "./HowItWorks.css";

import {
  FiCalendar,
  FiTruck,
  FiCreditCard,
  FiStar,
} from "react-icons/fi";

const steps = [
  {
    id: 1,
    icon: <FiCalendar />,
    title: "Choose Your Travel Duration",
    description:
      "Book a car with driver for 6+ hours or multiple days. Select your city, travel dates, and number of passengers.",
  },
  {
    id: 2,
    icon: <FiTruck />,
    title: "Select Your Vehicle & Driver",
    description:
      "Choose from premium sedans, SUVs, and luxury cars with professional chauffeurs. View ratings, photos, and pricing upfront.",
  },
  {
    id: 3,
    icon: <FiCreditCard />,
    title: "Confirm with a 25% Deposit",
    description:
      "Secure your booking by paying just 25% upfront. Pay the remaining amount after your trip.",
  },
  {
    id: 4,
    icon: <FiStar />,
    title: "Travel Comfortably & Rate Your Experience",
    description:
      "Enjoy a premium chauffeur-driven journey with the same car and driver throughout your trip.",
  },
];

export default function HowItWorks() {
  return (
    <section className="works">

      <div className="container">

        <h2>How DriveU Reserve Works:</h2>

        <p className="subtitle">
          Book your car with driver in 4 simple steps
        </p>

        <div className="steps">

          {steps.map((step, index) => (
            <div className="step" key={step.id}>

              {index !== steps.length - 1 && (
                <div className="line"></div>
              )}

              <div className="icon-wrapper">

                <div className="badge">
                  {step.id}
                </div>

                <div className="icon">
                  {step.icon}
                </div>

              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}