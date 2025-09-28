import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function NavItem({ to, children, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `block px-4 py-2 rounded-md font-medium transition-colors duration-200
         ${isActive ? "bg-white/20 text-yellow-300" : "hover:bg-white/10"}`
      }
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-blue-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo + Title */}
        <div className="flex items-center gap-3">
          <img
            src="/src/assets/logo.png"
            alt="logo"
            className="h-12 w-12 rounded-full shadow-md border-2 border-white"
          />
          <div>
            <h1 className="text-lg font-bold tracking-wide">
              Jharkhand Tourism
            </h1>
            <p className="text-xs text-white/70 -mt-1">
              Eco & Cultural Tourism
            </p>
          </div>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-6">
            <li><NavItem to="/">Home</NavItem></li>
            <li><NavItem to="/explore">Explore</NavItem></li>
            <li><NavItem to="/book">Book Hotel</NavItem></li>
            <li><NavItem to="/experience">Experience</NavItem></li>
            <li><NavItem to="/about">About</NavItem></li>
            <li>
              <NavLink
                to="/login"
                className="ml-4 bg-yellow-400 text-black px-4 py-2 rounded-full font-semibold shadow hover:bg-yellow-300 transition"
              >
                Login
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-white/10"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-900 border-t border-white/20">
          <ul className="flex flex-col px-4 py-3 space-y-2">
            <li><NavItem to="/" onClick={() => setIsOpen(false)}>Home</NavItem></li>
            <li><NavItem to="/explore" onClick={() => setIsOpen(false)}>Explore</NavItem></li>
            <li><NavItem to="/book" onClick={() => setIsOpen(false)}>Book Hotel</NavItem></li>
            <li><NavItem to="/experience" onClick={() => setIsOpen(false)}>Experience</NavItem></li>
            <li><NavItem to="/about" onClick={() => setIsOpen(false)}>About</NavItem></li>
            <li>
              <NavLink
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold shadow hover:bg-yellow-300 transition text-center"
              >
                Login
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
