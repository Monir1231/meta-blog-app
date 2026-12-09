import React, { useEffect, useState } from 'react'

import { useParams } from 'react-router'

const BlogDetails = () => {
    const {id} = useParams()
 
     const [blog, setBlog] = useState([]);
    
          useEffect(() => {
             fetch(`https://meta-blog-final-liart.vercel.app/blogs/${id}`)
               .then((res) => res.json())
               .then((data) => setBlog(data.blog)
               
              
            )
               .catch((error) => console.error("error fatching blog data", +error));
           }, [id]);
           console.log(blog)

            if (!blog) {
        return <h2>Blog Not Found</h2>;
    }

    
  return (
    <div className='container max-w-5xl mx-auto px-4 py-8'>
        <div>
            <h2 className='text-3xl font-bold mb-4 text-primary'>{blog?.title}</h2>
            <div className='flex items-center mb-4'>
                <img src={blog.author?.image} alt=""  className='w-10 h-10 rounded-full mr-3'/>
                <div>
                    <p className='text-lg font-medium text-primary'>{blog.author?.name}</p>
                    <p className='text-gray-500'>
                         {
                          blog?.date ? <span>{new Date(blog.date).toLocaleDateString()}</span> : <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                     }
                    </p>
                </div>
                
            </div>
            <img src={blog.image} alt="" className='w-full md:h-145 rounded-md object-cover mb-4'  />
            <div className='mt-6 space-y-4'>
                <p className=' text-md text-primary'>{blog.description}</p>
                <p className=' text-md text-primary'>Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.</p>
               
            </div>
        </div>
    </div>
  )
}

export default BlogDetails