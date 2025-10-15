import React, { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";

export default function CropDetailPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("guide");
  const [advisoryData, setAdvisoryData] = useState([]);
  const [protectionData, setProtectionData] = useState([]);
  const [error, setError] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  const cat = location.state;
  const token = localStorage.getItem("token");
  const currentCategory = cat?.category;

  const getImageUrl = (path) =>
    path?.startsWith("http")
      ? path
      : `https://api.farmitra.in/storage/${path}`;

  const handleBack = () => {
    if (currentCategory) {
      navigate("/cropguide", { state: { selectedCategory: currentCategory } });
    } else {
      navigate("/cropguide");
    }
  };

  useEffect(() => {
    if (!token) {
      setError("Unauthorized: No token found.");
      return;
    }

    fetch(`https://api.farmitra.in/api/crop-advisory-list/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch advisory data");
        return res.json();
      })
      .then((json) => setAdvisoryData(json.data || []))
      .catch((err) => {
        console.error("❌ Advisory fetch error:", err);
        setError("Could not load crop advisory data.");
      });
  }, [id, token]);

  useEffect(() => {
    if (!token) return;

    fetch(`https://api.farmitra.in/api/crop-protection-list/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch protection data");
        return res.json();
      })
      .then((json) => setProtectionData(json.data || []))
      .catch((err) => {
        console.error("❌ Protection fetch error:", err);
        setError("Could not load crop protection data.");
      });
  }, [id, token]);

  return (
    <div className="w-full min-h-screen bg-gray-50 relative">
      <div
        className="relative h-30 md:h-34 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBtXluofh4MolWw3LTcFoJRqCVqWYbmNH3-Q&s)`,
        }}
      >
        <div className="absolute inset-0 bg-black/40" />

        <button
          onClick={handleBack}
          className="absolute top-10 left-30 z-20 text-white font-bold shadow"
        >
          <MdOutlineKeyboardArrowLeft className="text-5xl" />
        </button>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
          {cat?.banner && (
            <img
              src={getImageUrl(cat.banner)}
              className="w-15 h-15 md:w-17 md:h-17 rounded-full border-4 border-white shadow mb-2 object-cover"
              alt={cat?.title}
            />
          )}
          <h1 className="text-xl md:text-3xl font-bold">
            {cat?.title || "Crop Detail"}
          </h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-2 bg-white rounded-lg shadow p-4">
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setActiveTab("guide")}
            className={`px-4 py-2 rounded-full font-medium border ${
              activeTab === "guide"
                ? "bg-green-600 text-white"
                : "bg-white text-green-600 border-green-600"
            }`}
          >
            Crop Guide
          </button>
          <button
            onClick={() => setActiveTab("protection")}
            className={`px-4 py-2 rounded-full font-medium border ${
              activeTab === "protection"
                ? "bg-green-600 text-white"
                : "bg-white text-green-600 border-green-600"
            }`}
          >
            Crop Protection
          </button>
        </div>

        {error && <p className="text-red-600 mb-4 text-center">{error}</p>}

        {activeTab === "guide" ? (
          <div className="space-y-8">
            {advisoryData.map((stage) => (
              <div key={stage.id} className="bg-[#e5efea] rounded-md p-3">
                <h2 className="text-lg font-semibold text-green-700 mb-4 ml-2">
                  {stage.title}
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-2">
                  {Array.isArray(stage.advisory_details) &&
                    stage.advisory_details.map((sub) => (
                      <Link key={sub.id} to={`/Detail/${sub.id}`}>
                        <div className="bg-white w-[210px] rounded-lg shadow hover:shadow-md overflow-hidden mx-auto">
                          {sub.banner && (
                            <img
                              src={getImageUrl(sub.banner)}
                              alt={sub.title}
                              className="w-full h-[130px] object-cover border-b border-green-100"
                            />
                          )}
                          <div className="p-3 text-center">
                            <h3 className="text-sm font-semibold text-gray-800">
                              {sub.title}
                            </h3>
                            {sub.description && (
                              <p className="text-xs text-gray-600 line-clamp-2">
                                {sub.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <h2 className="text-lg font-semibold text-red-700 mb-4 ml-2">
              Crop Protection
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-2 bg-[#e5efea]">
              {protectionData.map((item) => (
                <Link key={item.id} to={`/detail/${item.id}`}>
                  <div className="bg-white w-[210px] rounded-lg shadow hover:shadow-md overflow-hidden mx-auto">
                    {item.banner && (
                      <img
                        src={getImageUrl(item.banner)}
                        alt={item.title}
                        className="w-full h-[130px] object-cover border-b border-red-100"
                      />
                    )}
                    <div className="p-3 text-center">
                      <p className="text-sm font-semibold text-gray-800">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
