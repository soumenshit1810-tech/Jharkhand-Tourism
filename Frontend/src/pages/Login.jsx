import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    // Mock login/register logic
    navigate("/");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-blue-900 px-6">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl">
        {/* Tabs */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setIsRegister(false)}
            className={`px-4 py-2 text-sm font-semibold rounded-l-md transition ${
              !isRegister
                ? "bg-blue-600 text-white"
                : "bg-transparent text-gray-300 hover:text-white"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsRegister(true)}
            className={`px-4 py-2 text-sm font-semibold rounded-r-md transition ${
              isRegister
                ? "bg-blue-600 text-white"
                : "bg-transparent text-gray-300 hover:text-white"
            }`}
          >
            Register
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Your Name"
                className="w-full px-3 py-2 rounded-lg bg-white/5 text-white border border-gray-500 focus:outline-none focus:border-blue-400"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full px-3 py-2 rounded-lg bg-white/5 text-white border border-gray-500 focus:outline-none focus:border-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full px-3 py-2 rounded-lg bg-white/5 text-white border border-gray-500 focus:outline-none focus:border-blue-400"
            />
          </div>

          {isRegister && (
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full px-3 py-2 rounded-lg bg-white/5 text-white border border-gray-500 focus:outline-none focus:border-blue-400"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold transition duration-200 shadow-md"
          >
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        {/* Extra Links */}
        {!isRegister && (
          <p className="text-center text-sm text-gray-300 mt-4">
            Don’t have an account?{" "}
            <button
              onClick={() => setIsRegister(true)}
              className="text-blue-400 hover:underline"
            >
              Register here
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
