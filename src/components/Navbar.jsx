import React, { useContext, useState } from "react";
import { NavLink } from "react-router";
import Search from "./Search";
import { FaMoon } from "react-icons/fa";
import { IoMdSunny } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";
import { FaBarsStaggered } from "react-icons/fa6";
import ThemeContext from "../context/ThemeContext";

const Navbar = () => {
    const {darkMode, setDarkMode} = useContext(ThemeContext)
  const [isMenuOpen,setisMenuOpen] = useState(false);
  const toggleMobileMenu = () =>{
    setisMenuOpen(!isMenuOpen)
  }
    // change contax 
    // const [isDarkMode,setISDarkMode] = useState(false);
    // const toggleDarkMade = () => setDarkMode(!isDarkMode)

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/blogs", label: "Blogs" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <div className=" bg-white shadow-md">
      {/* computer  */}
      <div className=" container max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* logo */}
        <div>
          <a href="/">
            <img src="/logo.png" alt="" />
          </a>
        </div>
        {/* menu */}
        <div className=" hidden md:flex items-center space-x-8">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive ? "text-secondary" : " text-primary "
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* search & switcher*/}

        <div className=" hidden md:flex items-center space-x-4">
          {/* search */}
           <Search/>
          {/* switcher */}
          <div className={`w-14 h-8 flex items-center  bg-gray-100 rounded-full p-1 cursor-pointer transition-colors duration-300 ${darkMode ? " justify-end " : " justify-start "}`}>
           <button onClick={()=> setDarkMode((darkMode) => !darkMode)} className=" size-6 bg-white rounded-full shadow-md flex items-center justify-center transition-transform duration-300">
             {darkMode ? <FaMoon className=" text-gray-500"/> : <IoMdSunny className=" text-yellow-500"/>}
           </button>
          </div>
        </div>

     {/* mobile munu bar  */}
       <div className="md:hidden block ">
        <button onClick={toggleMobileMenu}>
          {isMenuOpen ? <IoCloseSharp className=" size-6 text-gray-600 "/>:<FaBarsStaggered className=" size-6 text-gray-600"/> }
        </button>
       </div>

      </div>
      {/* mobile */}
      <div className=" md:hidden bg-white shadow-md  ">
        {isMenuOpen && (  <div className="flex flex-col items-center text-gray-700  space-y-4 py-4 ">
         <Search/>
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={toggleMobileMenu}
              className={({ isActive }) =>
                isActive ? "  text-secondary " : " text-primary "
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
