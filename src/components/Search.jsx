import React, { useContext, useState } from 'react'
import { FaSearch } from "react-icons/fa";
import { BlogContext } from '../context/BlogContext';

const Search = () => {
  const {searchTerm,setSearchTerm} = useContext(BlogContext)
  const [inputValue,setInputValue] = useState("")

  const HandleInputChange = (e)=>{
   setInputValue(e.target.value)
  }
  const handleSearch = ()=>{
    setSearchTerm(inputValue)
  }

  // console.log(searchTerm)

  return (
    <div className=' relative'>
    <input onChange={HandleInputChange} type='text' placeholder='Search...' className=' bg-gray-100 py-2 pl-4 pr-4 focus:outline-none rounded-full'/>
    <button>
        <FaSearch onClick={handleSearch} className=' absolute right-3 top-3 hover:text-secondary' />
    </button>
    </div>
  )
}

export default Search