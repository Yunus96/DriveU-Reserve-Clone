const stats = [
  {
    number: "10M+",
    label: "Trips",
  },
  {
    number: "4.8",
    label: "Rated App",
  },
  {
    number: "1.5M+",
    label: "Customers",
  },
];

export default function Customers() {
  return (
    <section className="bg-white py-24 lg:py-32 ">
      <div className="mx-auto max-w-6xl px-6">

        {/* Heading */}

        <div className="mx-auto max-w-4xl text-center">

          <h2 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
            Loved By Our Customers
          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-9 text-slate-600 md:text-xl">
            When people book a driver, they expect safety,
            punctuality, and a professional, well-behaved
            chauffeur who respects their time, family,
            and car. With DriveU Reserve, you get the same
            trusted experience — now with a comfortable
            car and driver together for your entire trip.
          </p>

        </div>

        {/* Statistics */}

        <div className="mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-12 text-center sm:grid-cols-3">

          {stats.map((item, index) => (
            <div
              key={item.label}
              className={`relative ${
                index !== stats.length - 1
                  ? "sm:border-r sm:border-gray-200"
                  : ""
              }`}
            >
              <h3 className="text-5xl font-bold text-slate-900 lg:text-6xl">
                {item.number}
              </h3>

              <p className="mt-3 text-xl text-slate-600">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}