import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import Reveal from "../../animation/Reveal";

const ManageBlog = () => {
  const [blogs, setBlogs] = useState([]);
  console.log(blogs)

  useEffect(() => {
    fetch("https://meta-blog-final-dusky.vercel.app/blogs")
      .then((res) => res.json())
      .then((data) => setBlogs(data.blogs))
      .catch((error) => console.error("error fatching blog data", +error));
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm(`are you sure for delete`)) {
      try {
        await axios.delete(`https://meta-blog-final-dusky.vercel.app/blogs/${id}`);
        setBlogs(blogs.filter((blog) => blog._id !== id));
        alert(`Blog deleted succedful`);
      } catch (error) {
        console.error("error deleteing", error);
      }
    }
  };

  return (
  <Reveal>
      <section className="container max-w-7xl mx-auto px-4 py-24">
      <h2 className="text-2xl font-bold mb-6">Manage Your Blogs</h2>
      <div>
        {blogs.length > 0 ? (
          <table className="w-full text-left table-auto min-w-max">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-4 border-b border-slate-600 ">
                  <p className="text-sm font-normal leading-none ">Title</p>
                </th>
                <th className="p-4 border-b border-slate-600 ">
                  <p className="text-sm font-normal leading-none ">Author</p>
                </th>
                <th className="p-4 border-b border-slate-600 ">
                  <p className="text-sm font-normal leading-none">Date</p>
                </th>
                <th className="p-4 border-b border-slate-600 b">
                  <p className="text-sm font-normal leading-none ">Actions</p>
                </th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((blog, index) => (
                <tr key={index} className="">
                  <td className="p-4 border-b border-slate-700">
                    <p className="text-sm  font-semibold">
                      <span>{index + 1}. </span> {blog.title}
                    </p>
                  </td>
                  <td className="p-4 border-b border-slate-700">
                    <p className="text-sm ">{blog.author.name}</p>
                  </td>
                  <td className="p-4 border-b border-slate-700">
                    <p className="text-sm ">
                      {blog?.date ? (
                        <span>{new Date(blog.date).toLocaleDateString()}</span>
                      ) : (
                        <span>
                          {new Date(blog.createdAt).toLocaleDateString()}
                        </span>
                      )}
                    </p>
                  </td>
                  <td className="p-4 text-sm border-b border-slate-700 space-x-2">
                    <Link
                      to={`/blogs/${blog._id}`}
                      className="bg-blue-500 text-white px-2 py-1 hover:bg-blue-600"
                    >
                      View
                    </Link>
                    <Link
                      to={`/blogs/edit/${blog._id}`}
                      className="bg-yellow-500 text-white px-2 py-1 hover:bg-yellow-600"
                    >
                      Edit
                    </Link>
                    <Link className="bg-red-500 text-white px-2 py-1 hover:bg-red-600">
                      <button onClick={() => handleDelete(blog?._id)}>
                        Delete
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div>No data found!</div>
        )}
      </div>
    </section>
  </Reveal>
  );
};

export default ManageBlog;
