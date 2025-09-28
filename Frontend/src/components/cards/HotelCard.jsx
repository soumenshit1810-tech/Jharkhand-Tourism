import React from 'react'


export default function HotelCard({ hotel }) {
    return (
        <div className="bg-white rounded-lg shadow p-4 w-80">
            <img src={hotel.image} alt={hotel.name} className="h-40 w-full object-cover rounded" />
            <h4 className="mt-3 font-semibold">{hotel.name}</h4>
            <p className="text-sm text-gray-600">{hotel.location}</p>
            <div className="mt-3 flex items-center justify-between">
                <span className="font-bold">₹{hotel.price}/night</span>
                <button className="btn-primary">Reserve</button>
            </div>
        </div>
    )
}