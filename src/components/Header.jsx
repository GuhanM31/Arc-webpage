import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/images/nav.photo.jpg";
import logo from "../assets/images/nav.logo.jpeg";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Our Feature", href: "#our-feature" },
    { name: "Our Process", href: "#our-process" },
    { name: "Team", href: "#Team" },
    { name: "Portfolio", href: "#Portfolio" },
    { name: "Contact", href: "#Contact" },
  ];

  return (
    <div id="home">
      <div className="bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-7xl relative rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          
          {/* Navbar */}
          <header className="absolute top-0 left-0 right-0 p-4 z-20">
            <div className="bg-white rounded-xl p-3 flex items-center justify-between mx-auto max-w-6xl shadow-md">
              
              {/* Logo */}
              <img src={logo} alt="Navarc Logo" className="w-16 h-14 object-contain" />

              {/* Desktop Nav */}
              <nav className="hidden md:flex space-x-10 text-md font-medium text-gray-700">
                {navItems.map((item) => (
                  <a key={item.name} href={item.href} className="hover:text-amber-700">
                    {item.name}
                  </a>
                ))}
              </nav>

              {/* Measurement Button */}
              <button
                onClick={() => navigate("/Measurement")}
                className="hidden md:block px-5 py-2 bg-[#a7958f] text-white text-sm font-semibold rounded-lg hover:bg-[#8d7870]"
              >
                Measurement check
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 rounded-md hover:bg-gray-100"
              >
                {menuOpen ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-gray-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-gray-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
              <div className="md:hidden mt-3 mx-3 bg-white rounded-lg shadow-lg border border-gray-200">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block px-4 py-3 text-gray-700 hover:bg-amber-50 hover:text-amber-700"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    navigate("/Measurement");
                  }}
                  className="w-full text-left px-4 py-3 bg-[#a7958f] text-white font-semibold rounded-b-lg hover:bg-[#8d7870]"
                >
                  Measurement check
                </button>
              </div>
            )}
          </header>

          {/* Hero Section */}
          <div className="relative w-full h-[500px] flex items-end overflow-hidden">
            <img
              src={bgImage}
              alt="Background"
              className="absolute left-1/2 -translate-x-1/2 w-[120%] h-full object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-30"></div>

            <div className="relative z-10 w-full mx-auto px-6 pb-12 flex flex-col sm:flex-row justify-between items-end">
              <div className="text-white mb-6 sm:mb-0 sm:w-1/2">
                <h1 className="text-3xl font-bold leading-tight">
                  Designing spaces that inspire.
                  <br />
                  <span className="text-gray-300">
                    We turn imagination into timeless architecture.
                  </span>
                </h1>
              </div>

              <div className="sm:w-1/2 flex flex-col items-start sm:items-end text-left sm:text-right">
                <div className="p-3 bg-white/20 rounded-md max-w-xs mb-4">
                  <p className="text-xs text-white font-light">
                    Building the future with creativity and craftsmanship. From concept to completion, we design with vision.
                  </p>
                </div>
                <button className="px-6 py-2 bg-[#a7958f] text-white text-sm font-semibold rounded-lg hover:bg-[#8d7870]">
                  Start Your Journey
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Header;
