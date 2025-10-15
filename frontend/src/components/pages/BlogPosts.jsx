import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const BlogPosts = () => {
  const [blogs, setBlogs] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.farmitra.in/api/get-blogs")
      .then((res) => res.json())
      .then((data) => {
        const blogData = data?.data?.data;
        if (Array.isArray(blogData)) {
          setBlogs(blogData);
        } else {
          setBlogs([]);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch blogs:", err);
        setBlogs([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const visiblePosts = showAll ? blogs : blogs.slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-center mb-12">Check out our blog posts</h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : blogs.length === 0 ? (
        <p className="text-center text-gray-500">No blog posts available.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visiblePosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded shadow-md overflow-hidden flex flex-col h-[440px]"
              >
                <img
                  src={`https://api.farmitra.in/storage/${post.banner}`}
                  alt={post.title}
                  className="w-full h-40 object-cover"
                />

                <div className="flex flex-col justify-between flex-grow p-4">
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
                          {new Date(post.created_at).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>

                    <h3 className="font-semibold text-lg line-clamp-2">{post.title}</h3>
                   
                  </div>

                  <div>
                     <Link
                    to={`/BlogdetailPage/${post.id}`}
                    className="text-sm text-green-700 font-medium hover:underline mt-2"
                  >
                    CONTINUE READING →
                  </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {!showAll && blogs.length > 4 && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setShowAll(true)}
                className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
              >
                See More
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BlogPosts;
