import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import InputField from "../AddBlog/InputField";
import TextAreaField from "../AddBlog/TextAreaField";
import { useNavigate, useParams } from "react-router";
import axios from "axios";
import Reveal from "../../animation/Reveal";


const UpdateBlog = () => {
  const { id } = useParams();
  const Navigate = useNavigate()
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();
  const onSubmit = async(data) => {
    const blogData = {
      title: data.title,
      description: data.description,
      image: data.image,
      author: {
        name: data.authorName,
        image: data.authorImage,
      },
    };
   
    try {
         const response = await axios.put(`https://meta-blog-final-liart.vercel.app/blogs/${id}`,blogData);
         if(response.status === 200){
            alert(`Blog update succedfull`)
            reset()
            Navigate("/")
         }
        
    } catch (error) {
      console.error("Failed to update blog data", error);  
    }
  };

  useEffect(() => {
    const FatchSingleBlog = async () => {
      try {
        const response = await axios.get(`https://meta-blog-final-liart.vercel.app/blogs/${id}`);
        // console.log(response.data.blog);
        const blog = response.data.blog;

        setValue("title", blog.title);
        setValue("description", blog.description);
        setValue("authorName", blog.author?.name);
        setValue("authorImage", blog.author?.image);
        setValue("image", blog.image);

      } catch (error) {
        console.error("fatch to single data", error);
      }
    };
    FatchSingleBlog();
  }, []);
  return (
   <Reveal>
     <div className="container max-w-7xl mx-auto px-4 py-24">
      <h2 className="text-2xl font-bold mb-6">Update Blog</h2>

      {/* form */}
      <div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white max-w-3xl p-6 rounded-lg shadow-md space-y-4"
        >
          <InputField
            label="Blog Title"
            id="title"
            type="text"
            register={register("title", { required: true })}
            placeholder="Blog Title"
          />

          {/* text-are */}
          <TextAreaField
            label="Blog Description"
            id="description"
            type="text"
            register={register("description", { required: true })}
            placeholder="Blog Description"
          />

          <InputField
            label="Author Name"
            id="authorName"
            type="text"
            placeholder="Author Name"
            register={register("authorName", { required: true })}
          />
          <InputField
            label="Author Image URL"
            id="authorImage"
            type="url"
            register={register("authorImage", { required: true })}
            placeholder="Author Image URL"
          />
          <InputField
            label="Blog Image URL"
            id="image"
            type="url"
            register={register("image", { required: true })}
            placeholder="Blog Image URL"
          />

          <div>
            <button
              type="submit"
              className="w-full bg-secondary text-white py-2 px-4 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
   </Reveal>
  );
};

export default UpdateBlog;
