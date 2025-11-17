import React from "react";

// Sample team data
const teamMembers = [
  {
    name: "Mr. Ravi Kumar",
    designation: "Founder & CEO",
    img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Ms. Priya Sharma",
    designation: "Head of Operations",
    img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Mr. Ajay Verma",
    designation: "Export Manager",
    img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Ms. Anjali Mehta",
    designation: "Quality Control Head",
    img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Mr. Sanjay Patel",
    designation: "Marketing Director",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
  },
];

const Coreteam = () => {
  return (
    <section className="bg-gray-50 py-6 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-6">
          Our <span className="text-amber-600">Core Team</span>
        </h2>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="overflow-hidden h-56">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-4 text-center">
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-1">
                  {member.name}
                </h3>
                <p className="text-gray-600 text-sm md:text-base">{member.designation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Coreteam;
