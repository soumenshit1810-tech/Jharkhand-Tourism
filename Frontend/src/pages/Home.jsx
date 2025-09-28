import React, { useState, useEffect } from "react";
import Hero from "../components/ui/Hero";
import TourCard from "../components/cards/TourCard";
import BadgeCard from "../components/ui/BadgeCard";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { FiMapPin } from "react-icons/fi";

// Custom marker icon
const mapIcon = new L.Icon({
  iconUrl: "/src/assets/map-marker.png",
  iconSize: [30, 40],
  iconAnchor: [15, 40],
});

// Districts data
const districts = [
  { id: 1, name: "Ranchi", coords: [23.3441, 85.3096] },
  { id: 2, name: "Hazaribagh", coords: [23.9968, 85.3601] },
  { id: 3, name: "Palamu", coords: [23.8950, 84.3700] },
  { id: 4, name: "Dhanbad", coords: [23.7957, 86.4304] },
  { id: 5, name: "Jamshedpur", coords: [22.8056, 86.2029] },
];

// Sample Tours
const sampleTours = [
  { id: 1, title: "Hazaribagh Waterfalls", location: "Hazaribagh", excerpt: "Scenic falls, trekking routes and picnic spots.", price: 899, image: "/src/assets/hazaribaghw.png" },
  { id: 2, title: "Ranchi Tribal Village", location: "Ranchi", excerpt: "Authentic tribal homestay and cultural performances.", price: 1299, image: "/src/assets/ranchi.png" },
  { id: 3, title: "Betla National Park", location: "Palamu", excerpt: "Wildlife safaris and nature trails.", price: 1599, image: "/src/assets/palamu.png" },
  { id: 4, title: "Hills", location: "Dhanbad", excerpt: "Hills and picnic spots.", price: 1999, image: "/src/assets/dhanbad.png" },
  { id: 5, title: "Forest", location: "Jamshedpur", excerpt: "Lake and forest.", price: 2599, image: "/src/assets/jhamsedpur.png" },
];

// Sample Badges
const badges = [
  { id: 1, name: "Eco Explorer", description: "Booked eco-friendly tours", image: "/src/assets/ecoex.jpg", unlocked: true },
  { id: 2, name: "Culture Seeker", description: "Attended cultural events", image: "/src/assets/culture.jpeg", unlocked: false },
  { id: 3, name: "Wildlife Ranger", description: "Visited national parks", image: "/src/assets/wildlife.jpg", unlocked: false },
  { id: 4, name: "Explorer of the Month", description: "Most active traveler", image: "/src/assets/exmonth.png", unlocked: true },
];

// Map Controller
function MapController({ searchLocation }) {
  const map = useMap();
  useEffect(() => {
    if (!searchLocation) return;
    const district = districts.find(
      (d) => d.name.toLowerCase() === searchLocation.toLowerCase()
    );
    if (district) {
      map.setView(district.coords, 10, { animate: true });
    }
  }, [searchLocation, map]);
  return null;
}

// Map Component
function JharkhandMap({ searchLocation }) {
  return (
    <MapContainer center={[23.6102, 85.2799]} zoom={6} scrollWheelZoom={false} className="w-full h-full rounded-xl">
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap'
      />
      {districts.map((d) => (
        <Marker key={d.id} position={d.coords} icon={mapIcon}>
          <Popup>{d.name}</Popup>
        </Marker>
      ))}
      <MapController searchLocation={searchLocation} />
    </MapContainer>
  );
}

// Home Page
export default function Home() {
  const [search, setSearch] = useState("");

  const filteredTours = sampleTours.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-blue-900 min-h-screen text-white">
      <Hero title="Discover Jharkhand" subtitle="Eco-friendly & culturally rich travel experiences across the state" />

      {/* Search Tours with Map Icon */}
      <section className="max-w-7xl mx-auto px-6 py-10 flex justify-center">
        <div className="relative w-full md:w-1/2">
          <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400 text-xl" />
          <input
            type="text"
            placeholder="Search tours by location..."
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 placeholder-gray-300 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      {/* Popular Tours */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold text-blue-400">Popular Tours</h2>
          {/* <button className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
            View All
          </button> */}
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredTours.map((t) => (
            <div key={t.id} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-lg hover:shadow-blue-500/40 hover:scale-105 transform transition duration-300">
              <TourCard tour={t} />
            </div>
          ))}
          {filteredTours.length === 0 && <p className="text-center text-gray-300 col-span-full">No tours found for "{search}"</p>}
        </div>
      </section>

      {/* Gamification / Badges Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-blue-400 mb-10 text-center">Your Jharkhand Explorer Badges</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {badges.map((badge) => (
            <BadgeCard key={badge.id} badge={badge} />
          ))}
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-blue-400 mb-8 text-center">Explore Jharkhand on the Map</h2>
        <div className="w-full h-96 rounded-xl shadow-lg overflow-hidden">
          <JharkhandMap searchLocation={search} />
        </div>
      </section>
    </div>
  );
}
