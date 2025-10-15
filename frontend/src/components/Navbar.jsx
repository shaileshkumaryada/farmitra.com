import React from 'react';
import { Link } from 'react-router-dom';
import { FaGooglePlay } from 'react-icons/fa6';

const Navbar = () => {
  return (
    <nav className="  relative w-full bg-white text-black shadow-md">
      {/* 🔁 Navbar Container */}
      <div className="flex justify-between items-center p-4 max-w-7xl mx-auto">
        
        {/* 🔰 Logo */}
       <Link to="/"> <div>
          <img
            src="https://farmitra.com/apew_logo_trans.png"
            alt="logo"
            className="h-12"
          />
        </div></Link>

        {/* 📑 Navigation Links */}
        <ul className="flex flex-wrap gap-8  font-bold items-center">
          <li>
            <Link
              to="/Farmitra store"
              className="bg-green-500 rounded-3xl px-5 py-2 text-white"
            >
              Farmitra store
            </Link>
          </li>
          <li><Link to="/">Farmitra App</Link></li>
          <li><Link to="/Features">Features</Link></li>
          <li><Link to="/CropGuide">Cropguide</Link></li>
          <li><Link to="/BlogPosts">Blog</Link></li>
          <li><Link to="/About">About Us</Link></li>
          <li><Link to="/Contact">Contact Us</Link></li>
          <li><Link to="/JoinUs">Join Us</Link></li>
        </ul>

        {/* 📱 Google Play Button */}
        <div>
          <Link to="/store">
            <div className="bg-green-500 rounded-3xl px-6 py-2 text-white flex items-center gap-2 hover:bg-green-600 transition">
              <FaGooglePlay size={20} />
              <div className="leading-tight text-xs text-left">
                <p className="text-[10px]">GET IT ON</p>
                <p className="text-sm font-semibold -mt-1">Google Play</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 




