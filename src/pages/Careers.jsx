import React, { useState } from "react";
import { CircleChevronRight } from 'lucide-react';

const Careers = () => {
  const [careerForm, setCareerForm] = useState({
    name: "",
    contact: "",
    email: "",
    education: "",
    post: "",
    currentAddress: "",
    permanentAddress: "",
    query: "",
  });

  const [quotationForm, setQuotationForm] = useState({
    name: "",
    contact: "",
    email: "",
    country: "",
    product: "",
    quantity: "",
    query: "",
  });

  const sendToWhatsApp = (formData) => {
    const number = "+916299755934"; // Change to your WhatsApp number
    const message = Object.entries(formData)
      .map(([key, value]) => `${key}: ${value}`)
      .join("%0A");
    window.open(`https://wa.me/${number}?text=${message}`, "_blank");
  };

  return (
    <div className="font-sans text-gray-800">
      {/* Step 1: Hero Section */}
      <div  className="relative w-full h-[60vh] bg-[url('https://nehashiinternational.com/wp-content/uploads/2021/10/Nehashi-Banner-1.jpg')] bg-cover bg-center flex items-center justify-center">
        <div className="bg-black bg-opacity-60 absolute inset-0"></div>
        <div className="relative text-center text-white z-10">
          <h1 className="text-5xl font-bold mb-4 animate-fadeIn">Careers</h1>
          <p className="text-lg tracking-wide">Home / Careers</p>
        </div>
      </div>

      {/* Step 2: Company Info */}
      <div className="max-w-6xl mx-auto px-6 py-16 text-center transition-all duration-500 hover:scale-[1.02]">
        <h2 className="md:text-3xl font-bold text-green-700 mb-6">
          Join Nehashi International
        </h2>
        <p className="text-gray-700 text-left text-lg leading-relaxed">
          Our company strives to provide all its employees with the best work
          environment possible. We believe that each employee contributes
          directly to the company’s growth and success.
        </p>
        <p className="mt-4 text-gray-700 text-left text-lg leading-relaxed">
          Please submit a resume with cover letter to{" "}
          <span className="font-semibold text-green-600">
            hr@nehashiinternational.com
          </span>
          . Please type the post you are applying for. Someone from Human
          Resources will contact you if your experience and objectives match any
          open position.
        </p>
      </div>

      {/* Step 3: Two Column Section */}
      <div className="max-w-7xl mx-auto px-6  grid md:grid-cols-2 gap-10">
        {/* Left Form */}
        <div className="p-4 bg-green-50 rounded-2xl shadow-lg hover:shadow-2xl transition">
          <h3 className="text-2xl font-bold text-green-700 mb-6">
            Career Form
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendToWhatsApp(careerForm);
            }}
            className="space-y-4"
          >
            {[
              ["Your Name *", "name"],
              ["Contact No. *", "contact"],
              ["Your Email *", "email"],
              ["Highest Education *", "education"],
              ["Post Applying For *", "post"],
              ["Current Address *", "currentAddress"],
              ["Permanent Address *", "permanentAddress"],
              ["Explain your query in brief (Optional)", "query"],
            ].map(([label, field]) => (
              <div key={field}>
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  {label}
                </label>
                <input
                  type="text"
                  value={careerForm[field]}
                  onChange={(e) =>
                    setCareerForm({ ...careerForm, [field]: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                  required={label.includes("*")}
                />
              </div>
            ))}
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Right: Product Category */}
        <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
          <h3 className="md:text-2xl font-bold text-green-700 mb-6">
            Product Categories
          </h3>
          <ul className="space-y-4 text-gray-700">
            {[
              "Range of Makhana (Foxnut)",
              "Dry Fruits",
              "Spices",
              "Fresh Fruits & Vegetables",
              "Cereals",
              "Seedlac",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-2 md:text-lg font-bold hover:text-green-600 transition"
              >
                <CircleChevronRight className="text-green-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Step 4: Get Free Quotation */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
          Get Free Quotation
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendToWhatsApp(quotationForm);
          }}
          className="bg-green-50 p-8 rounded-2xl shadow-lg space-y-4"
        >
          {[
            ["Your Name *", "name"],
            ["Contact No. *", "contact"],
            ["Your Email *", "email"],
            ["Country *", "country"],
            ["Product *", "product"],
            ["Quantity in Kg *", "quantity"],
            ["Explain your query in brief (Optional)", "query"],
          ].map(([label, field]) => (
            <div key={field}>
              <label className="block text-gray-700 text-sm font-medium mb-1">
                {label}
              </label>
              <input
                type="text"
                value={quotationForm[field]}
                onChange={(e) =>
                  setQuotationForm({
                    ...quotationForm,
                    [field]: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                required={label.includes("*")}
              />
            </div>
          ))}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Submit
          </button>
        </form>
      </div>

      {/* Step 5: Thank You Message */}
      <div className="text-center py-10 bg-green-700 text-white text-lg font-medium tracking-wide">
        Thank you for reaching out!
      </div>
    </div>
  );
};

export default Careers;
