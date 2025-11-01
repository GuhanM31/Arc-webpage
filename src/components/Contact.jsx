import React, { useState } from "react";
import logo from "../assets/images/nav.logo.jpeg";

function Contact() {
  // Form data (name, email, message)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Update form input values
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  // When user submits the form
  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");

    // Reset form
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <section
      id="Contact"
      className="relative bg-gradient-to-b from-white via-gray-50 to-gray-100 text-gray-900 py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Background circles */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-amber-100 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-amber-200 rounded-full blur-3xl opacity-20"></div>

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:space-x-16 items-start">
          {/* Left Section */}
          <div className="lg:w-1/2 mb-12">
            <h1 className="text-4xl font-extrabold mb-6 leading-tight">
              Let’s <span className="text-[#807775]">Connect</span>
            </h1>
            <p className="text-gray-600 text-sm mb-8">
              NAV_ASSOCIATES is one of Tamil Nadu’s most innovative design practices,
              specializing in <b>Architecture</b> and <b>Interior Design</b>. Fill out the
              form below and let’s discuss your vision.
            </p>

            <div className="w-32 h-1 bg-amber-700 rounded-full mb-10"></div>

            <h2 className="text-2xl font-bold mb-4">Direct Contact</h2>

            <div className="grid grid-cols-2 gap-y-4">
              <div>
                <h3 className="text-sm text-gray-500 mb-1">General Inquiries</h3>
                <a
                  href="mailto:nav.associates123@gmail.com"
                  className="text-gray-800 hover:text-amber-700"
                    style={{ fontFamily: "Nunito, sans-serif" }}
                >
                 nav.associates123@gmail.com
                </a>
              </div>
              <div>
                <h3 className="text-sm text-gray-500 mb-1">Phone</h3>
                <a
                  href="tel:+917010945818"
                  className="text-gray-800 hover:text-amber-700"
                >
                  +91 98765 43210
                </a>
              </div>
              <div>
                <h3 className="text-sm text-gray-500 mb-1">Careers</h3>
                <a
                  href="mailto:nav.associates.work"
                  className="text-gray-800 hover:text-amber-700"
                >
                  nav.associates.work
                </a>
              </div>
              <div>
                <h3 className="text-sm text-gray-500 mb-1">Address</h3>
                <p className="text-gray-800">Trichy, Tamil Nadu</p>
              </div>
            </div>
          </div>

          {/* Right Section (Form) */}
          <div className="w-full lg:w-1/2 p-6 sm:p-8 bg-white rounded-xl shadow-2xl border border-gray-100 ">
            <h2 className="text-3xl font-bold mb-6 text-center text-[#8c8380]">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-2">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-amber-500 focus:border-amber-500"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="name@example.com"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-amber-500 focus:border-amber-500"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Project Details / Message
                </label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your project..."
                  style={{ fontFamily: "Nunito, sans-serif" }}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-amber-500 focus:border-amber-500"
                ></textarea>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3 bg-[#8c8380] text-white font-semibold rounded-lg hover:bg-amber-700 transition transform hover:scale-105"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-16 border-t border-gray-200 pt-10 flex flex-wrap justify-center gap-8">
          <a href="#" className="text-gray-600 text-lg hover:text-amber-700">
            Instagram
          </a>
          <a href="#" className="text-gray-600 text-lg hover:text-amber-700">
            Telegram
          </a>
        </div>

        {/* Footer */}
        <div className="mt-12 flex flex-col items-center">
          <img
            src={logo}
            alt="Navarc Logo"
            className="w-36 h-28 rounded-3xl object-cover shadow-xl border hover:scale-105 transition"
          />
          <p className="mt-4 text-gray-600 text-sm">© 2025 Navarc. All Rights Reserved.</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
