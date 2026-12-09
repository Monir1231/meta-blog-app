import { useEffect } from "react";
import InputField from "./InputField";
import TextAreaField from "./TextAreaField";
import { useForm } from "react-hook-form";
import axios from 'axios'
import { useNavigate } from "react-router";
import Reveal from "../../animation/Reveal";

const AddBlog = () => {
  const Navigate = useNavigate()
  const { register,handleSubmit,formState: { errors },reset} = useForm(
    
  );
    const onSubmit = async(data) => {
      const BlogData = {
      title : data.title,
      description: data.description,
      image : data.image,
      author:{
        name: data.authorName,
        image: data.authorImage
      }
        
      }
      
     try {
      const response = await axios.post(`https://meta-blog-final-liart.vercel.app/blogs/add-blog`,BlogData)
      console.log(response.data)
      if(response){
        alert('post add succedfull')
        reset()
        Navigate("/")
      }
     } catch (error) {
      console.error("Érrpr posting a new blog",error) 
     }
    

   
    }
  

  return (
   <Reveal>
     <div className="container max-w-7xl mx-auto px-4 py-24">
      <h2 className="text-2xl font-bold mb-6">Add New Blog</h2>

      {/* form */}
      <div>
        <form  onSubmit={handleSubmit(onSubmit)} className="bg-white max-w-3xl p-6 rounded-lg shadow-md space-y-4">
          <InputField
            label="Blog Title"
            id="title"
            type="text"
           register = {register("title",{required:"title is required"})}
            placeholder="Blog Title"
          />

          {/* text-are */}
          <TextAreaField
            label="Blog Description"
            id="description"
            type="text"
              register = {register("description",{required:"Description is required"})}
            placeholder="Blog Description"
          />

          <InputField
            label="Author Name"
            id="authorName"
            type="text"
             register = {register("authorName",{required:"AuthorName is required"})}
            placeholder="Author Name"
          />
          <InputField
            label="Author Image URL"
            id="authorImage"
              register = {register("authorImage",{required:"authorImage is required"})}
            placeholder="Author Image URL"
          />
          <InputField
            label="Blog Image URL"
            id="image"
            type="url"
             register = {register("image",{required:"image is required"})}
            placeholder="Blog Image URL"
          />

          <div>
            <button
              type="submit"
              className="w-full bg-secondary text-white py-2 px-4 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              Add Blog
            </button>
          </div>
        </form>
      </div>
    </div>
   </Reveal>
  );
};

export default AddBlog;
