import React from "react";
// import video from "../../assets/Video.mp4"; // 👈 adjust if your file path is different
import video from "../../assets/video.mp4"
// const video = "/Video.mp4"

const HeroSection = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay Content */}
      <div className="absolute top-0 left-0 w-full h-full bg-opacity-50 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-white text-3xl md:text-5xl font-bold mb-4 leading-tight">
          Crafted with Love for <br /> our Indian Farmers
        </h1>
        <button className="bg-green-500 text-white font-semibold px-6 py-3 rounded-md hover:bg-green-600 transition duration-300">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
