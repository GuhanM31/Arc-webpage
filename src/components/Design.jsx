import React from "react";

// Import images
import arcimg from "../assets/images/nav.photo1.jpg";
import arcimg5 from "../assets/images/nav.photo5.jpg";
import arcimg6 from "../assets/images/nav.photo6.jpg";
import arcimg7 from "../assets/images/nav.photo7.jpg";
import design1 from "../assets/images/nav.design1.jpg";
import design2 from "../assets/images/nav.design2.jpg";
import design3 from "../assets/images/nav.design3.jpg";

function Design() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-md p-6">
        
        {/* --- Top Image Section --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-100 p-2 rounded-lg h-40 flex items-center justify-center overflow-hidden">
            <img src={arcimg} alt="Design 1" className="w-full h-full object-cover rounded-md" />
          </div>
          <div className="bg-gray-100 p-2 rounded-lg h-40 flex items-center justify-center overflow-hidden"> 
             <img src={arcimg6} alt="Design Item B" className="w-full h-full object-cover rounded-md" /> 
             </div>
          <div className="bg-gray-100 p-2 rounded-lg h-40 flex items-center justify-center overflow-hidden">
            <img src={arcimg7} alt="Design 3" className="w-full h-full object-cover rounded-md" />
          </div>
        </div>

        {/* --- Middle Text & Image Section --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2 bg-gray-50 p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-2">NAV_ASSOCIATES</h2>
            <h2 className="text-4xl mb-2">
              Awesome <span className="text-[#a7958f]">Features</span>
            </h2>
            <p className="text-gray-600">
              Spaces that connect people, emotions, and purpose. We design environments that inspire everyday living.
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-md overflow-hidden">
            <img src={arcimg5} alt="Sofa" className="w-full h-40 object-cover rounded-md" />
          </div>
        </div>

        {/* --- Bottom Gallery Section --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left: Design Gallery */}
          <div className="bg-white p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">Design</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-200 h-64 rounded-md overflow-hidden">
                <img src={design1} alt="Gallery 1" className="w-full h-full object-cover" />
              </div>
              <div className="bg-gray-300 h-64 rounded-md overflow-hidden">
                <img src={design2} alt="Gallery 2" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Right: Product Showcase */}
          <div className="bg-gray-100 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-black mb-4">Product Showcase</h3>
            <div className="bg-gray-700 rounded-md overflow-hidden h-96">
              <img src={design3} alt="Product" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Design;
