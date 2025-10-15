import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function CropGuide() {
  const [data, setData] = useState([]); // Crop categories
  const [selected, setSelected] = useState(null); // Selected category
  const [subCrops, setSubCrops] = useState([]); // Sub-crops
  const [error, setError] = useState(null);

  const location = useLocation();
  const selectedCategoryFromState = location.state?.selectedCategory;

  // Fetch all crop categories on first load
  useEffect(() => {
    fetch("https://api.farmitra.in/api/get-crops")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch crop categories");
        return res.json();
      })
      .then((json) => {
        setData(json.data || []);
        if (selectedCategoryFromState) {
          setSelected(selectedCategoryFromState);
        } else if (json.data.length > 0) {
          setSelected(json.data[0]);
        }
      })
      .catch((err) => {
        console.error(err);
        setError("Could not load crop categories.");
      });
  }, []);

  // Fetch sub-crops when selected category changes
  useEffect(() => {
    if (selected?.id) {
      fetch(`https://api.farmitra.in/api/get-sub-crops/${selected.id}`)
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch sub-crops");
          return res.json();
        })
        .then((json) => {
          setSubCrops(json.data || []);
        })
        .catch((err) => {
          console.error(err);
          setError("Could not load sub-crops.");
        });
    }
  }, [selected]);

  const getImageUrl = (path) =>
    path?.startsWith("http")
      ? path
      : `https://api.farmitra.in/storage/${path}`;

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-[250px_1px_1fr] gap-4">
      {/* Sidebar */}
      <div className="space-y-4 pr-4">
        {data.map((cat) => (
          <div
            key={cat.id}
            onClick={() => setSelected(cat)}
            className={`flex items-center gap-4 p-2 cursor-pointer rounded-lg transition-all duration-150 ${
              selected?.id === cat.id
                ? "bg-green-100 shadow"
                : "hover:bg-gray-100"
            }`}
          >
            <img
              src={getImageUrl(cat.banner)}
              alt={cat.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-green-500"
            />
            <span className="font-medium">{cat.name}</span>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="w-px bg-gray-300" />

      {/* Main Content */}
      <div className="bg-[#e5efea] rounded-md shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-white bg-green-400 px-4 py-2 rounded-t-md">
          {selected?.name || "Select Category"}
        </h2>

        {error && (
          <p className="text-red-600 font-semibold mb-4 px-4">{error}</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
          {subCrops.map((item) => (
            <Link
              key={item.id}
              to={`/CropDetailPage/${item.id}`}
              state={{
                title: item.name,
                banner: getImageUrl(item.banner),
                category: selected, // 🔁 Pass selected category here
              }}
              className="bg-white w-[210px] rounded-lg border border-gray-200 shadow-md hover:shadow-lg overflow-hidden transition mx-auto"
            >
              <img
                src={getImageUrl(item.banner)}
                alt={item.name}
                className="w-full h-[100px] object-contain bg-white border-b border-green-100"
              />
              <div className="p-3">
                <p className="text-sm font-bold text-gray-800 text-center">
                  {item.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
