'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const testimonials = [
    {
      id: 1,
      quote: '"Absolutely loved it! The car was clean & comfortable despite the rains. The driver was patient, cooperative, & arrived within minutes to go to the next stop."',
      rating: 4,
      service: 'Local Trip | 6-hr Package',
      author: 'Eshika Malviya',
      location: 'Bangalore',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    },
    {
      id: 2,
      quote: '"Flying from Goa with 9 Americans, navigating the cab scene would\'ve been a task. Thanks to Reserve team for arranging clean cars & the hassle-free experience."',
      rating: 5,
      service: 'Airport Pickup',
      author: 'Will Poole',
      location: 'Mumbai',
      initials: 'WP',
    },
    {
      id: 3,
      quote: '"We had a complex itinerary -- airport pickups, mini-bus for group travel, & last-minute sedans for city tours -- all managed perfectly! 10-on-10 service!"',
      rating: 5,
      service: 'Multi-day trip plan',
      author: 'Annabelle Daniels',
      location: 'Bangalore',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    },
    {
      id: 4,
      quote: '"Great experience from start to finish. Professional drivers, clean vehicles, and excellent customer service throughout our journey."',
      rating: 5,
      service: 'City Tour Package',
      author: 'John Smith',
      location: 'Delhi',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    },
    {
      id: 5,
      quote: '"Best car rental service I\'ve used. Reliable, affordable, and the team goes above and beyond to ensure customer satisfaction."',
      rating: 4,
      service: 'Weekend Getaway',
      author: 'Sarah Johnson',
      location: 'Pune',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    },
  ];

  // Auto-advance carousel
  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [autoPlay, testimonials.length]);

  const goToPrevious = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToSlide = (index) => {
    setAutoPlay(false);
    setCurrentIndex(index);
  };

  // Show 3 cards at a time
  const getVisibleCards = () => {
    const cards = [];
    for (let i = 0; i < 3; i++) {
      cards.push(testimonials[(currentIndex + i) % testimonials.length]);
    }
    return cards;
  };

  const visibleCards = getVisibleCards();

  return (
    <div className="bg-gray-50 py-12 px-4 m-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">
            Customer Testimonials
          </h2>
          <p className="text-gray-600">
            See what our happy customers have to say
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Cards Container */}
          <div className="flex gap-6 overflow-hidden">
            {visibleCards.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex-1 min-w-0 bg-white rounded-lg shadow-md p-6 border border-gray-200"
              >
                {/* Quote Mark */}
                <div className="text-5xl text-teal-200 mb-2">❝</div>

                {/* Star Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={
                        i < testimonial.rating
                          ? 'fill-teal-500 text-teal-500'
                          : 'text-gray-300'
                      }
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                  {testimonial.quote}
                </p>

                {/* Service Tag */}
                <div className="mb-6">
                  <span className="inline-block bg-teal-100 text-teal-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {testimonial.service}
                  </span>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                  <div className="flex-shrink-0">
                    {testimonial.image ? (
                      <img
                        src={testimonial.image}
                        alt={testimonial.author}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-teal-200 flex items-center justify-center text-teal-700 font-semibold text-sm">
                        {testimonial.initials}
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-gray-900 font-semibold text-sm">
                      {testimonial.author}
                    </p>
                    <p className="text-gray-500 text-xs">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute -left-6 top-1/3 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} className="text-gray-700" />
          </button>

          <button
            onClick={goToNext}
            className="absolute -right-6 top-1/3 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} className="text-gray-700" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center items-center gap-3 mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-teal-500 w-8'
                  : 'bg-gray-300 w-2 hover:bg-gray-400'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialCarousel;