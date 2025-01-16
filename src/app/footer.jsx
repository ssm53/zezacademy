"use client";

import { FaInstagram, FaYoutube, FaFacebook, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 px-6 md:px-16">
      <div className="max-w-6xl mx-auto text-center md:text-left flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        {/* Logo and Copyright */}
        <div className="flex flex-col items-center md:items-start">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img
              src="/images/aaa-logo.jpg"
              alt="ZEZ Solutions Logo"
              className="w-10 h-10 object-contain"
            />
            <span className="text-lg font-bold">CAPPY AUTOMATIONS</span>
          </div>
          {/* Copyright */}
          <p className="text-gray-400 text-sm mt-2">
            © {new Date().getFullYear()} Cappy Automations. All rights reserved.
          </p>
        </div>

        {/* Social Media Links */}
        <div className="flex space-x-6">
          {/* Instagram */}
          <a
            href="https://instagram.com/your-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-400 hover:text-white text-2xl"
          >
            <FaInstagram />
          </a>

          {/* YouTube */}
          <a
            href="https://youtube.com/your-channel"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-400 hover:text-white text-2xl"
          >
            <FaYoutube />
          </a>

          {/* Facebook */}
          <a
            href="https://facebook.com/your-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-400 hover:text-white text-2xl"
          >
            <FaFacebook />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/shaun-shanil-menezes/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-400 hover:text-white text-2xl"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
