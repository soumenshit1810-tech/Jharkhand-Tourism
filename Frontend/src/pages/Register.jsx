import React from 'react'


export default function Register() {
    return (
        <div className="max-w-md mx-auto px-6 py-12">
            <h2 className="text-2xl font-bold mb-6">Register</h2>
            <form className="bg-white p-6 rounded-lg shadow">
                <label className="block mb-2 text-sm font-medium">Full name</label>
                <input className="w-full mb-3 px-3 py-2 border rounded" />
                <label className="block mb-2 text-sm font-medium">Email</label>
                <input className="w-full mb-3 px-3 py-2 border rounded" />
                <label className="block mb-2 text-sm font-medium">Password</label>
                <input className="w-full mb-3 px-3 py-2 border rounded" />
                <button className="btn-primary w-full">Create account</button>
            </form>
        </div>
    )
}