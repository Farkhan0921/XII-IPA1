import React from "react"
import Carousel from "../components/Carousel"

const Gallery = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Judul halaman */}
      <h1 className="text-center text-3xl font-bold mt-10 mb-6">
        
      </h1>

      {/* Carousel galeri */}
      <div className="max-w-6xl mx-auto px-4">
        <Carousel />
      </div>
    </div>
  )
}

export default Gallery