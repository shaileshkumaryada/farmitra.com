import React, { useRef, useState } from "react";
import { FaCaretDown, FaCheck } from "react-icons/fa";
import { Link } from "react-router-dom";

const Professiondetails = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedExpertise, setSelectedExpertise] = useState("");
  const [otherExpertise, setOtherExpertise] = useState("");

  const [qualificationOpen, setQualificationOpen] = useState(false);
  const [selectedQualification, setSelectedQualification] = useState("");
  const [specialization, setSpecialization] = useState("");

  const [certificateImage, setCertificateImage] = useState(null);
  const certificateInputRef = useRef(null);
  const registrationNumber = "AG123456";

  const [docDropdownOpen, setDocDropdownOpen] = useState(false);
  const [selectedDocType, setSelectedDocType] = useState("");

  const professionOptions = [
    "Soil Specialist",
    "Crop Advisor",
    "Organic Farming Expert",
    "Irrigation Planner",
    "Pest Control Specialist",
  ];

  const qualificationOptions = [
    "Diploma",
    "Bachelor’s Degree",
    "Master’s Degree",
    "Ph.D.",
    "Other",
  ];

  const documentOptions = [
    "Aadhaar Card",
    "PAN Card",
    "Voter ID",
    "Passport",
    "Driving License",
    "Other Document",
  ];

  const handleSelectExpertise = (option) => {
    setSelectedExpertise(option);
    setDropdownOpen(false);
  };

  const handleSelectQualification = (option) => {
    setSelectedQualification(option);
    setQualificationOpen(false);
  };

  const handleCertificateUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setCertificateImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md space-y-10">
      {/* Section A - Profession Details */}
      <div>
        <h1 className="text-xl font-bold text-green-600 mb-2">
          A. Profession Details
        </h1>
        <p className="text-gray-600 mb-4">
          Please select the expertise of the expert:
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative w-full sm:w-1/2">
            <div
              className="flex justify-between items-center px-4 py-3 border border-emerald-400 rounded-2xl cursor-pointer bg-gradient-to-b from-green-100"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <span className="text-gray-700">
                {selectedExpertise || "Area of Expertise"}
              </span>
              <FaCaretDown className="text-green-500" />
            </div>
            {dropdownOpen && (
              <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg">
                {professionOptions.map((option) => (
                  <li
                    key={option}
                    className={`px-4 py-2 hover:bg-green-100 cursor-pointer ${
                      selectedExpertise === option
                        ? "bg-green-200 font-medium"
                        : ""
                    }`}
                    onClick={() => handleSelectExpertise(option)}
                  >
                    {option}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <input
            type="text"
            placeholder="Other Expertise"
            value={otherExpertise}
            onChange={(e) => setOtherExpertise(e.target.value)}
            className="px-4 py-3 border border-emerald-400 rounded-2xl w-full sm:w-1/2 focus:outline-none focus:ring-2 focus:ring-emerald-300 bg-gradient-to-b from-green-100"
          />
        </div>
      </div>

      {/* Section B - Qualification */}
      <div>
        <h1 className="text-xl font-bold text-green-600 mb-2">
          Highest Qualification & Certificate
        </h1>
        <p className="text-gray-600 mb-4">
          Please select your highest qualification and upload your certificate.
        </p>

        <div className="flex flex-col sm:flex-row justify-between gap-6">
          <div className="flex flex-col gap-4 w-full sm:w-1/2">
            <div className="relative w-full">
              <div
                className="flex justify-between items-center px-4 py-3 border border-emerald-400 rounded-2xl cursor-pointer bg-gradient-to-b from-green-100"
                onClick={() => setQualificationOpen(!qualificationOpen)}
              >
                <span className="text-gray-700">
                  {selectedQualification || "Select Qualification"}
                </span>
                <FaCaretDown className="text-green-500" />
              </div>
              {qualificationOpen && (
                <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg">
                  {qualificationOptions.map((option) => (
                    <li
                      key={option}
                      className={`px-4 py-2 hover:bg-green-100 cursor-pointer ${
                        selectedQualification === option
                          ? "bg-green-200 font-medium"
                          : ""
                      }`}
                      onClick={() => handleSelectQualification(option)}
                    >
                      {option}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <input
              type="text"
              placeholder="Specialization"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              className="px-4 py-3 border border-emerald-400 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-emerald-300 bg-gradient-to-b from-green-100"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-1/2 justify-end">
            <div className="flex flex-col items-center w-60">
              <div
                onClick={() => certificateInputRef.current.click()}
                className="h-40 w-full border-2 border-dashed border-green-400 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden transition hover:shadow-md bg-gradient-to-b from-green-100"
              >
                {certificateImage ? (
                  <img
                    src={certificateImage}
                    alt="Certificate"
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <span className="text-gray-400 text-sm text-center">
                    Upload Certificate
                  </span>
                )}
                <input
                  type="file"
                  ref={certificateInputRef}
                  accept="image/*"
                  onChange={handleCertificateUpload}
                  className="hidden"
                />
              </div>
              {/* <p className="mt-2 text-sm text-gray-600 text-center">
                <strong>Registration No:</strong> {registrationNumber}
              </p> */}
            </div>

            <div className="w-full h-40 border border-green-400 rounded-xl p-5 bg-gray-50 flex flex-col justify-between bg-gradient-to-b from-green-40">
              <h2 className="font-semibold text-md text-green-500">
                Certificate Must Show:
              </h2>
              <div className="flex justify-between">
                <div className="text-sm text-gray-700 space-y-1">
                  <div className="flex items-center gap-2">
                    <FaCheck className="text-green-600" />
                    Registration number
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCheck className="text-green-600" />
                    Certificate number
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCheck className="text-green-600" />
                    Expertise Area
                  </div>
                </div>
                <div className="mt-2">
                  <img
                    src={certificateImage || "/sample-certificate.jpg"}
                    alt="Sample Certificate"
                    className="h-20 w-32 rounded-lg object-cover border border-green-400"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center w-full">
        <hr className="flex-grow border-t border-green-300" />
        <span className="px-4 text-gray-600 font-semibold">&</span>
        <hr className="flex-grow border-t border-green-300" />
      </div>

      {/* Section C - Expert KYC */}

      <div>
        <h1 className="text-xl font-bold text-green-600 mb-1">C. Expert KYC</h1>
        <p className="text-sm text-gray-600 ">
          Please upload at least one identity document
        </p>

        <div className="flex flex-col sm:flex-row justify-between gap-6">
          <div className="flex flex-col gap-4 w-full sm:w-1/2">
            <div className="relative w-full">
              <div
                className="flex justify-between items-center px-4 py-3 border border-emerald-400 rounded-2xl cursor-pointer bg-gradient-to-b from-green-100"
                onClick={() => setQualificationOpen(!qualificationOpen)}
              >
                <span className="text-gray-700">
                  {selectedQualification || "Select Qualification"}
                </span>
                <FaCaretDown className="text-green-500" />
              </div>
              {qualificationOpen && (
                <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg">
                  {qualificationOptions.map((option) => (
                    <li
                      key={option}
                      className={`px-4 py-2 hover:bg-green-100 cursor-pointer ${
                        selectedQualification === option
                          ? "bg-green-200 font-medium"
                          : ""
                      }`}
                      onClick={() => handleSelectQualification(option)}
                    >
                      {option}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <input
              type="text"
              placeholder="Enter Full Name"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              className="px-4 py-3 border border-emerald-400 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-emerald-300 bg-gradient-to-b from-green-100"
            />
            <input
              type="text"
              placeholder="inter Document Id/NO."
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              className="px-4 py-3 border border-emerald-400 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-emerald-300 bg-gradient-to-b from-green-100"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-1/2 justify-end">
            <div className="flex flex-col items-center w-60">
              <div
                onClick={() => certificateInputRef.current.click()}
                className="h-45 w-full border-2 border-dashed border-green-400 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden transition hover:shadow-md bg-gradient-to-b from-green-100"
              >
                {certificateImage ? (
                  <img
                    src={certificateImage}
                    alt="Certificate"
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <span className="text-gray-400 text-sm text-center">
                    Upload Certificate
                  </span>
                )}
                <input
                  type="file"
                  ref={certificateInputRef}
                  accept="image/*"
                  onChange={handleCertificateUpload}
                  className="hidden"
                />
              </div>
              {/* <p className="mt-2 text-sm text-gray-600 text-center">
                <strong>Registration No:</strong> {registrationNumber}
              </p> */}
            </div>

            <div className="w-full h-45 border rounded-2xl border-green-400 p-8 bg-gray-50 flex flex-col justify-between bg-gradient-to-b from-green-40">
              <h2 className="font-semibold text-md text-green-500">
                Certificate Must Show:
              </h2>
              <div className="flex justify-between">
                <div className="text-sm text-gray-700 space-y-1">
                  <div className="flex items-center gap-2">
                    <FaCheck className="text-green-600" />
                    Registration number
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCheck className="text-green-600" />
                    Certificate number
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCheck className="text-green-600" />
                    Expertise Area
                  </div>
                </div>
                <div className="mt-2">
                  <img
                    src={certificateImage || "/sample-certificate.jpg"}
                    alt="Sample Certificate"
                    className="h-20 w-32 rounded-lg object-cover border border-green-400"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center p-5">
        <Link to="/Businesskyc">
          <h1 className="hover:scale-75 inline-block bg-green-500 text-white text-lg font-semibold px-8 py-3 rounded-full shadow-md hover:bg-green-600 transition">
            Save and Next
          </h1>
        </Link>
      </div>
    </div>
  );
};

export default Professiondetails;
