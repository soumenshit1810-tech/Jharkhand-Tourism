import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Explore from '../pages/Explore'
import About from '../pages/About'
import Experience from '../pages/Experience'
import BookHotel from '../pages/BookHotel'
import Login from '../pages/Login'
import Register from '../pages/Register'


export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/about" element={<About />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/book" element={<BookHotel />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Home />} />
        </Routes>
    )
}