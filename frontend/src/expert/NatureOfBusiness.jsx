import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const NatureOfBusiness = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRadio, setSelectedRadio] = useState("");
  const [dropdownSelections, setDropdownSelections] = useState({});
  const [dropdownData, setDropdownData] = useState([]);
  const [dropdownLoading, setDropdownLoading] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const navigate = useNavigate();

  // 📦 Main business modules load
  useEffect(() => {
    fetch("https://api.farmitra.in/api/business-modules")
      .then((response) => response.json())
      .then((json) => {
        setData(json.data || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching business modules:", error);
        setLoading(false);
      });
  }, []);

  // 📦 Fetch dropdown data by business module ID
  const fetchDropdownOptions = async (businessId) => {
    setDropdownLoading(true);
    try {
      const response = await fetch(`https://api.farmitra.in/api/module-category/${businessId}`);
      const result = await response.json();
      setDropdownData(result.data || []);
    } catch (err) {
      console.error("Error fetching dropdown options:", err);
      setDropdownData([]);
    } finally {
      setDropdownLoading(false);
    }
  };

  const handleRadioChange = (item) => {
    setSelectedRadio(item.name);
    fetchDropdownOptions(item.id); // 🔁 Fetch categories based on module ID
  };

  const handleDropdownChange = (title, value) => {
    setDropdownSelections((prev) => ({
      ...prev,
      [title]: value,
    }));

    // ✅ Always redirect to /rentalservicescategory for now
    if (value) {
      navigate("/rentalservicescategory");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-green-100 px-4 py-6">
      <div className="max-w-6xl mx-auto w-full">
        <h1 className="text-2xl font-bold text-green-500 mb-1 text-center">
          Nature of Business
        </h1>
        <h2 className="text-gray-600 mb-4 text-center">
          Select the nature of your business
        </h2>

        {/* Loader */}
        {loading ? (
          <div className="flex flex-col justify-center items-center py-12">
            <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-green-600 font-medium">Loading business types...</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr relative">
            {data.map((item, index) => {
              const isSelected = selectedRadio === item.name;
              const isHovered = hoveredIndex === index;

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Main card */}
                  <label
                    className={`block cursor-pointer bg-white rounded-lg p-4 shadow-sm border-2 transition-all duration-300 ${
                      isSelected
                        ? "border-green-500 bg-green-50"
                        : "border-green-300"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <input
                        type="radio"
                        name="businessType"
                        value={item.name}
                        checked={isSelected}
                        onChange={() => handleRadioChange(item)}
                        className="w-4 h-4 accent-green-500 focus:ring-green-200"
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-green-600">
                          {item.name}
                        </h3>
                      </div>
                    </div>
                  </label>

                  {/* Hover Tooltip */}
                  {isHovered && (
                    <div className="absolute top-full left-0 w-full mt-2 bg-green-50 border border-green-300 rounded-xl shadow z-10 p-4">
                      <h3 className="text-sm font-semibold text-green-600 mb-1">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {item.desc || "No description available"}
                      </p>
                    </div>
                  )}

                  {/* Dropdown if selected */}
                  {isSelected && (
                    <div className="mt-2 bg-white border border-green-200 rounded-lg shadow p-4">
                      <label className="block mb-1 text-sm text-gray-700">
                        Choose a category:
                      </label>

                      {dropdownLoading ? (
                        <p className="text-sm text-gray-500 animate-pulse">Loading options...</p>
                      ) : (
                        <select
                          value={dropdownSelections[item.name] || ""}
                          onChange={(e) =>
                            handleDropdownChange(item.name, e.target.value)
                          }
                          className="w-full border border-green-300 rounded p-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                        >
                          <option value="">-- Select option --</option>
                          {dropdownData.map((option) => (
                            <option key={option.id} value={option.slug || option.id}>
                              {option.name}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default NatureOfBusiness;
