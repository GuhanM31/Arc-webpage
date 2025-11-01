import React from "react";

function Process() {
  
  const steps = [
    {
      number: 1,
      title: "Research Project",
      description:
        "Research drives our creativity and design innovation. Each project is shaped by insight, analysis, and imagination.",
    },
    {
      number: 2,
      title: "Evaluate Plans",
      description:
        "We carefully check every plan for accuracy and quality. Each detail is reviewed for function, look, and client needs.",
    },
    {
      number: 3,
      title: "Best Results",
      description:
        "We aim for the best outcome in every detail. Our designs combine beauty, usefulness, and innovation.",
    },
  ];

  return (
    <div id="our-process" className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto text-center">
        {/* Title Section */}
        <p className="text-2xl font-semibold text-gray-500 mb-2">Why Choose Us</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
          Work Process <span className="text-[#8c8380]">We Follow</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto mb-16">
          Research and concept, designed with purpose. We execute efficiently to
          deliver timeless, functional spaces.
        </p>

        {/* Steps Section */}
        <div className="flex flex-col lg:flex-row justify-center items-center gap-12">
          {steps.map((item, index) => (
            <div
              key={index}
              className="w-full lg:w-1/3 flex flex-col items-center text-center"
            >
              <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-gray-300 bg-white flex items-center justify-center">
                
                {/* Number circle */}
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-10 h-10 rounded-full bg-[#a7958f] text-white flex items-center justify-center font-bold">
                  {item.number}
                </div>

                {/* Inner text */}
                <div className="px-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>

              {/* Small line (for mobile) */}
              {index < steps.length - 1 && (
                <div className="lg:hidden w-px h-12 bg-gray-300 my-4"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Process;
