
import React from "react";
import BadgeCard from "../components/ui/BadgeCard";

const badges = [
  { id: 1, name: "Eco Explorer", description: "Booked eco-friendly tours", image: "/badges/eco.png", unlocked: true },
  { id: 2, name: "Culture Seeker", description: "Attended cultural events", image: "/badges/culture.png", unlocked: false },
  { id: 3, name: "Wildlife Ranger", description: "Visited national parks", image: "/badges/wildlife.png", unlocked: false },
  { id: 4, name: "Explorer of the Month", description: "Most active traveler", image: "/badges/explorer.png", unlocked: true },
];

export default function Badges() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-gray-100 mb-8 text-center">
        Jharkhand Explorer Badges
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {badges.map(badge => (
          <BadgeCard key={badge.id} badge={badge} />
        ))}
      </div>
    </div>
  );
}
