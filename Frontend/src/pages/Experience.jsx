import React from "react";
import ReviewsSection from "../components/ui/ReviewsSection";
import PhotoGallery from "../components/ui/PhotoGallery";
import Forum from "../components/ui/Forum";

const experiences = [
  {
    id: 1,
    title: "Tribal Dance Festival",
    description:
      "Experience the vibrant traditional dances of Jharkhand performed by local tribes.",
    image: "/src/assets/dance.jpg",
  },
  {
    id: 2,
    title: "Handicraft Workshop",
    description:
      "Learn pottery, bamboo crafts, and weaving directly from skilled artisans.",
    image: "/src/assets/handi.png",
  },
  {
    id: 3,
    title: "Eco Trek & Camping",
    description:
      "Enjoy guided treks in lush forests, waterfalls, and starry night camping.",
    image: "/src/assets/camping.png",
  },
  {
    id: 4,
    title: "Cuisine Tasting",
    description:
      "Taste authentic tribal cuisine with locally sourced organic ingredients.",
    image: "/src/assets/test.png",
  },
];

export default function Experience() {
  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-blue-900 text-white">
      {/* Hero Section */}
      <section className="relative h-[28rem] md:h-[32rem] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/src/assets/exfes.png"
            alt="Jharkhand Festival"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative text-center px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
            Experiences & Festivals
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
            Dive into Jharkhand’s cultural richness – from soulful tribal dances to eco-adventures in nature.
          </p>
        </div>
      </section>

      {/* Experience Cards */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-blue-400">
          Curated Experiences
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="bg-white/5 backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden shadow-lg hover:shadow-blue-500/50 hover:scale-105 transform transition duration-500"
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="h-60 w-full object-cover transition-transform duration-500 hover:scale-110"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-white mb-3">
                  {exp.title}
                </h3>
                <p className="text-gray-300 text-sm md:text-base">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-white/20 my-16 mx-6"></div>

      {/* Reviews Section */}
      <section className="py-16">
        <ReviewsSection />
      </section>

      <div className="border-t border-white/20 my-16 mx-6"></div>

      {/* Photo Gallery */}
      <section className="py-16">
        <PhotoGallery />
      </section>

      <div className="border-t border-white/20 my-16 mx-6"></div>

      {/* Forum Section */}
      <section className="py-16">
        <Forum />
      </section>
    </div>
  );
}
