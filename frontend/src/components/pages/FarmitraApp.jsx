// src/components/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

const FarmitraApp = () => {
  return (
    <div
      className="h-screen bg-cover bg-center flex flex-col justify-between"
      style={{
        backgroundImage: `url('/path-to-your-background-image.jpg')`, // Update with your image path
      }}
    >
      {/* Navbar */}
      <header className="flex items-center justify-between px-10 py-6 text-white">
        <div className="text-2xl font-bold flex items-center gap-2">
          <img src="/logo.svg" alt="FarMart Logo" className="h-8" />
          <span>FarMart</span>
        </div>

        <nav className="space-x-6 text-sm font-medium">
          <Link to="/FarmitraApp" className="hover:underline">FarmitraApp</Link>
          <Link to="/ingredients" className="hover:underline">Features</Link>
          <Link to="/life" className="hover:underline">Cropgyde</Link>
          <Link to="/impact" className="hover:underline">Blog</Link>
          <Link to="/about" className="hover:underline">AboutUs</Link>
          <Link to="/contact" className="hover:underline">blogs</Link>
          <Link to="/blogs" className="hover:underline">ContactUs</Link>
          <Link to="/blogs" className="hover:underline">JoinUs</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <div className="text-center text-white mb-40">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
          Explore freshly sourced and <br /> milled food ingredients..
        </h1>
        <div>
          <select className="bg-yellow-300 text-black px-6 py-3 text-lg font-semibold rounded-md shadow hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-500">
            <option>Select your country</option>
            <option>India</option>
            <option>USA</option>
            <option>Others</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FarmitraApp;
