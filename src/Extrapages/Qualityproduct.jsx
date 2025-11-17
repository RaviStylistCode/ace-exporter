import React from "react";
import { ArrowRight } from "lucide-react";

const products = [
  {
    title: "Range of Makhana (Foxnut)",
    img: "https://images.unsplash.com/photo-1710421576768-ff985fa63b60?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Dry Fruits",
    img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Spices",
    img: "https://images.unsplash.com/photo-1716816211590-c15a328a5ff0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c3BpY2V8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Cereals",
    img: "https://images.unsplash.com/photo-1614961234274-f204d01c115e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2VyZWFsfGVufDB8fDB8fHww",
  },
  {
    title: "Fresh Fruits & Vegetables",
    img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Seedlac",
    img: "https://plus.unsplash.com/premium_photo-1725878603130-1cf318b481c3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHNlZWRsYWN8ZW58MHx8MHx8fDA%3D",
  },
];

const Qualityproduct = () => {
  return (
    <div className="bg-gradient-to-b from-white to-gray-50 py-5 px-6">
      <h2 className="text-2xl md:text-4xl font-bold text-center text-gray-800 mb-10">
        Our Quality Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {products.map((product, index) => (
          <div
            key={index}
            className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            {/* Image Section */}
            <div className="overflow-hidden h-56">
              <img
                src={product.img}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
              />
            </div>

            {/* Content Section */}
            <div className="p-5 flex flex-col justify-between h-24">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                {product.title}
              </h3>
              <button className="flex items-center text-blue-600 font-medium hover:gap-2 transition-all">
                Read More <ArrowRight className="ml-1 w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Qualityproduct;
