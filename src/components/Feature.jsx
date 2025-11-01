import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectFeature, clearFeature } from "../redux/featureSlice";

function Feature() {
  const dispatch = useDispatch();
  const selectedFeature = useSelector((state) => state.feature.selectedFeature);

  const features = [
    {
      id: 1,
      title: "Residential Design",
      description:
        "Creative, functional home designs blending modern architecture with sustainability.",
      extraLines: [
        "We design living spaces that perfectly balance beauty, functionality, and comfort.",
        "Every home we craft is tailored to meet lifestyle needs with innovative architectural solutions.",
      ],
    },
    {
      id: 2,
      title: "Interior Design",
      description:
        "Elegant interiors that balance comfort, aesthetics, and practical space use.",
      extraLines: [
        "We create interior environments that reflect personality and modern sophistication.",
        "Attention to color, lighting, and texture ensures each space feels both inviting and unique.",
      ],
    },
    {
      id: 3,
      title: "Landscape Design",
      description:
        "Eco-friendly landscape solutions that harmonize buildings with nature.",
      extraLines: [
        "Our landscape designs promote natural harmony, sustainability, and visual elegance.",
        "We integrate green spaces that enhance relaxation and environmental balance.",
      ],
    },
  ];

  return (
    <div id="our-feature" className="bg-gray-100 p-4 py-5">
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-md p-6 mb-3">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-10">
          Awesome <span className="text-[#8c8380]">Features</span>
        </h1>

        {/* --- Feature Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.id}
              onClick={() => dispatch(selectFeature(feature))}
              className={`cursor-pointer border rounded-lg p-6 shadow hover:scale-105 transition 
              ${
                selectedFeature?.id === feature.id
                  ? "bg-[#8c8380] text-white"
                  : "bg-white"
              }`}
            >
              <h2 className="text-xl font-semibold mb-2">{feature.title}</h2>
              <p className="text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* --- Selected Feature Detail View --- */}
        {selectedFeature && (
          <div className="mt-12 p-8 bg-gray-50 rounded-lg border">
            <h2 className="text-3xl font-bold mb-4 text-[#8c8380]">
              {selectedFeature.title} - Details
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              {selectedFeature.description}
            </p>

            {/* ✅ Unique Extra Lines for Each Feature */}
            {selectedFeature.extraLines.map((line, index) => (
              <p key={index} className="text-gray-700 leading-relaxed mb-2">
                {line}
              </p>
            ))}

            <button
              onClick={() => dispatch(clearFeature())}
              className="mt-6 px-6 py-2 bg-[#8c8380] text-white rounded hover:bg-amber-700"
            >
              Back to Features
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Feature;
