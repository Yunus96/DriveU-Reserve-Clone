'use client';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer/Footer';
import Testimonials from '../components/Testimonials/Testimonials';

export default function EventsPage() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Banner */}
        <div className="w-full relative">
          <img 
            src="/event-banner.avif" 
            alt="Events"
            className="w-full h-auto object-cover"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
