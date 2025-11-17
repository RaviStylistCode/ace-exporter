import React, { useState } from "react";
import { CircleChevronRight } from 'lucide-react';

const About = () => {

  const makhanaProducts = [
  {
    name: "Just Makhana",
    img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    desc: "Pure roasted makhana with natural flavor and crunchiness.",
  },
  {
    name: "Thai Chilli Makhana",
    img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    desc: "Spicy and tangy makhana with Thai chili seasoning.",
  },
  {
    name: "BBQ Makhana",
    img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    desc: "Smoky barbecue flavored makhana for a bold taste.",
  },
  {
    name: "Cheese & Herbs Makhana",
    img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    desc: "Cheesy makhana blended with aromatic herbs for extra flavor.",
  },
  {
    name: "Peri Peri Makhana",
    img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    desc: "Hot and zesty peri peri flavored makhana snack.",
  },
  {
    name: "Minty Pudina Makhana",
    img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    desc: "Refreshing mint-flavored makhana with a cooling aftertaste.",
  },
];

  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    country: "",
    product: "",
    quantity: "",
    query: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `*Product Enquiry (Nehashi International)*%0A
Name: ${formData.name}%0A
Contact: ${formData.contact}%0A
Email: ${formData.email}%0A
Country: ${formData.country}%0A
Product: ${formData.product}%0A
Quantity: ${formData.quantity}%0A
Query: ${formData.query}`;
    const whatsappNumber = "+916299755934"; // 🔁 Replace with your WhatsApp number (with country code)
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="font-sans text-gray-800">
      {/* 🟩 Step 1: Hero Section */}
      <div
        className="relative w-full h-[60vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1738680981750-8e86e384501e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODR8fGRyeSUyMGZydWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500')," // dry fruits background
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative text-center text-white">
          <h1 className="text-4xl font-bold mb-2">About Nehashi International</h1>
          <p className="text-lg">Home / About Nehashi International</p>
        </div>
      </div>

      <div>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-4 mt-4">
        {makhanaProducts.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
          >
            <div className="overflow-hidden">
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-60 object-cover transform hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-5 text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {item.name}
              </h3>
              <p className="text-gray-600 text-sm mb-3">{item.desc}</p>
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition duration-300 cursor-pointer">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
      </div>

      {/* 🟩 Step 2: About Content */}
      <div className="max-w-7xl mx-auto px-6 py-15 grid md:grid-cols-2 gap-10 ">
        {/* Left Side: About Info */}
        <div>
          {/* <h2 className="text-3xl font-semibold mb-6">Who We Are</h2> */}
          <p className="text-gray-700 leading-7 mb-4">
            Nehashi International founded in 2016 is leading the way in developing extraordinary
            products from quality ingredients, getting from diverse industries, has ability to respond
            to changing consumer needs and retain their competitive edge, locally and globally. We are
            a one point solution for Indian Cereals, Dry Fruits, Spices, Nuts, Fresh Fruits and Fresh
            Vegetables.
          </p>
          <p className="text-gray-700 leading-7 mb-4">
            Phool Makhana also known as Foxnuts is Nehashi’s core item. Right from the cultivation,
            Team Nehashi is engaged in its processing, packaging, distribution and export to all nooks
            and corners of the world.
          </p>

          <h3 className="font-semibold text-xl mt-6 mb-2">Our Flavored Makhana Range:</h3>
          <ul className="list-disc list-inside text-gray-700">
            {[
              "Just Makhana",
              "Thai Chilli Makhana",
              "BBQ Makhana",
              "Ranch Makhana",
              "Pink Salt Makhana",
              "Tangy Jaljeera Makhana",
              "Cheese & Herbs Makhana",
              "Cheese Makhana",
              "Minty Pudina Makhana",
              "Tomato Makhana",
              "Salt & Pepper Makhana",
              "Peri Peri Makhana",
            ].map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <p className="text-gray-700 leading-7 mt-4">
            Nehashi’s core objective is to establish ourselves firmly as a leader in the exports market
            by exporting the finest quality of Cereals, Spices and Indian Nuts to consumers across the
            world. We strive hard to keep up our quality and ensure our Fox Nuts meet export standards
            from cultivation to packaging to delivery.
          </p>
        </div>

        {/* Right Side: Product Categories + Form */}
        <div>
          {/* Product Categories */}
          <div className="bg-green-50 p-6 rounded-2xl shadow mb-8">
            <h3 className="text-2xl font-semibold mb-4 text-green-700">Product Categories</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex  gap-2 font-bold"> <CircleChevronRight /> Range of Makhana (Foxnut)</li>
              <li className="flex  gap-2 font-bold"> <CircleChevronRight /> Dry Fruits</li>
              <li className="flex  gap-2 font-bold"> <CircleChevronRight /> Spices</li>
              <li className="flex  gap-2 font-bold"> <CircleChevronRight /> Fresh Fruits & Vegetables</li>
              <li className="flex  gap-2 font-bold"> <CircleChevronRight /> Cereals</li>
              <li className="flex  gap-2 font-bold"> <CircleChevronRight /> Seedlac</li>
            </ul>
          </div>

          {/* Quotation Form */}
          <div className="bg-white p-6 rounded-2xl shadow-md border">
            <h3 className="text-2xl font-semibold mb-4 text-green-700">Get Free Quotation</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name *"
                required
                onChange={handleChange}
                className="w-full p-3 border rounded-md"
              />
              <input
                type="text"
                name="contact"
                placeholder="Contact No. *"
                required
                onChange={handleChange}
                className="w-full p-3 border rounded-md"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email *"
                required
                onChange={handleChange}
                className="w-full p-3 border rounded-md"
              />
              <input
                type="text"
                name="country"
                placeholder="Country *"
                required
                onChange={handleChange}
                className="w-full p-3 border rounded-md"
              />

              <select
                name="product"
                onChange={handleChange}
                required
                className="w-full p-3 border rounded-md"
              >
                <option value="">— Please choose a product —</option>
                <option>Range of Makhana (Foxnut)</option>
                <option>Dry Fruits</option>
                <option>Spices</option>
                <option>Fresh Fruits & Vegetables</option>
                <option>Cereals</option>
                <option>Seedlac</option>
              </select>

              <input
                type="text"
                name="quantity"
                placeholder="Quantity in Kg *"
                required
                onChange={handleChange}
                className="w-full p-3 border rounded-md"
              />
              <textarea
                name="query"
                placeholder="Explain your query in brief (Optional)"
                rows="3"
                onChange={handleChange}
                className="w-full p-3 border rounded-md"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-md transition"
              >
                Send on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
