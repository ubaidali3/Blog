import React, { useState } from 'react'
import Login from './Pages/Login'
import {Routes,Route} from 'react-router-dom'
import Home from './Components/Home'
import Themetoggle from './Components/Themetoggle'
import Creteblogpage from './Pages/Creteblogpage'
import BlogDetailsPage from './Pages/BlogDetailsPage'
import About from './Pages/About'
import Contact from './Pages/Contact'

const App = () => {
 
  return (
    <div className='dark:bg-black relative'>
       <Routes>
      <Route path='/' element={<Login />} />
      <Route path='/home' element={<Home />} />
      <Route path="/blog/:id" element={<BlogDetailsPage />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    {/* <Themetoggle/> */}
    <Creteblogpage/>
    </div>
  )
}

export default App
