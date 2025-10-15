import React, { useState, useRef } from 'react';
import {
  FaUser,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaEnvelope,
  FaStar,
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Exportregistration = () => {
  const [profileImage, setProfileImage] = useState(null);
  const [bannerImage, setBannerImage] = useState(null);
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const profileInputRef = useRef(null);
  const bannerInputRef = useRef(null);

  const handleImageChange = (e, type) => {
    const file = e.target.files[0];
    if (file?.type.startsWith('image/')) {
      const imageUrl = URL.createObjectURL(file);
      if (type === 'profile') setProfileImage(imageUrl);
      if (type === 'banner') setBannerImage(imageUrl);
    } else {
      alert('Please select a valid image file.');
    }
  };

  const toggleLanguage = (lang) => {
    setSelectedLanguages((prev) =>
      prev.includes(lang)
        ? prev.filter((l) => l !== lang)
        : [...prev, lang]
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-100 to-white py-10 px-4 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-5xl bg-white rounded-2xl shadow-xl p-8 space-y-6"
      >
        {/* Header */}
        <h1 className="text-3xl font-extrabold text-green-600 text-center">
          Enter Expert Details
        </h1>

        {/* Upload Section */}
        <div className="grid sm:grid-cols-2 gap-6">
          {/* Profile Upload */}
          <div className="flex flex-col items-center">
            <div
              onClick={() => profileInputRef.current.click()}
              className="h-40 w-40 border-2 border-dashed border-green-400 rounded-full flex items-center justify-center cursor-pointer overflow-hidden transition hover:shadow-md"
            >
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <span className="text-gray-400 text-sm text-center">
                  Upload Profile
                </span>
              )}
              <input
                type="file"
                ref={profileInputRef}
                accept="image/*"
                onChange={(e) => handleImageChange(e, 'profile')}
                className="hidden"
              />
            </div>
            <p className="mt-2 text-sm text-gray-600">Upload Your Profile</p>
          </div>

          {/* Banner Upload */}
          <div className="flex flex-col items-center">
            <div
              onClick={() => bannerInputRef.current.click()}
              className="h-40 w-full sm:w-64 border-2 border-dashed border-green-400 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden transition hover:shadow-md"
            >
              {bannerImage ? (
                <img
                  src={bannerImage}
                  alt="Banner"
                  className="w-full h-full object-cover rounded-xl"
                />
              ) : (
                <span className="text-gray-400 text-sm text-center">
                  Upload Banner
                </span>
              )}
              <input
                type="file"
                ref={bannerInputRef}
                accept="image/*"
                onChange={(e) => handleImageChange(e, 'banner')}
                className="hidden"
              />
            </div>
            <p className="mt-2 text-sm text-gray-600">Upload Your Banner</p>
          </div>
        </div>

        {/* Template Link */}
        <div className="flex justify-center items-center gap-2 text-green-600 mt-2">
          <FaStar />
          <span className="underline cursor-pointer hover:text-green-700 transition text-sm">
            Use Farmitra template if you don’t have images
          </span>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {[
            { icon: <FaUser />, placeholder: "Full Name", type: "text" },
            { icon: <FaWhatsapp />, placeholder: "WhatsApp Number", type: "tel" },
            { icon: <FaMapMarkerAlt />, placeholder: "Location", type: "text" },
            { icon: <FaEnvelope />, placeholder: "Email Address", type: "email" },
          ].map((field, index) => (
            <div
              key={index}
              className="flex items-center border border-gray-300 rounded-lg px-4 py-2 focus-within:ring-2 focus-within:ring-green-400"
            >
              <span className="text-green-500 mr-3">{field.icon}</span>
              <input
                type={field.type}
                placeholder={field.placeholder}
                className="w-full outline-none text-sm text-gray-700"
              />
            </div>
          ))}

          {/* Gender Selector */}
          <div className="flex flex-wrap gap-4 pt-2">
            {["Male", "Female", "Other"].map((gender) => (
              <label key={gender} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value={gender}
                  checked={selectedGender === gender}
                  onChange={() => setSelectedGender(gender)}
                  className="accent-green-500"
                />
                <span className="text-gray-700 text-sm">{gender}</span>
              </label>
            ))}
          </div>

          {/* About Expert */}
          <textarea
            placeholder="About Expert"
            rows={4}
            className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-400 outline-none"
          ></textarea>

          {/* Language Selector */}
          <div>
            <p className="text-sm text-gray-600 mb-2">Select Languages:</p>
            <div className="flex flex-wrap gap-2">
              {[
                "Hindi", "English", "Gujarati", "Marathi", "Telugu",
                "Bengali", "Kannada", "Hariyanvi", "Panjabi", "Hyderabadi",
              ].map((lang) => (
                <button
                  key={lang}
                  onClick={() => toggleLanguage(lang)}
                  type="button"
                  className={`px-3 py-1 rounded-full border text-sm transition ${
                    selectedLanguages.includes(lang)
                      ? "bg-green-500 text-white border-green-600"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-green-100"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-6">
            <button className="text-green-600 font-medium hover:underline transition text-sm">
              Skip for now
            </button>
            <Link to="/Professiondetails" className="bg-green-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-green-700 transition">
              Next
            </Link >
          </div>
        </div>
      </motion.div>
    </main>
  );
};

export default Exportregistration;
