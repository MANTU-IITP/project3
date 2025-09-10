import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-10 border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Column 1 - Brand */}
        <div>
          <h1 className="text-xl font-bold text-gray-800">Wanderhub</h1>
          <p className="text-gray-600 mt-3">
            Find unique places to stay and things to do around the world.
          </p>
        </div>

        {/* Column 2 - Explore */}
        <div>
          <h2 className="font-semibold text-gray-800 mb-3">Explore</h2>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:underline">Cities</a></li>
            <li><a href="#" className="hover:underline">Villas</a></li>
            <li><a href="#" className="hover:underline">Apartments</a></li>
            <li><a href="#" className="hover:underline">Cabins</a></li>
          </ul>
        </div>

        {/* Column 3 - Support */}
        <div>
          <h2 className="font-semibold text-gray-800 mb-3">Support</h2>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:underline">Help Center</a></li>
            <li><a href="#" className="hover:underline">Cancellation Options</a></li>
            <li><a href="#" className="hover:underline">Safety Information</a></li>
            <li><a href="#" className="hover:underline">Contact Us</a></li>
          </ul>
        </div>

        {/* Column 4 - Social Links */}
        <div>
          <h2 className="font-semibold text-gray-800 mb-3">Follow Us</h2>
          <div className="flex gap-4 text-gray-700 text-lg">
            <a href="#"><FaFacebook className="hover:text-blue-600" /></a>
            <a href="#"><FaTwitter className="hover:text-sky-500" /></a>
            <a href="#"><FaInstagram className="hover:text-pink-500" /></a>
            <a href="#"><FaLinkedin className="hover:text-blue-700" /></a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300 text-center py-4 text-gray-600 text-sm">
        © {new Date().getFullYear()} Wanderub.All rights reserved.
      </div>
    </footer>
  );
}
