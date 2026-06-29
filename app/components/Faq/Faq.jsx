"use client";

import { useState } from "react";
import "./Faq.css";
import { FiChevronDown } from "react-icons/fi";

const faqData = [
  {
    question: "How do I book a car with a driver?",
    answer:
      "You can book a car with driver through DriveU App under Rentals by selecting your city, travel dates, and vehicle type. This service is designed for long-duration and multi-day travel, not short cab rides.",
  },
  {
    question: "What types of vehicles are available?",
    answer:
      "You can choose from Hatchbacks, Sedans, SUVs, MUVs, Luxury Cars, Tempo Travellers and Mini Buses based on your travel requirements.",
  },
  {
    question: "Are the drivers verified and trained?",
    answer:
      "Yes. Every chauffeur goes through police verification, background verification and professional training before joining our platform.",
  },
  {
    question: "What is included in the price quoted by DriveU Reserve?",
    answer:
      "The quoted amount includes the vehicle, chauffeur charges, taxes and package inclusions. Toll, parking and state taxes may be charged additionally depending on the route.",
  },
  {
    question: "Can I modify or cancel my booking?",
    answer:
      "Yes. You can modify or cancel your booking through the DriveU App. Cancellation charges depend on how early you cancel before pickup.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="faq-section">

      <div className="faq-container">

        <div className="faq-heading">

          <h2>Frequently Asked Questions</h2>

          <p>
            Everything you need to know on renting a premium
            car that comes with a trained chauffeur to drive
            you around.
          </p>

        </div>

        <div className="faq-list">

          {faqData.map((faq, index) => (

            <div
              key={index}
              className={`faq-item ${
                activeIndex === index ? "active" : ""
              }`}
            >

              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >

                <span>{faq.question}</span>

                <FiChevronDown
                  className={`icon ${
                    activeIndex === index ? "rotate" : ""
                  }`}
                />

              </button>

              <div
                className={`faq-answer ${
                  activeIndex === index ? "show" : ""
                }`}
              >
                <p>{faq.answer}</p>
              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}