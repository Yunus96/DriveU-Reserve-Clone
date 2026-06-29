"use client";

import "./Testimonials.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import {
  FaQuoteLeft,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import testimonials from "./TestimonialsData";

export default function Testimonials() {
  return (
    <section className="testimonials">

      <div className="testimonial-header">

        <h2>Loved By Our Customers</h2>

        <p>
          When people book a driver, they expect safety,
          punctuality, and a professional, well-behaved
          chauffeur who respects their time, family,
          and car. With DriveU Reserve, you get the same
          trusted experience - now with a comfortable
          car and driver together for your entire trip.
        </p>

        <div className="stats">

          <div className="stat">
            <h3>10M+</h3>
            <span>Trips</span>
          </div>

          <div className="stat">
            <h3>4.8</h3>
            <span>Rated App</span>
          </div>

          <div className="stat">
            <h3>1.5M+</h3>
            <span>Customers</span>
          </div>

        </div>

      </div>

      <div className="testimonial-wrapper">

        <button className="swiper-button-prev-custom">
          <FaChevronLeft />
        </button>

        <button className="swiper-button-next-custom">
          <FaChevronRight />
        </button>

        <Swiper
          modules={[Navigation, Pagination]}
          navigation={{
            prevEl: ".swiper-button-prev-custom",
            nextEl: ".swiper-button-next-custom",
          }}
          pagination={{
            clickable: true,
          }}
          spaceBetween={30}
          loop={true}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>

              <div className="testimonial-card">

                <FaQuoteLeft className="quote-icon" />

                <div className="stars">

                  {[...Array(5)].map((_, index) => (
                    <FaStar
                      key={index}
                      className={
                        index < item.rating
                          ? "star active"
                          : "star"
                      }
                    />
                  ))}

                </div>

                <p className="review">
                  "{item.review}"
                </p>

                <div className="tag">
                  {item.tag}
                </div>

                <div className="divider"></div>

                <div className="user">

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div>

                    <h4>{item.name}</h4>

                    <span>{item.city}</span>

                  </div>

                </div>

              </div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </section>
  );
}