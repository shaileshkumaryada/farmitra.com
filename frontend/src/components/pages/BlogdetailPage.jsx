import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { GoShareAndroid } from "react-icons/go";

const sanitizeHtml = (html) => {
  return html; // Replace with DOMPurify.sanitize(html) in production
};

const BlogdetailPage = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const fallbackImage = "https://via.placeholder.com/300?text=Image+Not+Found";

  const getImageUrl = (path) => {
    if (!path) return fallbackImage;
    return path.startsWith("http")
      ? path
      : `https://api.farmitra.in/storage/${path}`;
  };

  useEffect(() => {
    if (!id) {
      setError("Invalid blog ID.");
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 10000);

    fetch(`https://api.farmitra.in/api/view-blogs-by-id/${id}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch blog: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (!json.data) throw new Error("No blog data found.");
        setBlog(json.data);
        setError(null);
      })
      .catch((err) => {
        if (err.name === "AbortError") {
          setError("Request timed out. Please try again.");
        } else {
          setError(err.message || "Could not fetch blog.");
        }
      })
      .finally(() => {
        clearTimeout(timeoutId);
        setLoading(false);
      });

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [id]);

  const handleShare = async () => {
    const title = blog?.title || "Check out this blog!";
    const url = window.location.href;

    const shareData = {
      title,
      text: title,
      url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        console.log("✅ Shared successfully");
      } catch (err) {
        console.error("❌ Share cancelled or failed", err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        alert("🔗 Link copied to clipboard!");
      } catch {
        alert("❌ Could not copy link");
      }
    }
  };

  if (loading) {
    return <p className="text-center p-4 text-gray-600">Loading blog...</p>;
  }

  if (error) {
    return <p className="text-red-500 text-center p-4">{error}</p>;
  }

  const blogTitle = blog?.title || "Check out this blog!";
  const currentUrl = window.location.href;
  const whatsappMessage = encodeURIComponent(`${blogTitle} - ${currentUrl}`);
  const whatsappLink = `https://api.whatsapp.com/send?text=${whatsappMessage}`;

  return (
    <div className="bg-[rgb(229,239,234)] pb-10">
      <div className="mb-10">
        <div className="w-full h-30 sm:h-42">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-Utyc0KImhfHk-7Q3GMEdhh449g1SXXnQ6kCjnejsln7E48GOmSl2YhQUlyBRWpcTBNk&usqp=CAU"
            alt="banner"
            className="w-full h-full object-cover"
            onError={(e) => (e.target.src = fallbackImage)}
          />
        </div>

        <div className="flex justify-center relative">
          <div className="flex flex-col items-center -mt-12">
            <img
              src={getImageUrl(blog.user?.profile_picture)}
              alt="profile"
              className="w-24 h-24 rounded-full border-4 border-white shadow-md"
              onError={(e) => (e.target.src = fallbackImage)}
            />
            <h1 className="mt-2 text-2xl font-semibold text-gray-800 bg-white bg-opacity-75 px-2 rounded">
              {blog.user?.name || "Unknown Author"}
            </h1>
          </div>
        </div>

        <div className="mt-8">
          <div className="max-w-6xl mx-auto p-6 md:p-10 bg-white text-gray-800 shadow-md overflow-hidden m-5 relative">
            <h1 className="text-3xl font-semibold mb-4 text-center md:text-left break-words">
              {blog.title || "Untitled"}
            </h1>

            <div className="gap-6 relative text-gray-700">
              <div className="float-right border-gray-400 flex items-center justify-center ml-4 mb-2">
                <span className="text-gray-500">
                  <img
                    src={getImageUrl(blog.banner)}
                    alt="side"
                    className="w-80 h-70"
                  />
                </span>
              </div>

              <p
                className="text-justify break-words"
                dangerouslySetInnerHTML={{
                  __html: sanitizeHtml(blog.content || ""),
                }}
              ></p>
            </div>

            {/* ✅ Icons */}
            <div className="absolute  left-4 flex gap-6 text-green-500 text-2xl">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on WhatsApp"
              >
                <FaWhatsapp />
              </a>
              <button onClick={handleShare} title="Share blog">
                <GoShareAndroid />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogdetailPage;
