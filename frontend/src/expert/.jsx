import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const data = [
  {
    title: "As a Retailer",
    discripction: "I will use Farmitra to mainly sell items and services.",
  },
  {
    title: "As a Supplier/Manufacturer",
    discripction:
      "I will use Farmitra to supply high-quality materials and products to retailers.",
  },
  {
    title: "As a Service Provider",
    discripction:
      "I will use Farmitra to offer my expert services to a wider audience.",
  },
];

const NatureOfBusiness = () => {
  const [selectedRadio, setSelectedRadio] = useState("");
  const [dropdownSelections, setDropdownSelections] = useState({});
  const navigate = useNavigate(); // React Router hook

  const handleDropdownChange = (cardTitle, value) => {
    setDropdownSelections((prev) => ({
      ...prev,
      [cardTitle]: value,
    }));

    // Navigate based on selected option
    if (value === "Option A") {
      navigate("/option-a");
    } else if (value === "Option B") {
      navigate("/option-b");
    } else if (value === "Option C") {
      navigate("/option-c");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-green-100 px-4 py-6">
      <div className="max-w-6xl mx-auto w-full min-h-screen">
        <h1 className="text-2xl font-bold text-green-500 mb-1 text-center">
          Nature of Business
        </h1>
        <h2 className="text-gray-600 mb-4 text-center">
          Select the nature of your business
        </h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
          {data.map((item) => (
            <div
              key={item.title}
              className="relative h-full text-xl font-semibold bg-white rounded-lg p-4 shadow-sm"
            >
              <label
                className={`cursor-pointer text-sm block transition-all duration-300 h-full ${
                  selectedRadio === item.title
                    ? "border-green-500 bg-green-50 shadow"
                    : "border-green-300"
                }`}
                onClick={() => setSelectedRadio(item.title)}
              >
                <div className="flex items-start gap-2">
                  <input
                    type="radio"
                    name="businessType"
                    value={item.title}
                    checked={selectedRadio === item.title}
                    onChange={() => setSelectedRadio(item.title)}
                    className="w-4 h-4 border border-gray-100 rounded-full accent-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-green-600">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {item.discripction}
                    </p>
                  </div>
                </div>
              </label>

              {/* Dropdown appears when selected */}
              {selectedRadio === item.title && (
                <div className="mt-4">
                  <label className="block mb-1 text-sm text-gray-700">
                    Choose a category:
                  </label>
                  <select
                    value={dropdownSelections[item.title] || ""}
                    onChange={(e) =>
                      handleDropdownChange(item.title, e.target.value)
                    }
                    className="w-full border border-green-300 rounded p-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                  >
                    <option value="">-- Select option --</option>
                    <option value="Option A">Option A</option>
                    <option value="Option B">Option B</option>
                    <option value="Option C">Option C</option>
                  </select>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NatureOfBusiness;
