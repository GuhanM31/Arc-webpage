import React, { useState } from "react";
import arc1 from "../assets/images/pot.img1.jpg";
import arc2 from "../assets/images/pot.img2.jpg";
import arc3 from "../assets/images/pot.img3.jpg";
import arc4 from "../assets/images/pot.img4.jpg";

function Portfolio() {
  // To store selected project and modal visibility
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Project data
  const projects = [
    {
      id: 1,
      image: arc1,
      title: "Luxury Skyline",
      location: "Trichy",
      year: "2025",
      category: "SINGLE HOME",
      description:
        "A luxurious single home featuring modern interiors, natural lighting, and sustainable design principles.",
    },
    {
      id: 2,
      image: arc2,
      title: "Bohemian Rhapsody",
      location: "Thanjavur",
      year: "2025",
      category: "SINGLE HOME",
      description:
        "A beautiful bohemian-style home blending cultural aesthetics with functional elegance.",
    },
    {
      id: 3,
      image: arc3,
      title: "Vintage Glamour",
      location: "Chennai",
      year: "2025",
      category: "SINGLE HOME",
      description:
        "A vintage-inspired residence combining classical architecture with modern amenities.",
    },
    {
      id: 4,
      image: arc4,
      title: "Living Innovation",
      location: "Chennai",
      year: "2025",
      category: "SINGLE HOME",
      description:
        "An innovative living space designed for comfort, creativity, and sustainability.",
    },
  ];

  // Open and close modal
  const openModal = (item) => {
    setSelected(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelected(null);
    setShowModal(false);
  };

  return (
    <section id="Portfolio" className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-md p-6 mt-20">
        {/* Title Section */}
        <div className="text-center md:text-left mb-16">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
            “At Nav-Arc, we aim to build lasting relationships through{" "}
            <span className="text-[#8c8380]">trust and quality.”</span>
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto md:mx-0">
            Our portfolio showcases a diverse range of projects, from beautifully crafted
            residential spaces to functional and stylish commercial interiors.
          </p>
        </div>

        {/* Portfolio Cards */}
        <div className="flex space-x-8 overflow-x-auto pb-4 custom-scrollbar-hide">
          {projects.map((item) => (
            <div
              key={item.id}
              className="flex-none w-80 sm:w-96 bg-white rounded-xl shadow-lg hover:shadow-xl transition transform hover:scale-105"
            >
              {/* Image */}
              <div className="relative h-60 rounded-t-xl overflow-hidden group">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                {/* View Button on Hover */}
                <div className="absolute inset-0 bg-transparent bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={() => openModal(item)}
                    className="bg-white text-gray-800 px-6 py-2 rounded-full font-semibold hover:bg-gray-100"
                  >
                    View
                  </button>
                </div>
                {/* Category Tag */}
                <span className="absolute top-4 left-4 text-xs text-white bg-gray-900 bg-opacity-70 px-3 py-1 rounded-full">
                  {item.category}
                </span>
              </div>

              {/* Info */}
              <div className="p-6 text-left">
                <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                <p className="text-gray-600 mt-1">{item.location}</p>
                <p className="text-sm text-gray-500">{item.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Section */}
      {showModal && selected && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 relative">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-700 hover:text-black text-2xl font-bold"
            >
              ×
            </button>

            {/* Image */}
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full h-64 object-cover rounded-lg"
            />

            {/* Details */}
            <div className="mt-6">
              <h2 className="text-2xl font-bold text-gray-900">{selected.title}</h2>
              <p className="text-gray-600 mt-2">{selected.description}</p>
              <p className="mt-4 text-sm text-gray-500">
                📍 {selected.location} • 📅 {selected.year}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Portfolio;
