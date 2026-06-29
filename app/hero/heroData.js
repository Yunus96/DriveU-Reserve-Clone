const heroData = {
  cities: [
    "Bangalore",
    "Mumbai",
    "Hyderabad",
    "Delhi",
    "Chennai",
    "Pune",
    "Kolkata",
  ],

  tripTypes: [
    "Airport",
    "In-City",
    "Outstation",
  ],

  banners: [
    {
      id: 2,
      title: "Airport Arrivals\nto Doorstep",
      subtitle:
        "Skip the airport taxi queue. Book a professional chauffeur-driven ride and travel comfortably.",
      image: "/d3.webp",
    },
    {
      id: 3,
      title: "Premium Cars\nFor Every Occasion",
      subtitle:
        "Business meetings, family vacations or weekend trips — choose from our premium fleet across India.",
      image: "/d2.webp",
    },
    {
      id: 4,
      title: "Travel Beyond\nCity Limits",
      subtitle:
        "Book chauffeur-driven outstation rides with transparent pricing and reliable service.",
      image: "/d1.webp",
    },
  ],

  defaultValues: {
    city: "Bangalore",
    tripType: "Outstation",
    pickupDate: "29 Jun – 30 Jun, 26",
    pickupTime: "10:00 AM",
  },
};

export default heroData;