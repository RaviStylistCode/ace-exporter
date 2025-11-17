import { Phone, Menu, X } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full shadow-md bg-white">
      {/* Top Banner */}
      <p className="w-full bg-green-800 text-center py-2 text-white text-sm md:text-lg font-semibold">
        A Govt. Of India Recognised and APEDA Approved Dry Fruits, Spices & Cereals Export House
      </p>

      {/* Main Header */}
      <div className="flex items-center justify-between px-4 py-3 md:px-10">
        {/* Logo */}
        <div className="flex items-center gap-2 select-none">
          <div className="bg-green-700 text-white font-bold text-xl md:text-2xl px-3 py-1 rounded-xl shadow-lg tracking-wide">
            ACE
          </div>
          <p className="text-lg md:text-xl font-semibold text-gray-700 leading-5">
            <span className="block">Ace Exporter</span>
            <span className="text-xs text-gray-500">Premium Export House</span>
          </p>
        </div>

        {/* Call Section - hidden on small screens */}
        <div className="hidden lg:flex flex-row justify-center items-center gap-4 text-right mr-6">
          <div>
            <h3 className="text-sm text-gray-600">Call Us</h3>
            <p className="font-bold text-green-700 flex items-center gap-1">
              <Phone size={16} /> <a href="tel:+919876543210">+91 9876543210</a>
            </p>
          </div>

          <div className="mt-2">
            <h3 className="text-sm text-gray-600">WhatsApp</h3>
            <p className="font-bold text-green-700 flex items-center gap-1">
              <Phone size={16} /> <a href="tel:+919876543210">+91 9876543210</a>
            </p>
          </div>
        </div>

        {/* Navbar Toggle */}
        <button
          className="md:hidden p-2 rounded-lg border border-gray-300"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Desktop Navbar */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 text-lg font-medium text-gray-700">
            <li><Link to="/" className="hover:text-green-700">Home</Link></li>
            <li><Link to="/products" className="hover:text-green-700">Products</Link></li>
            <li><Link to="/about" className="hover:text-green-700">About</Link></li>
            <li><Link to="/careers" className="hover:text-green-700">Career</Link></li>
            <li><Link to="/contact" className="hover:text-green-700">Contact Us</Link></li>
          </ul>
        </nav>
      </div>

      {/* Mobile Navbar */}
      {open && (
        <div className="md:hidden bg-green-50 shadow-inner p-5 animate-slideDown">
          <ul className="flex flex-col space-y-5 text-lg font-medium text-gray-700">
            <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
            <li><Link to="/products" onClick={() => setOpen(false)}>Products</Link></li>
            <li><Link to="/about" onClick={() => setOpen(false)}>About</Link></li>
            <li><Link to="/careers" onClick={() => setOpen(false)}>Career</Link></li>
            <li><Link to="/contact" onClick={() => setOpen(false)}>Contact Us</Link></li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Header;
