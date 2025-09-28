import React from "react";
import HotelCard from "../components/cards/HotelCard";

const hotels = [
  {
    id: 1,
    name: "Eco Homestay",
    location: "Ranchi",
    price: 1200,
    image: "/src/assets/rnhot.png",
  },
  {
    id: 2,
    name: "Forest Lodge",
    location: "Hazaribagh",
    price: 2000,
    image: "/src/assets/jmhot.png",
  },
];

export default function BookHotel() {
  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-blue-900 min-h-screen text-white">
      
      {/* Hero Banner */}
      <section className="relative">
        <div className="absolute inset-0">
          {/* <img
            src="/src/assets/hotel-hero.jpg"
            alt="Hotels in Jharkhand"
            className="w-full h-72 object-cover opacity-30"
          /> */}
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">
            Hotels & Homestays
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Stay close to nature with eco-friendly lodges, homestays, and premium comfort options across Jharkhand.
          </p>
        </div>
      </section>

      {/* Hotels Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-blue-400">
          Book Your Stay
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map((h) => (
            <div
              key={h.id}
              className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg hover:shadow-blue-500/50 hover:scale-105 transform transition duration-300 overflow-hidden"
            >
              {/* Hotel Image */}
              <div className="relative">
                <img
                  src={h.image}
                  alt={h.name}
                  className="w-full h-56 object-cover rounded-t-2xl"
                />
                {/* Price Badge */}
                <div className="absolute top-3 right-3 bg-yellow-400 text-black font-bold px-3 py-1 rounded-lg shadow-lg text-sm">
                  ₹{h.price}/day
                </div>
              </div>

              {/* Hotel Info */}
              <div className="p-6 flex flex-col items-start">
                <h3 className="text-xl font-semibold mb-1">{h.name}</h3>
                <p className="text-gray-300 mb-4">{h.location}</p>
                <a
                  href="#"
                  className="mt-auto inline-block px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition font-medium"
                >
                  Book Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
