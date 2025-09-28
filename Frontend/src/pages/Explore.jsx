import React, { useState } from "react";
import TourCard from "../components/cards/TourCard";



// const tours = Array.from({ length: 6 }).map((_, i) => ({
//     id: i,
//     title: `Beautiful Spot ${i + 1}`,
//     location: "Jharkhand",
//     excerpt: "Discover the beauty and culture of Jharkhand’s hidden gems.",
//     price: 700 + i * 100,
//     image: "/src/assets/jhgames.jpg",
// }));

// Sample Festivals Data
const tours = [
  {
    id: 1,
    title: "Hazaribagh Waterfalls",
    location: "Hazaribagh",
    excerpt: "Explore stunning waterfalls, trekking trails, and serene picnic spots.",
    price: 800,
    image: "/src/assets/hazaribagh.png",
  },
  {
    id: 2,
    title: "Ranchi Tribal Village",
    location: "Ranchi",
    excerpt: "Experience authentic tribal life, homestays, and cultural performances.",
    price: 900,
    image: "/src/assets/nightrn.png",
  },
  {
    id: 3,
    title: "Betla National Park Safari",
    location: "Palamu",
    excerpt: "Wildlife safaris, nature walks, and breathtaking landscapes in Betla.",
    price: 1000,
    image: "/src/assets/wildlife.jpg",
  },
  {
    id: 4,
    title: "Jamshedpur City Tour",
    location: "Jamshedpur",
    excerpt: "Discover the urban charm, parks, and local markets of Jamshedpur.",
    price: 750,
    image: "/src/assets/jhdiscover.png",
  },
  {
    id: 5,
    title: "Dhanbad Coal Heritage Trail",
    location: "Dhanbad",
    excerpt: "Learn about the coal mining history and scenic spots around Dhanbad.",
    price: 850,
    image: "/src/assets/dhanbad2.png",
  },
  {
    id: 6,
    title: "Garhwa Eco Trek",
    location: "Garhwa",
    excerpt: "Trek through lush forests, rivers, and hills with eco-friendly guides.",
    price: 950,
    image: "/src/assets/gurhwa.png",
  },
];


const festivals = [
    { id: 1, name: "Sohrai Festival", district: "Ranchi", date: "2025-10-15" },
    { id: 2, name: "Karma Puja", district: "Hazaribagh", date: "2025-11-05" },
    { id: 3, name: "Tusu Festival", district: "Palamu", date: "2025-12-01" },
    { id: 4, name: "Sarhul Festival", district: "Jamshedpur", date: "2025-03-20" },
];

export default function Explore() {
    const [selectedMonth, setSelectedMonth] = useState("");
    const [selectedDistrict, setSelectedDistrict] = useState("");

    const filteredFestivals = festivals.filter((f) => {
        const festivalMonth = new Date(f.date).getMonth() + 1; // months 1-12
        const monthMatch = selectedMonth ? festivalMonth === Number(selectedMonth) : true;
        const districtMatch = selectedDistrict ? f.district === selectedDistrict : true;
        return monthMatch && districtMatch;
    });

    return (
        <div className="bg-gradient-to-br from-black via-gray-900 to-blue-900 min-h-screen text-white">
            {/* Hero Banner */}
            <section className="relative">
                <div className="absolute inset-0">
                    {/* <img
                        src="/src/assets/explore-hero.jpg"
                        alt="Explore Jharkhand"
                        className="w-full h-72 object-cover opacity-30"
                    /> */}
                </div>
                <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">
                        Explore Jharkhand
                    </h1>
                    <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
                        Uncover breathtaking landscapes, cultural treasures, and unique
                        experiences waiting for you.
                    </p>
                </div>
            </section>

            {/* Tours Section */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <h2 className="text-3xl font-bold text-center mb-12">
                    Tours & Experiences
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tours.map((t) => (
                        <div
                            key={t.id}
                            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg hover:shadow-blue-500/40 hover:scale-105 transform transition duration-300"
                        >
                            <TourCard tour={t} />
                        </div>
                    ))}
                </div>
            </section>


            {/* Festival & Events Calendar */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <h2 className="text-3xl font-bold text-blue-400 text-center mb-10">
                    Festival & Events Calendar
                </h2>

                {/* Filters */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
                    <select
                        className="px-4 py-2 rounded-lg bg-indigo-600 text-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                    >
                        <option value="">All Months</option>
                        {[...Array(12)].map((_, i) => (
                            <option key={i} value={i + 1}>{new Date(0, i).toLocaleString('default', { month: 'long' })}</option>
                        ))}
                    </select>

                    <select
                        className="px-4 py-2 rounded-lg bg-indigo-600 text-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={selectedDistrict}
                        onChange={(e) => setSelectedDistrict(e.target.value)}
                    >
                        <option value="">All Districts</option>
                        {["Ranchi", "Hazaribagh", "Palamu", "Jamshedpur", "Dhanbad"].map(d => (
                            <option key={d} value={d}>{d}</option>
                        ))}
                    </select>
                </div>

                {/* Festival Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredFestivals.length > 0 ? filteredFestivals.map(f => (
                        <div key={f.id} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 shadow-lg hover:shadow-blue-500/40 hover:scale-105 transform transition duration-300">
                            <h3 className="text-xl font-bold mb-2">{f.name}</h3>
                            <p className="text-gray-300 mb-1">District: {f.district}</p>
                            <p className="text-gray-300">Date: {new Date(f.date).toLocaleDateString()}</p>
                        </div>
                    )) : (
                        <p className="text-center text-gray-300 col-span-full">No events found for selected filters</p>
                    )}
                </div>
            </section>
        </div>
    );
}
