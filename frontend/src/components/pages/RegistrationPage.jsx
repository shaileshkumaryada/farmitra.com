 import React, { useState, useRef } from 'react';
import { FaUser, FaMapMarkerAlt, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { FaStar } from "react-icons/fa";

const RegistrationPage = () => {
  const [profileImage, setProfileImage] = useState(null);
  const [bannerImage, setBannerImage] = useState(null);
  const profileInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedLanguages, setSelectedLanguages] = useState([]);

  const handleImageChange = (e, type) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const imageUrl = URL.createObjectURL(file);
      if (type === 'profile') setProfileImage(imageUrl);
      else if (type === 'banner') setBannerImage(imageUrl);
    } else {
      alert('Please select a valid image file.');
    }
  };

  const handleFrameClick = (type) => {
    if (type === 'profile') profileInputRef.current.click();
    else if (type === 'banner') bannerInputRef.current.click();
  };

  const toggleLanguage = (lang) => {
    setSelectedLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  return (
    <main className="min-h-screen bg-green-50 py-10 px-4 flex justify-center">
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-md p-6 space-y-6">
        <h1 className="text-2xl font-bold text-green-600 text-center">Enter Expert Details</h1>

        {/* Image Uploaders */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col items-center">
            <div onClick={() => handleFrameClick('profile')} className="h-40 w-40 border-2 border-dashed border-green-300 rounded-full flex items-center justify-center cursor-pointer overflow-hidden">
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="w-full h-full object-cover rounded-full" />
              ) : (
                <span className="text-gray-400 text-sm text-center">Upload Profile</span>
              )}
              <input ref={profileInputRef} type="file" accept="image/*" onChange={(e) => handleImageChange(e, 'profile')} className="hidden" />
            </div>
            <p className="mt-2 text-sm text-gray-700">Upload Your Profile</p>
          </div>

          <div className="flex flex-col items-center">
            <div onClick={() => handleFrameClick('banner')} className="h-40 w-full border-2 border-dashed border-green-300 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden">
              {bannerImage ? (
                <img src={bannerImage} alt="Banner" className="w-full h-full object-cover rounded-lg" />
              ) : (
                <span className="text-gray-400">Upload Banner</span>
              )}
              <input ref={bannerInputRef} type="file" accept="image/*" onChange={(e) => handleImageChange(e, 'banner')} className="hidden" />
            </div>
            <p className="mt-2 text-sm text-gray-700">Upload Your Banner</p>
          </div>
        </div>
        <div className='flex justify-center text-green-500 items-center'>
            <div><FaStar className=' text-xl' /></div>
            <div className=' underline'>If You don't have Profile & banner use Farmitra Template</div>
        </div>

        {/* Input Fields */}
        <div className="space-y-4">
          <div className="flex items-center border border-gray-200 rounded px-3 py-2">
            <FaUser className="text-green-500 mr-2" />
            <input type="text" placeholder="Full Name" className="w-full outline-none" />
          </div>

          <div className="flex items-center border border-gray-200 rounded px-3 py-2">
            <FaWhatsapp className="text-green-500 mr-2" />
            <input type="tel" placeholder="WhatsApp Number" className="w-full outline-none" />
          </div>

          <div className="flex items-center border border-gray-200 rounded px-3 py-2">
            <FaMapMarkerAlt className="text-green-500 mr-2" />
            <input type="text" placeholder="Location" className="w-full outline-none" />
          </div>

          <div className="flex items-center border border-gray-200 rounded px-3 py-2">
            <FaEnvelope className="text-green-500 mr-2" />
            <input type="email" placeholder="Email Address" className="w-full outline-none" />
          </div>

          {/* Gender Radio Buttons */}
          <div className="flex gap-6">
            {['Male', 'Female', 'Other'].map((gender) => (
              <label key={gender} className="flex items-center gap-2">
                <input type="radio" name="gender" value={gender} checked={selectedGender === gender} onChange={() => setSelectedGender(gender)} className="accent-green-500" />
                {gender}
              </label>
            ))}
          </div>

          {/* About Export */}
          <textarea placeholder="About Export" rows={4} className="w-full border border-gray-300 rounded p-2"></textarea>

          {/* Language Selection */}
          <div className="space-y-2">
            <p className="text-sm text-gray-700">Select Languages:</p>
            <div className="flex flex-wrap gap-2">
              {["Hindi", "English", "Gujarati", "Marathi", "Telugu", "Bengali", "Kannada", "Hariyanvi", "Panjabi", "Hyderabadi"].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => toggleLanguage(lang)}
                  className={`px-3 py-1 rounded-full border ${selectedLanguages.includes(lang) ? 'bg-green-500 text-white' : 'bg-white text-gray-700 border-green-300'}`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-4">
            <button className="text-green-500 hover:underline">Skip for now</button>
            <button className="bg-green-500 text-white px-6 py-2 rounded-xl">Next</button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default RegistrationPage;
