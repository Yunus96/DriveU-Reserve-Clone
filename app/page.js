import Navbar from "./components/Navbar";
import Hero from "./hero/Hero";
import HowItWorks from "./components/HowItWorks";
import Customers from "./components/Customers";
import Testimonials from "./components/Testimonials/Testimonials";
import Faq from "./components/Faq/Faq";
import Footer from "./components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />
      <HowItWorks />
      <Testimonials />
      <Faq />
      <Footer />
      <main>

      </main>
    </>
  );
}