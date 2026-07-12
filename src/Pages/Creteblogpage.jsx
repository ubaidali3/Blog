import React, { useState } from "react";
import {
  FiX,
  FiPlusCircle,
  FiImage,
  FiTag,
  FiUser,
  FiType,
} from "react-icons/fi";
import { useMyContext } from "../Provider/usecontext";
import { motion, AnimatePresence } from "framer-motion";

const CreateBlogPage = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://6a507a1ef45d5352b6124810.mockapi.io/blog",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      console.log("Blog Created:", data);
    } catch (error) {
      console.log(error);
    }
    SetShowCreatepage(false);
  };

  const { showCreatepage, SetShowCreatepage } = useMyContext();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    image: "",
    author: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  if (!showCreatepage) return null;

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
            y: 80,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.8,
            y: 80,
          }}
          transition={{
            type: "spring",
            stiffness: 250,
            damping: 20,
          }}
          className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 text-white rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={() => SetShowCreatepage(!showCreatepage)}
            className="absolute top-4 right-4 text-zinc-400 hover:text-white p-2 rounded-full hover:bg-zinc-800 transition-colors duration-200"
          >
            <FiX className="w-5 h-5" />
          </button>

          <div className="mb-6 text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-extrabold flex items-center justify-center sm:justify-start gap-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              <FiPlusCircle className="text-blue-400" /> Create New Blog
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Share your thoughts and knowledge with the world.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
          >
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold tracking-wider text-zinc-400 uppercase flex items-center gap-1">
                <FiType className="text-zinc-500" /> Title
              </label>
              <input
                type="text"
                value={formData.title}
                name="title"
                onChange={handleChange}
                placeholder="e.g., Introduction to React"
                className="w-full bg-zinc-800/50 border border-zinc-700/60 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold tracking-wider text-zinc-400 uppercase flex items-center gap-1">
                <FiTag className="text-zinc-500" /> Category
              </label>
              <input
                type="text"
                value={formData.category}
                name="category"
                onChange={handleChange}
                placeholder="e.g., Web Development"
                className="w-full bg-zinc-800/50 border border-zinc-700/60 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold tracking-wider text-zinc-400 uppercase flex items-center gap-1">
                <FiImage className="text-zinc-500" /> Image URL
              </label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full bg-zinc-800/50 border border-zinc-700/60 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold tracking-wider text-zinc-400 uppercase flex items-center gap-1">
                <FiUser className="text-zinc-500" /> Author Name
              </label>
              <input
                name="author"
                value={formData.author}
                type="text"
                onChange={handleChange}
                placeholder="e.g., Ubaid ali"
                className="w-full bg-zinc-800/50 border border-zinc-700/60 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                placeholder="Write your amazing content here..."
                className="w-full bg-zinc-800/50 border border-zinc-700/60 rounded-xl p-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 resize-none"
                required
              ></textarea>
            </div>

            <div className="flex items-center justify-end gap-3 sm:col-span-2 mt-2 pt-4 border-t border-zinc-800">
              <button
                type="button"
                className="px-5 py-2.5 rounded-xl text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all active:scale-95"
                onClick={() => SetShowCreatepage(!showCreatepage)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-sm font-semibold text-white rounded-xl shadow-md shadow-blue-500/10 active:scale-95 transition-all"
              >
                Publish Blog
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CreateBlogPage;
