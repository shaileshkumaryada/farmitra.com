import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { GoShareAndroid } from "react-icons/go";

export default function Detail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [advisory, setAdvisory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`https://api.farmitra.in/api/crop-protection-details/${id}`).then(
        (res) => res.json()
      ),
      fetch(
        `https://api.farmitra.in/api/crop-advisory-details-list/${id}`
      ).then((res) => res.json()),
    ])
      .then(([protectionRes, advisoryRes]) => {
        if (protectionRes.data) {
          if (
            Array.isArray(protectionRes.data) &&
            protectionRes.data.length > 0
          ) {
            setData(protectionRes.data[0]);
          } else if (typeof protectionRes.data === "object") {
            setData(protectionRes.data);
          }
        }

        if (advisoryRes.data) {
          if (Array.isArray(advisoryRes.data) && advisoryRes.data.length > 0) {
            setAdvisory(advisoryRes.data[0]);
          } else if (typeof advisoryRes.data === "object") {
            setAdvisory(advisoryRes.data);
          }
        }
      })
      .catch((err) => {
        console.error("❌ Fetch error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const content = advisory || data;

  if (loading) {
    return (
      <div className="text-center mt-20 text-lg font-medium">Loading...</div>
    );
  }

  if (!content) {
    return (
      <div className="text-center mt-20 text-red-600 text-lg font-semibold">
        No data found!
      </div>
    );
  }

  // ✅ WhatsApp message + link
  const blogTitle = content.title || "Check out this blog!";
  const currentUrl = window.location.href;
  const whatsappMessage = encodeURIComponent(
    `Check this out: ${blogTitle} - ${currentUrl}`
  );
 const whatsappLink = `https://api.whatsapp.com/send?text=${whatsappMessage}`;


  // ✅ Share handler (native or fallback to clipboard)
  const handleShare = async () => {
    const shareData = {
      title: blogTitle,
      text: blogTitle,
      url: currentUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        console.log("✅ Shared successfully");
      } catch (error) {
        console.error("❌ Sharing failed:", error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(currentUrl);
        alert("🔗 Link copied to clipboard!");
      } catch (error) {
        alert("❌ Could not copy link");
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10 bg-white text-gray-800 shadow-md overflow-hidden">
      <h1 className="text-3xl  mb-4 text-center md:text-left break-words font-semibold ">
        {content.title || "Untitled Crop"}
      </h1>

      {content.content ? (
        <div className="text-gray-700 relative overflow-hidden">
          <div className="float-right border-2 border-gray-400 flex items-center justify-center ml-4 mb-2 bg-white max-w-xs">
            {content.banner ? (
              <span className="text-gray-500">
                <img
                  src={`https://api.farmitra.in/storage/${content.banner}`}
                  alt={content.title || "Crop Banner"}
                  className="w-full h-auto object-contain"
                />
              </span>
            ) : (
              <div className="w-full bg-gray-200 flex items-center justify-center h-64">
                <span className="text-gray-500 italic">No Image Available</span>
              </div>
            )}
          </div>

          <p
            className="text-justify break-words"
            dangerouslySetInnerHTML={{ __html: content.content }}
          ></p>
        </div>
      ) : (
        <p className="text-gray-500 italic">No content available.</p>
      )}

      {/* ✅ WhatsApp + Share Icons */}
      <div className="flex mt-6 gap-6 text-green-500 text-2xl items-center">
        {/* WhatsApp */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          title="Share on WhatsApp"
        >
          <FaWhatsapp />
        </a>

        {/* Share (Web Share API / clipboard) */}
        <button onClick={handleShare} title="Share this page">
          <GoShareAndroid />
        </button>
      </div>
    </div>
  );
}
