import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Globe, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-r from-green-800 via-green-900 to-green-950 text-white pt-14 pb-8 px-6 md:px-20 overflow-hidden">
      {/* subtle glow background */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-400 via-green-800 to-green-950 blur-3xl"></div>

      {/* Main Grid */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-10 lg:gap-20 z-10">

        {/* 1️⃣ Important Links */}
        <div className="flex flex-col justify-between bg-white/5 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-green-700 hover:translate-y-[-5px] transition-all duration-500">
          <div>
            <h2 className="text-2xl font-semibold mb-5 text-yellow-400 border-b-2 border-yellow-400 inline-block pb-1">
              Important Links
            </h2>
            <ul className="space-y-2 text-gray-200 text-sm font-medium tracking-wide">
              {[
                { name: "Home", path: "/" },
                { name: "About Nehashi International", path: "/about" },

                { name: "Careers", path: "/careers" },
                
                { name: "Contact Us", path: "/contact" },
                { name: "Products Category", path: "/products" },
                { name: "Range of Makhana (Foxnut)", path: "/products" },
                { name: "Dry Fruits", path: "/products" },
                { name: "Spices", path: "/products" },
                { name: "Fresh Fruits & Vegetables", path: "/products" },
                { name: "Cereals", path: "/products" },
                { name: "Seedlac", path: "/products" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="hover:text-yellow-300 transition-all duration-300 block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 2️⃣ Stay Connected */}
        <div className="flex flex-col  justify-between bg-white/5 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-green-700 hover:translate-y-[-5px] transition-all duration-500">
          <div>
            <h2 className="text-2xl font-semibold mb-5 text-yellow-400 border-b-2 border-yellow-400 inline-block pb-1">
              Stay Connected
            </h2>
            <div className="space-y-4 text-gray-100 text-sm leading-relaxed">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-yellow-300 mt-1 mr-3" />
                <p>
                  <strong>Registered:</strong> Patligram, Bajrangpuri, Sardar Patel Colony, Patna, Bihar, India - 800006
                </p>
              </div>

              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-yellow-300 mt-1 mr-3" />
                <p>
                  <strong>Corporate:</strong> NEHASHI FOODSTUFF TRADING CO. L.L.C, Al Fahidi, Dubai, UAE.
                </p>
              </div>

              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-yellow-300 mt-1 mr-3" />
                <p>
                  <strong>Branch:</strong> Haware Fantasia Business Park, Vashi, Navi Mumbai - 400703
                </p>
              </div>

              <div className="flex items-center mt-3">
                <Mail className="w-5 h-5 text-yellow-300 mr-3" />
                <p>
                  info@nehashiinternational.com <br /> foodstuff@nehashiinternational.com
                </p>
              </div>

              <div className="flex items-center mt-3">
                <Phone className="w-5 h-5 text-yellow-300 mr-3" />
                <p>+971542186962 | +91-8292308103 | +918803444499</p>
              </div>

              <div className="flex items-center mt-3">
                <Globe className="w-5 h-5 text-yellow-300 mr-3" />
                <p>
                  www.nehashiinternational.in <br /> www.nehashiinternational.com
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3️⃣ Business Hour & Social */}
        <div className="flex flex-col  justify-between bg-white/5 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-green-700 hover:translate-y-[-5px] transition-all duration-500">
          <div>
            <h2 className="text-2xl font-semibold mb-5 text-yellow-400 border-b-2 border-yellow-400 inline-block pb-1">
              Business Hour
            </h2>
            <div className="flex items-center text-gray-100 mt-3">
              <Clock className="w-5 h-5 text-yellow-300 mr-3" />
              <p>Monday – Saturday <br /> 10:00 AM – 7:00 PM</p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="mt-10">
            <h2 className="text-xl font-semibold mb-3 text-yellow-300">Follow Us</h2>
            <div className="flex gap-4 mt-4">
              {[
                { icon: "fab fa-facebook-f" },
                { icon: "fab fa-instagram" },
                { icon: "fab fa-linkedin-in" },
                { icon: "fab fa-x-twitter" },
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="bg-yellow-400/90 p-3 rounded-full text-green-900 hover:bg-yellow-300 transition-all transform hover:scale-110 duration-300 shadow-md"
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="relative z-10 border-t border-green-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-300 text-sm">
        <p>
          © 2025 <span className="text-yellow-300 font-semibold">Ace Exporter</span> |
          Website Designed by <span className="text-yellow-400">Ravi</span>
        </p>
        <p className="mt-3 md:mt-0">All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
