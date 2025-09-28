import React from "react";
import { FaStar, FaRegStar } from "react-icons/fa";

export default function ReviewCard({ review }) {
  return (
    <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-md text-white">
      <div className="flex items-center mb-2">
        <h3 className="font-bold mr-2">{review.user}</h3>
        <div className="flex">
          {[...Array(5)].map((_, i) =>
            i < review.rating ? (
              <FaStar key={i} className="text-yellow-400" />
            ) : (
              <FaRegStar key={i} className="text-yellow-400/50" />
            )
          )}
        </div>
      </div>
      <p className="text-sm text-white/80">{review.comment}</p>
    </div>
  );
}
