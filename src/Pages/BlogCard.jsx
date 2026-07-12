import React, { useState } from 'react';
import { useMyContext } from '../Provider/usecontext';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from './Loader';
import { useNavigate } from 'react-router-dom';


const BlogCard = () => {
  const { apiBlogs, deleteBlog, selected,search,loader,setShowLoader } = useMyContext();
  const navigate=useNavigate()

 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState(null);

  

  const filterBlog=apiBlogs.filter((blog)=>{
    const categorymatch=selected==='All'||blog.category?.toLowerCase()===selected?.toLowerCase()

    const searchMatch=blog.title?.toLowerCase().includes(search?.toLowerCase())
    return categorymatch&&searchMatch
  })


  const openDeleteModal = (blog) => {
    setBlogToDelete(blog);
    setIsModalOpen(true);
  };

  const confirmDelete = () => {
    if (blogToDelete) {
      deleteBlog(blogToDelete.id);
      setIsModalOpen(false);
      setBlogToDelete(null);
    }
  };

  return (
   <section id='blog'>
     <div className="px-4 py-8 max-w-7xl mx-auto">
     
      <motion.div 
         initial={{opacity:0,y:20}}
         whileInView={{opacity:1,y:0}}
         transition={{duration:0.5,delay:0.7}} 
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3"
      
      >
        <AnimatePresence mode="popLayout">


          {loader?<Loader/>:filterBlog.length===0?
          (<h1 className='dark:text-white   col-span-full  text-2xl lg:text-4xl font-bold text-center'>Data was not found👀👀</h1>)
          :
          (filterBlog.map((item) => (
            <motion.article 
           
              key={item.id || item.title} // Index ki jagah Unique ID use karna animation ke liye zaroori hai
              layout
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 transition-shadow duration-300 hover:shadow-xl flex flex-col h-full group"
            >
           
              <div className="relative h-52 w-full overflow-hidden bg-gray-100">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onClick={()=>navigate(`/blog/${item.id}`)}
                />
                <div className="absolute top-4 left-4">
                  <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full shadow-sm ${item.bg || 'bg-gray-900'} ${item.color || 'text-white'}`}>
                    {item.category}
                  </span>
                </div>
              </div>

            
              <div className="p-6 flex flex-col grow">
                <h2 className="text-xl font-bold text-gray-800 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                  {item.title}
                </h2>

                <p className="mt-3 text-sm text-gray-600 line-clamp-3 grow leading-relaxed">
                  {item.description}
                </p>


                <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
                  <div>
                    <span className="text-xs text-gray-400 block">Author</span>
                    <span className="text-sm font-semibold text-gray-800">{item.author}</span>
                  </div>
               
                  <button 
                    onClick={() => openDeleteModal(item)}
                    className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors duration-200 active:scale-95 transform"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.article>
          )))}
          
        </AnimatePresence>
      </motion.div>

      {/* --- ANIMATED DELETE POPUP MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative bg-white rounded-2xl p-6 shadow-2xl max-w-md w-full z-10 text-center"
            >
              {/* Warning Icon */}
              <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2">Delete Blog?</h3>
              <p className="text-sm text-gray-500 mb-6">
                Are you sure you want Delete this "<span className="font-semibold text-gray-700">{blogToDelete?.title}</span>"
              </p>

              {/* Action Buttons */}
              <div className="flex space-x-3 justify-center">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors text-sm"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmDelete}
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition-colors text-sm shadow-sm shadow-red-200"
                >
                  Yes, Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
   </section>
  );
};

export default BlogCard;