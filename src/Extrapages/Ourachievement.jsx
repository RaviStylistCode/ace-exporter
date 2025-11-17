import React, { useEffect, useState } from "react";

const achievementsData = [
  { label: "Happy Clients", count: 367 },
  { label: "Positive Reviews", count: 594 },
  { label: "Team Members", count: 38 },
  { label: "Exporting Countries", count: 19 },
];

const Ourachievement = () => {
  const [counts, setCounts] = useState(
    achievementsData.map(() => 0)
  );

  useEffect(() => {
    let intervals = [];

    achievementsData.forEach((item, index) => {
      let current = 0;
      const increment = Math.ceil(item.count / 100); // smooth increment
      const interval = setInterval(() => {
        current += increment;
        if (current >= item.count) current = item.count;
        setCounts((prev) => {
          const newCounts = [...prev];
          newCounts[index] = current;
          return newCounts;
        });
        if (current >= item.count) clearInterval(interval);
      }, 30);
      intervals.push(interval);
    });

    return () => intervals.forEach((i) => clearInterval(i));
  }, []);

  return (
    <section className="bg-gradient-to-b from-white via-gray-50 to-gray-100 py-10 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-6">
          Our <span className="text-amber-600">Achievements</span>
        </h2>


        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {achievementsData.map((item, index) => (
            <div
              key={index}
              className="bg-slate-300 shadow-md rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-4xl md:text-5xl font-bold text-amber-600">
                {counts[index]}
              </h3>
              <p className="text-gray-700 mt-2 text-sm md:text-base">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ourachievement;
