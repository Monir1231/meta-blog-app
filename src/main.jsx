import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import './index.css'
import App from './App.jsx'
import Home from './pages/home/Home.jsx';
import Blogs from './pages/blogs/Blogs.jsx';
import About from './pages/about/About.jsx';
import Contact from './pages/contact/Contact.jsx';
import AddBlog from './pages/AddBlog/AddBlog.jsx';
import ManageBlog from './pages/manage-blog/ManageBlog.jsx';
import UpdateBlog from './pages/Update-blog/UpdateBlog.jsx';
import BlogDetails from './pages/blogs/BlogDetails.jsx';


createRoot(document.getElementById('root')).render(
 <BrowserRouter>
  <Routes>
    <Route path='/' element={<App/>}>
     <Route path='/' element={<Home/>}/>
     <Route path='/blogs' element={<Blogs/>}/>
      <Route path='/blogs/:id' element={<BlogDetails/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
       <Route path='/add-blog' element={<AddBlog/>}/>
        <Route path='/manage-blog' element={<ManageBlog/>}/>
         <Route path='/blogs/edit/:id' element={<UpdateBlog/>}/>
    </Route>
  </Routes>
 </BrowserRouter>
)
