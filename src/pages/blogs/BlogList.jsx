
import React, { useContext, useEffect, useState } from "react";
import BlogsCard from "./BlogsCard";
import { BlogContext } from "../../context/BlogContext";

const API_URL = "https://meta-blog-final-liart.vercel.app";

const BlogList = () => {
  const { searchTerm } = useContext(BlogContext);

  const [blogs, setBlogs] = useState([]);
  const [showBlogs, setShowBlogs] = useState(6);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);

        const response = await fetch(`${API_URL}/blogs`);

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        setBlogs(data.blogs || []);
      } catch (error) {
        console.error("Error fetching blogs:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Search filter
  const filteredBlogs = blogs.filter((blog) => {
    const search = (searchTerm || "").toLowerCase();

    return (
      blog.title?.toLowerCase().includes(search) ||
      blog.description?.toLowerCase().includes(search) ||
      blog.author?.name?.toLowerCase().includes(search)
    );
  });

  const handleMoreBlogs = () => {
    setShowBlogs((prev) => prev + 3);
  };

  if (loading) return <p>Loading blogs...</p>;

  if (error) return <p>Error: {error}</p>;

  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filteredBlogs.slice(0, showBlogs).map((blog) => (
          <BlogsCard key={blog._id} blog={blog} />
        ))}
      </div>

      {showBlogs < filteredBlogs.length && (
        <div className="mt-6 text-center">
          <button
            onClick={handleMoreBlogs}
            className="bg-secondary text-white py-2 px-6 rounded-md"
          >
            View More
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogList;
