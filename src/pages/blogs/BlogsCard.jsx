import React from 'react'
import { Link } from 'react-router'
import Reveal from '../../animation/Reveal'

const BlogsCard = ({blog}) => {

    return (
    
        <Reveal>
            <div className=' rounded-lg p-4 bg-white shadow-md '>
        <Link to={`/blogs/${blog._id}`}>
            <img src={blog.image} alt='img' className='w-full h-48 object-cover mb-4 hover:scale-105 transition-all duration-300 cursor-pointer rounded-md'/>
        </Link>
        <div>
            <p className=' bg-secondary/5 inline-block text-sm text-secondary px-3 py-1 rounded-md mb-3'>Technology</p>
            <Link to={`/blogs/${blog._id}`}>
              <h3 className=' text-xl font-semibold text-gray-800 hover:text-secondary mb-2'>{blog.title}</h3>
            </Link>
            <p className=' text-gray-500'>{`${blog.description.substring(0,100)}`}...</p>
            <div className='mt-4 flex items-center gap-4'>
                <img className=' size-9 rounded-full' src={blog.author.image} alt='img'/>
                <div>
                    <p className=' text-md text-gray-600 '>{blog.author.name}</p>
                    <p className=' text-sm text-gray-500'>{
                        blog?.date ? <span>{new Date(blog.date).toLocaleDateString()}</span> : <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                    }</p>
                </div>
            </div>
        </div>
    </div>
    </Reveal>
  )
}

export default BlogsCard