import React from 'react';
import { FaInstagram, FaWhatsapp, FaFacebookSquare } from "react-icons/fa";
import { TiSocialYoutubeCircular } from "react-icons/ti";
import { FaSquareTwitter } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white py-10 px-4 text-gray-700">
      {/* Main Content */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">
        {/* Company Links */}
        <div>
          <h1 className="font-bold text-xl mb-4">Company</h1>
          <ul className="space-y-2">
            <Link><li>Home</li></Link>
            <Link><li>Features</li></Link>
            <Link><li>Download</li></Link>
            <Link><li>About</li></Link>
            <Link><li>Contact</li></Link>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h1 className="font-bold text-xl mb-4">Support</h1>
          <ul className="space-y-2">
            <Link to=""><li>Help Center</li></Link>
            <Link to="/TermsOfUse"><li>Terms of Service</li></Link>
            <Link to="/Privacypolicy"><li>Privacy Policy</li></Link>
            <Link to="/RefundPolicy"><li>Refund Policy</li></Link>
            <Link to="/Disclaimer"><li>Disclaimer</li></Link>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col w-full max-w-sm">
          <h1 className="font-bold text-xl mb-4">Stay up to date</h1>
          <input
            type="email"
            placeholder="Enter your email"
            className="p-3 rounded-md border border-gray-300 mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-md">
            Subscribe
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="my-8 border-t border-gray-300"></div>

      {/* Bottom Section */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Social + Text */}
        <div className="flex items-center gap-4 text-xl text-gray-600">
          <FaInstagram className="hover:text-pink-500 cursor-pointer" />
          <FaWhatsapp className="hover:text-green-500 cursor-pointer" />
          <TiSocialYoutubeCircular className="hover:text-red-600 cursor-pointer" />
          <FaSquareTwitter className="hover:text-blue-500 cursor-pointer" />
          <FaFacebookSquare className="hover:text-blue-700 cursor-pointer" />
          <span className="hidden md:inline mx-2">|</span>
          <span className="text-sm text-gray-500">
            © Farmitra.com Service Private Limited 2025. All rights reserved.
          </span>
        </div>

        {/* Logo */}
        <img
          src="https://farmitra.com/apew_logo_trans.png"
          alt="Company Logo"
          className="h-16 object-contain"
        />
      </div>
    </footer>
  );
};

export default Footer;
