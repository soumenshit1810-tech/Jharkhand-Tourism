// import React from "react";

// export default function About() {
//   return (
//     <div className="bg-gradient-to-br from-black via-gray-900 to-blue-900 min-h-screen text-white">
//       {/* Hero Section */}
//       <section className="relative">
//         <div className="absolute inset-0">
//           {/* <img
//             // src="/src/assets/about.png"
//             alt="About Jharkhand"
//             className="w-full h-72 object-cover opacity-30"
//           /> */}
//         </div>
//         <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">
//           <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">
//             About Jharkhand Smart Tourism
//           </h1>
//           <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
//             Developing a smart digital platform to promote eco and cultural
//             tourism in Jharkhand. Our mission is to support local communities,
//             preserve nature, and showcase tribal arts and festivals.
//           </p>
//         </div>
//       </section>

//       {/* Vision & Mission Section */}
//       <section className="max-w-6xl mx-auto px-6 py-16">
//         <div className="grid md:grid-cols-2 gap-10">
//           <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-lg hover:shadow-blue-500/40 hover:scale-105 transform transition duration-300">
//             <h3 className="font-bold text-2xl mb-4 text-blue-400">Vision</h3>
//             <p className="text-gray-200">
//               Promote sustainable ecotourism, conserve heritage, and create
//               economic opportunities for communities.
//             </p>
//           </div>
//           <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-lg hover:shadow-blue-500/40 hover:scale-105 transform transition duration-300">
//             <h3 className="font-bold text-2xl mb-4 text-blue-400">Mission</h3>
//             <p className="text-gray-200">
//               Build a trusted digital platform to discover tours, book local
//               homestays, and learn about Jharkhand's cultural landscape.
//             </p>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }


import React, { useState } from "react";

export default function About() {
  const [openSection, setOpenSection] = useState(null);

  const sections = [
    {
      id: "vision",
      title: "Vision",
      short: "Promote sustainable ecotourism, conserve heritage, and create economic opportunities for communities.",
      full: "Our vision is to make Jharkhand a leading eco-cultural tourism destination, preserving its natural landscapes, tribal arts, and festivals while benefiting local communities economically and socially.",
    },
    {
      id: "mission",
      title: "Mission",
      short: "Build a trusted digital platform to discover tours, book local homestays, and learn about Jharkhand's cultural landscape.",
      full: "Our mission is to provide travelers with an immersive experience, integrating technology to offer personalized tour suggestions, booking options, festival notifications, and educational insights about Jharkhand's culture and ecology.",
    },
  ];

  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-blue-900 min-h-screen text-white">
      {/* Hero Section */}
      <section className="relative">
        <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">
            About Jharkhand Smart Tourism
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Developing a smart digital platform to promote eco and cultural
            tourism in Jharkhand. Our mission is to support local communities,
            preserve nature, and showcase tribal arts and festivals.
          </p>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
        {sections.map((sec) => (
          <div
            key={sec.id}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-lg hover:shadow-blue-500/40 transform transition duration-300"
          >
            <button
              onClick={() =>
                setOpenSection(openSection === sec.id ? null : sec.id)
              }
              className="w-full text-left"
            >
              <h3 className="font-bold text-2xl mb-4 text-blue-400">
                {sec.title}
              </h3>
              <p className="text-gray-200">
                {openSection === sec.id ? sec.full : sec.short}
              </p>
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
