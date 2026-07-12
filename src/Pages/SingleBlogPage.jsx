import React from "react";
import { motion } from "framer-motion";

import {
  FaThLarge, // All
  FaReact, // React (Perfect icon)
  FaJsSquare, // JavaScript
  FaBrain, // AI
  FaGlobe, // WebTechnology
  FaPalette, // Design
  FaLaptop, // Technology
} from "react-icons/fa";

import { useMyContext } from "../Provider/usecontext";

const SingleBlogPage = () => {
  const categories = [
    {
      name: "All",
      icon: <FaThLarge size={18} />,
      bg: "bg-purple-100",
      color: "text-purple-600",
    },
    {
      name: "React",
      icon: <FaReact size={18} />,
      bg: "bg-blue-100",
      color: "text-blue-500",
    },
    {
      name: "JavaScript",
      icon: <FaJsSquare size={18} />,
      bg: "bg-yellow-100",
      color: "text-yellow-500",
    },
    {
      name: "AI",
      icon: <FaBrain size={18} />,
      bg: "bg-pink-100",
      color: "text-pink-500",
    },
    {
      name: "Web Dev",
      icon: <FaGlobe size={18} />,
      bg: "bg-green-100",
      color: "text-green-500",
    },
    {
      name: "Design",
      icon: <FaPalette size={18} />,
      bg: "bg-orange-100",
      color: "text-orange-500",
    },
    {
      name: "Technology",
      icon: <FaLaptop size={18} />,
      bg: "bg-cyan-100",
      color: "text-cyan-600",
    },
  ];
const {setSelected } =useMyContext()
 
  

  return (
  <section id="Categories">
      <div className="max-w-4xl m-auto px-4 py-6">
      <div className="flex flex-col gap-3 w-full justify-center items-center text-center mt-4">
        <h1 className="text-3xl font-bold sm:text-4xl text-gray-800 dark:text-white">
          Explore. Learn. Get Inspired
        </h1>
        <p className="text-sm text-gray-500 font-medium max-w-xl sm:text-base dark:text-gray-300">
          Discover amazing articles on technology, programming, design, and much
          more.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-8 sm:grid-cols-3 md:flex md:flex-wrap md:justify-center">
        {categories.map((category, index) => (
          <motion.button
          onClick={()=>setSelected(category.name)}
            key={index}
            whileHover={{
              scale: 1.08,
              y: -5,
              boxShadow: "0px 10px 25px rgba(0,0,0,0.15)",
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.08,
              type: "spring",
              stiffness: 250,
            }}
            className="group flex items-center gap-3 px-5 py-3 rounded-2xl
               bg-white border border-gray-200 shadow-sm
               hover:bg-green-600 hover:text-white
               transition-all duration-300 cursor-pointer"
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className={`w-10 h-10 rounded-xl flex items-center justify-center
                  ${category.bg} ${category.color}
                  group-hover:bg-white group-hover:text-green-600`}
            >
              {category.icon}
            </motion.div>

            <span className="font-medium text-sm">{category.name}</span>
          </motion.button>
        ))}
      </div>
      
    </div>
  </section>
  );
};

export default SingleBlogPage;
