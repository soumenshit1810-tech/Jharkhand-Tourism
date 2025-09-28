import React from 'react'


export default function TourCard({ tour }) {
    return (
        <article className="bg-white rounded-lg shadow-md overflow-hidden w-full max-w-sm">
            <img src={tour.image} alt={tour.title} className="h-44 w-full object-cover" />
            <div className="p-4">
                <h3 className="font-bold text-lg">{tour.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{tour.location}</p>
                <p className="mt-3 text-gray-700 text-sm">{tour.excerpt}</p>
                <div className="mt-4 flex items-center justify-between">
                    <span className="font-semibold text-green-600">From ₹{tour.price}</span>
                    <button className="btn-primary">Book</button>
                </div>
            </div>
        </article>
    )
}