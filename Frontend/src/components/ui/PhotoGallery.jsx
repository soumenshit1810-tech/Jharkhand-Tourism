import React, { useState } from "react";

export default function PhotoGallery() {
  const [photos, setPhotos] = useState([]);

  const handleUpload = (e) => {
    const files = Array.from(e.target.files).map((file) =>
      URL.createObjectURL(file)
    );
    setPhotos([...photos, ...files]);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 rounded-xl bg-white/10 backdrop-blur-md shadow-lg">
      <h2 className="text-3xl font-bold text-blue-400 mb-6 text-center">Photo Gallery</h2>

      {/* Styled File Upload */}
      <label className="flex items-center justify-center mb-6 cursor-pointer w-full max-w-md mx-auto px-4 py-3 rounded-xl border border-white/30 bg-white/20 hover:bg-white/30 transition text-white font-semibold">
        Choose Photos
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleUpload}
          className="hidden"
        />
      </label>

      {/* Photo Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {photos.map((photo, idx) => (
          <img
            key={idx}
            src={photo}
            alt="Uploaded"
            className="w-full h-40 object-cover rounded-xl shadow-md"
          />
        ))}
      </div>
    </section>
  );
}
