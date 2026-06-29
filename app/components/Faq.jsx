"use client";

import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const faqs = [
  {
    question: "How do I book a car with a driver?",
    answer:
      "You can book a car with driver through DriveU App under Rentals by selecting your city, travel dates, and vehicle type. This service is designed for long-duration and multi-day travel, not short cab rides.",
  },
  {
    question: "What types of vehicles are available?",
    answer:
      "You can choose from Hatchbacks, Sedans, SUVs, MUVs, Luxury Cars, Tempo Travellers, and Mini Buses depending on your travel requirements.",
  },
  {
    question: "Are the drivers verified and trained?",
    answer:
      "Yes. Every chauffeur undergoes police verification, background checks, professional driving assessments, and customer service training.",
  },
  {
    question: "What is included in the quoted price?",
    answer:
      "The quoted price includes the vehicle, chauffeur charges, fuel (depending on the package), and applicable taxes. Toll and parking charges may vary based on your trip.",
  },
  {
    question: "Can I cancel or modify my booking?",
    answer:
      "Yes. You can modify or cancel your booking from the DriveU app. Cancellation charges depend on the time remaining before your scheduled pickup.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5">

        {/* Heading */}

        <div className="text-center">

          <h2 className="text-4xl font-bold text-slate-900 md:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Everything you need to know on renting a premium car
            that comes with a trained chauffeur to drive you around.
          </p>

        </div>

        {/* FAQ */}

        <div className="mt-16 space-y-6">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300"
            >

              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between p-7 text-left"
              >
                <h3 className="text-lg font-semibold text-slate-900 md:text-2xl">
                  {faq.question}
                </h3>

                {openIndex === index ? (
                  <FiChevronUp className="text-3xl text-gray-700" />
                ) : (
                  <FiChevronDown className="text-3xl text-gray-700" />
                )}
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-7 pb-7 text-lg leading-8 text-gray-600">
                    {faq.answer}
                  </div>
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}