import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const BlogList = ({ apiData }) => {
  const [showAll, setShowAll] = useState(false);

  // Show either all posts or just the first 4
  const visiblePosts = showAll ? apiData : apiData.slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-1">
      <h2 className="text-3xl font-bold text-center mb-12 text-green-500">
        Check out our blog posts
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {visiblePosts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded overflow-hidden shadow-md relative flex flex-col h-[380px]"
          >
            <img
              src={`https://api.farmitra.in/storage/${post.banner}`}
              alt={post.title}
              className="w-full h-56 object-cover"
            />

            <Link
              to={`/BlogdetailPage/${post.id}`}
              className="flex-1 flex flex-col justify-between"
            >
              <div className="p-4 flex flex-col justify-between flex-1 bg-gradient-to-t from-white to-transparent">
                <div>
                  <div className="flex items-center mb-2 gap-2">
                    <img
                      src={`https://api.farmitra.in/storage/${post.user?.profile_picture}`}
                      alt={post.user?.name || "Author"}
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-800">
                        {post.user?.name || "Unknown"}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(post.created_at).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <h3 className="font-semibold text-lg line-clamp-2">{post.title}</h3>
                </div>

                <span className="text-sm mt-1 text-green-500 font-medium hover:underline">
                  CONTINUE READING →
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {!showAll && apiData.length > 4 && (
        <div className="mt-8 text-center">
          <button
            onClick={() => setShowAll(true)}
            className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
          >
            See More
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogList;
