
import React from 'react'
import AppRouter from './routes/AppRouter'
import Navbar from './components/ui/Navbar'
import Footer from './components/ui/Footer'


export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <Navbar />
      <main className="flex-1">
        <AppRouter />
      </main>
      <Footer />
    </div>
  )
}