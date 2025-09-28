import React from 'react'


export default function Hero({ title, subtitle }) {
    return (
        <section className="h-72 bg-[url('/src/assets/placeholder.jpg')] bg-center bg-cover flex flex-col items-center justify-center text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold drop-shadow">{title}</h2>
            <p className="mt-2 text-lg max-w-2xl">{subtitle}</p>
        </section>
    )
}