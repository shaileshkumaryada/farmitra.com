import React, { useEffect, useState } from "react";
import { BsShopWindow } from "react-icons/bs";
import { PiPottedPlant } from "react-icons/pi";
import { TbBinaryTree2 } from "react-icons/tb";
import { FiPlus } from "react-icons/fi";
import { ImCross } from "react-icons/im";
import { FaCircleArrowLeft, FaCircleArrowRight } from "react-icons/fa6";
import { useNavigate, useLocation } from "react-router-dom";

// Icon options for custom categories
const iconOptions = [
  { label: "Shop", value: <BsShopWindow size={28} /> },
  { label: "Plant", value: <PiPottedPlant size={28} /> },
  { label: "Tree", value: <TbBinaryTree2 size={28} /> },
];

const RentalServicesCategory = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const moduleId = location.state?.moduleId || 1; // fallback id for now

  const [categories, setCategories] = useState([]);
  const [customInputVisible, setCustomInputVisible] = useState(false);
  const [customCategory, setCustomCategory] = useState("");
  const [selectedIconIndex, setSelectedIconIndex] = useState(0);
  const [selectedIndexes, setSelectedIndexes] = useState([]);
  const [activePopupIndex, setActivePopupIndex] = useState(null);

  useEffect(() => {
    fetch(`https://api.farmitra.in/api/module-subcategory/${moduleId}`)
      .then((response) => response.json())
      .then((json) => {
        setCategories(json.data || []);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, [moduleId]);

  const handleCardClick = (index) => {
    setSelectedIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleCustomSubmit = () => {
    if (customCategory.trim() !== "") {
      const newCategory = {
        icon: iconOptions[selectedIconIndex].value,
        title: customCategory,
        discripction: "Custom category description here.",
      };
      setCategories((prev) => [...prev, newCategory]);
      setCustomCategory("");
      setCustomInputVisible(false);
      setSelectedIconIndex(0);
    }
  };

  const handleProceed = () => {
    const selectedCategories = selectedIndexes.map((index) => categories[index]);
    console.log("Selected categories:", selectedCategories);
    navigate("/Exportregistration");
  };

  return (
    <div className="w-full bg-gradient-to-b from-green-100 to-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-green-700 mb-2 text-center">
          Select Rental Services Category
        </h1>
        <p className="text-gray-600 mb-6 text-center">
          A category that describes your business well.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 relative z-0">
          {categories.map((item, index) => {
            const isSelected = selectedIndexes.includes(index);
            const isPopupActive = activePopupIndex === index;

            return (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => setActivePopupIndex(index)}
                onMouseLeave={() => setActivePopupIndex(null)}
              >
                <div
                  className={`bg-white p-4 rounded-xl shadow-sm transition-transform transform hover:scale-110 cursor-pointer border-2 ${
                    isSelected ? "border-green-500" : "border-transparent"
                  }`}
                  onClick={() => handleCardClick(index)}
                >
                  <div className="text-green-600 mb-3">{item.icon || iconOptions[0].value}</div>
                  <h2 className="text-lg font-semibold text-gray-800">{item.title || item.name}</h2>
                </div>

                {/* Hover Popup */}
                {isPopupActive && (
                  <div className="absolute top-full left-0 w-full mt-2 bg-green-50 border border-gray-200 rounded-xl shadow z-10 p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex gap-2 items-center text-green-700 font-semibold">
                        {item.icon || iconOptions[0].value}
                        <span>{item.title || item.name}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{item.discripction}</p>
                    <div className="flex justify-between text-green-600 text-xl">
                      <FaCircleArrowLeft />
                      <FaCircleArrowRight />
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Add Custom Category Card */}
          <div
            className="flex flex-col justify-center items-center border-2 border-dashed border-green-400 p-4 rounded-xl hover:bg-green-100 cursor-pointer transition-all"
            onClick={() => setCustomInputVisible(true)}
          >
            <FiPlus className="text-green-600 text-3xl mb-2" />
            <span className="text-sm font-medium text-green-600">
              Add Custom Category
            </span>
          </div>
        </div>

        {/* Custom Input Form */}
        {customInputVisible && (
          <div className="mt-6 bg-green-50 p-4 border border-green-300 rounded shadow max-w-xl mx-auto">
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-green-700 mb-2">
                Add Your Custom Category
              </h3>
              <ImCross
                className="text-red-500 cursor-pointer"
                onClick={() => setCustomInputVisible(false)}
              />
            </div>

            <input
              type="text"
              placeholder="Enter category name"
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            />

            <div className="flex gap-4 mb-4">
              {iconOptions.map((opt, idx) => (
                <div
                  key={idx}
                  className={`p-2 border rounded cursor-pointer ${
                    idx === selectedIconIndex
                      ? "border-green-500 bg-green-100"
                      : "border-gray-300"
                  }`}
                  onClick={() => setSelectedIconIndex(idx)}
                >
                  {opt.value}
                </div>
              ))}
            </div>

            <button
              onClick={handleCustomSubmit}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition"
            >
              Add Category
            </button>
          </div>
        )}

        {/* Proceed Button */}
        {selectedIndexes.length > 0 && (
          <div className="mt-8 text-center">
            <button
              onClick={handleProceed}
              className="hover:scale-75 inline-block bg-green-500 text-white text-lg font-semibold px-8 py-3 rounded-full shadow-md hover:bg-green-600 transition"
            >
              Proceed ({selectedIndexes.length})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RentalServicesCategory;
