import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Send data on WhatsApp
  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, contact, email, subject, message } = formData;
    const phoneNumber = "+916299755934"; // WhatsApp number (with country code)
    const text = `*New Enquiry From Ace Exporter Website*%0A%0A*Name:* ${name}%0A*Contact:* ${contact}%0A*Email:* ${email}%0A*Subject:* ${subject}%0A*Message:* ${message}`;
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${text}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="font-[Poppins]">
      {/* Step 1: Hero Section */}
      <section
        className="relative w-full h-[50vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1615485290349-1d01b3828c8f?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Contact <span className="text-amber-400">Us</span>
          </h1>
          <p className="text-lg text-gray-200">
            Home <span className="text-amber-400">›</span> Contact Us
          </p>
        </div>
      </section>

      {/* Step 2: Contact Info */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
        {/* Left: Address Info */}
        <div>
          <h2 className="lg:text-3xl font-semibold text-green-700 mb-6">
            Get in Touch with Nehashi International
          </h2>
          <p className="text-gray-700 mb-6">
            India‘s Leading Dry Fruits, Cereals and Spices Exporter
          </p>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <div>
              <h3 className="font-bold text-green-800">Registered Address:</h3>
              <p>
                Patligram, Bajrangpuri, Sardar Patel Colony, Patna, Bihar, India
                – 800006
              </p>
            </div>

            <div>
              <h3 className="font-bold text-green-800">Corporate Address:</h3>
              <p>
                Office No: 404, 4th Floor, Al Rifaa Plaza, Khalid Bin Al Waleed
                Road, Near Sharf DG Metro Station, Al Fahidi, P.O. Box: 44413,
                Dubai, UAE
              </p>
            </div>

            <div>
              <p>
                <span className="font-semibold">Email:</span>{" "}
                info@nehashiinternational.com, foodstuff@nehashiinternational.com
              </p>
              <p>
                <span className="font-semibold">Web:</span>{" "}
                www.nehashiinternational.in | www.nehashiinternational.com
              </p>
              <p>
                <span className="font-semibold">Tel:</span> +971542186962 ,{" "}
                +91-8292308103 , +918803444499
              </p>
            </div>

            <div>
              <h3 className="font-bold text-green-800">Branch Office:</h3>
              <p>
                G65, Haware Fantasia Business Park, Sector 30A, Vashi, Navi
                Mumbai – 400703
              </p>
              <p>
                <span className="font-semibold">Phone:</span> +91-8292308103 ,
                +918803444499 , +919839874289
              </p>
              <p>
                <span className="font-semibold">WhatsApp:</span> +91-8292308103 ,
                +918803444499
              </p>
              <p>
                <span className="font-semibold">Email:</span>{" "}
                Info@nehashiinternational.com,
                nehashiinternational@gmail.com
              </p>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <h2 className="text-2xl font-bold text-center text-green-700 mb-6">
            CONTACT / ENQUIRY FORM
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Your Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Contact Number *
              </label>
              <input
                type="text"
                name="contact"
                required
                value={formData.contact}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Your Email *
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Your Message
              </label>
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition duration-300"
            >
              Send on WhatsApp
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
