import React from "react";
import mem1 from "../assets/images/team.member1.jpg";
import mem2 from "../assets/images/team.member2.jpg";
import mem3 from "../assets/images/team.member3.jpg";
import mem4 from "../assets/images/team.member4.jpg";

function Team() {
  
  const members = [
    { name: "ARSHATH AHAMED", role: "Core Team, Nav-arc", image: mem1 },
    { name: "NITHISH KUMAR", role: "Core Team, Nav-arc", image: mem2 },
    { name: "VIJAY MARAN", role: "Core Team, Nav-arc", image: mem3 },
    { name: "VISALACHI", role: "Core Team, Nav-arc", image: mem4 },
  ];

  return (
    <section id="Team" className="bg-gray-50 px-4">
      <div className="max-w-6xl mx-auto text-center">
        {/* Title Section */}
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Our <span className="text-[#8c8380]">Team</span>
        </h2>
        <p className="text-gray-600 mb-12">
          Meet the talented people behind our creative designs.
        </p>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((person, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg overflow-hidden transition"
            >
              {/* Member Image */}
              <img
                src={person.image}
                alt={person.name}
                className="w-full h-80 object-cover grayscale hover:grayscale-0 transition"
              />

              {/* Member Info */}
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800">
                  {person.name}
                </h3>
                <p className="text-gray-500">{person.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
