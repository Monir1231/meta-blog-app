import React, { useContext, useEffect, useState } from "react";
import { data } from "react-router";
import BlogsCard from "./BlogsCard";
import { BlogContext } from "../../context/BlogContext";
import Loading from "../../components/Loading";

const BlogList = () => {
  // todo context search
 const {searchTerm} = useContext(BlogContext)

  const [blogs, setBlogs] = useState([]);
  const [isLoding,setIsloding] = useState(true)
  const [showBlogs, setShowBlogs] = useState(6);
  console.log(blogs)

  useEffect(() => {
    fetch("https://meta-blog-final-dusky.vercel.app/blogs")
      .then((res) => res.json())
      .then((data) =>{
         setBlogs(data.blogs)
         setIsloding(false)
      })
      .catch((error) => console.error("error fatching blog data", +error));
  }, []);

  if(isLoding) return <Loading/>
  // filter blog
  const FilterBlogs =
    blogs.filter((blog) =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()),
    ) ||
    blogs.filter((blog) =>
      blog.description.toLowerCase().includes(searchTerm.toLowerCase()),
    ) ||
    blogs.filter((blog) =>
      blog.author?.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );

  const handleMoreBlogs = () => {
    setShowBlogs((prev) => prev + 3);
  };

  return (
    <div className=" container mx-auto">
      <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {FilterBlogs.slice(0,showBlogs).map((blog, index) => (
          <BlogsCard key={index} blog={blog} />
        ))}
      </div>
      {
        showBlogs < FilterBlogs.length && (
            <div className=" mt-6 text-center">
                <button onClick={handleMoreBlogs} className=" bg-secondary text-white hover:bg-secondary/80 py-2 px-6 rounded-md transition-all duration-300 cursor-pointer hover:text-white/70">View Moro</button>
            </div>
        )
      }
    </div>
  );
};

export default BlogList;
