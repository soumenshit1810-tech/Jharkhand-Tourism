
import React from "react";

export default function BadgeCard({ badge }) {
  return (
    <div className="bg-blue-900 text-white rounded-xl p-5 shadow-lg flex flex-col items-center text-center hover:scale-105 transform transition">
      <img
        src={badge.image}
        alt={badge.name}
        className={`h-20 w-20 mb-3 ${badge.unlocked ? "" : "grayscale opacity-50"}`}
      />
      <h3 className="text-lg font-bold">{badge.name}</h3>
      <p className="text-sm text-white/80">{badge.description}</p>
      {!badge.unlocked && (
        <span className="mt-2 px-2 py-1 text-xs bg-gray-800 rounded-full">
          Locked
        </span>
      )}
    </div>
  );
}
