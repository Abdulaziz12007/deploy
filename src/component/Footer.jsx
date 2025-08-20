import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const FooterBottom = () => {
  return (
    <footer className="bg-[#FAFAFA] border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div>
          <h2 className="flex items-center text-2xl font-bold">
            <span className="bg-green-500 text-white px-2 py-1 rounded mr-2">F</span>
            OODI
          </h2>
          <p className="mt-4 text-gray-600 text-sm leading-relaxed text-[15px]">
            Savor the artistry where <br /> every dish is a culinary <br /> masterpiece
          </p>

          <div className="flex gap-4 mt-6">
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-green-100 text-green-500 hover:bg-green-500 hover:text-white transition-all duration-[500ms]">
              <FaFacebookF />
            </a>
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-green-100 text-green-500 hover:bg-green-500 hover:text-white transition-all duration-[500ms]">
              <FaInstagram />
            </a>
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-green-100 text-green-500 hover:bg-green-500 hover:text-white transition-all duration-[500ms]">
              <FaTwitter />
            </a>
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-green-100 text-green-500 hover:bg-green-500 hover:text-white transition-all duration-[500ms]">
              <FaYoutube />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-[20px]">Useful links</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li><a className="text-[15px]" href="#">About us</a></li>
            <li><a className="text-[15px]" href="#">Events</a></li>
            <li><a className="text-[15px]" href="#">Blogs</a></li>
            <li><a className="text-[15px]" href="#">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-[20px]">Main Menu</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li><a className="text-[15px]" href="#">Home</a></li>
            <li><a className="text-[15px]" href="#">Offers</a></li>
            <li><a className="text-[15px]" href="#">Menus</a></li>
            <li><a className="text-[15px]" href="#">Reservation</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-[20px]">Contact Us</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li><a className="text-[15px]" href="mailto:example@email.com">example@email.com</a></li>
            <li><a className="text-[15px]" href="tel:+64958248966">+64 958 248 966</a></li>
            <li><a className="text-[15px]" href="#">Social media</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-200 py-6 text-center text-gray-500 text-sm">
        Copyright © 2023 Dscode | All rights reserved
      </div>
    </footer>
  );
};

export default FooterBottom;
