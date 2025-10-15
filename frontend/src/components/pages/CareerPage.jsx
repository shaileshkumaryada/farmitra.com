import React, { useState } from "react";

const tabs = ["Internship", "Training", "Job Opening"];

const CareerPage = () => {
  const [activeTab, setActiveTab] = useState("Internship");

  const renderContent = () => {
    switch (activeTab) {
      case "Internship":
        return (
          <div className="mt-6 text-gray-700">
            <h2 className="text-xl font-semibold mb-2 text-green-600">Current Internship Opportunities</h2>
            <p className="mb-4">Join our internship program to gain real-world experience. Learn by doing and contribute to meaningful projects.</p>
            <ul className="list-disc list-inside">
              <li>Frontend Intern (React, Tailwind CSS)</li>
              <li>Backend Intern (Node.js, MongoDB)</li>
              <li>Marketing Intern (SEO, Content Writing)</li>
            </ul>
          </div>
        );
      case "Training":
        return (
          <div className="mt-6 text-gray-700">
            <h2 className="text-xl font-semibold mb-2 text-green-600">Training Programs</h2>
            <p className="mb-4">Our professional training programs are designed to boost your skills and prepare you for industry challenges.</p>
            <ul className="list-disc list-inside">
              <li>Full Stack Development Bootcamp</li>
              <li>UI/UX Design Fundamentals</li>
              <li>Data Science & Machine Learning Essentials</li>
            </ul>
          </div>
        );
      case "Job Opening":
        return (
          <div className="mt-6 text-gray-700">
            <h2 className="text-xl font-semibold mb-2 text-green-600">Current Job Openings</h2>
            <p className="mb-4">We are hiring! Find the opportunity that’s right for you and become a part of our growing team.</p>
            <ul className="list-disc list-inside">
              <li>Software Engineer – 2+ years experience</li>
              <li>Product Manager – Agile, Scrum</li>
              <li>Digital Marketing Specialist</li>
            </ul>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 mt-10 bg-white shadow-lg rounded-lg border">
      <h1 className="text-3xl font-bold text-center text-green-600 mb-6">Career Opportunities</h1>

      {/* Tabs */}
      <div className="flex justify-center space-x-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition ${
              activeTab === tab
                ? "bg-green-500 text-white shadow"
                : "bg-gray-100 text-gray-800 hover:bg-green-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="mt-8">{renderContent()}</div>
    </div>
  );
};

export default CareerPage;
