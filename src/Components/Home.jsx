import React from "react";
import Navbar from "./Navbar";
import Banner from "../assets/banner.png";
import { useState } from "react";
import { useMyContext } from "../Provider/usecontext";
import { motion } from "motion/react";
import SingleBlogPage from "../Pages/SingleBlogPage";

import BlogCard from "../Pages/BlogCard";

const Home = () => {
  return (
    <div>
      <Navbar />
      <section
        id="home"
        className="flex min-h-[90vh] items-center
        bg-gradient-to-b from-green-50 to-white
        dark:from-gray-950 dark:to-black
        transition-colors duration-300"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 items-center gap-10 "
        >
          <div className="space-y-6 text-center lg:text-left">
            <span className="inline-block bg-green-100 text-sm px-4 py-1.5 rounded-full font-medium text-green-700  ">
              {" "}
              Welcome to Blogify 🌿
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-5xl  font-bold dark:text-white"
            >
              {" "}
              Discover Stories <br /> That{" "}
              <span className="text-green-500">Inspire</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="text-lg text-gray-500 max-w-xl dark:text-gray-300"
            >
              Explore insightful articles on technology, programming,
              productivity and more. Share your thoughts and connect with
              passionate writers around the world.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.3 }}
              className="flex flex-col  sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button className="bg-green-500 text-white font-medium px-2 py-1.5 rounded-lg cursor-pointer hover:bg-green-600 transition-all active:scale-95">
                Explore Blogs
              </button>

              <button
                className=" text-green-600 dark:text-green-400
border border-green-500 dark:border-green-400
font-medium px-2 py-1.5 rounded-lg
cursor-pointer transition-all active:scale-95
hover:bg-green-50 dark:hover:bg-green-900/20"
              >
                Write a Blog
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              className="flex gap-8 justify-center lg:justify-start"
            >
              <div>
                <h3 className="text-3xl font-bold text-slate-800 dark:text-white">
                  10K+
                </h3>
                <p className="text-sm text-slate-800  dark:text-gray-400">
                  Publised Blogs
                </p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-800 dark:text-white">
                  10K+
                </h3>
                <p className="text-sm text-slate-800  dark:text-gray-400">
                  Publised Blogs
                </p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-800 dark:text-white">
                  10K+
                </h3>
                <p className="text-sm text-slate-800  dark:text-gray-400">
                  Publised Blogs
                </p>
              </div>
            </motion.div>
          </div>

          <div className="flex justify-center">
            <img
              src={Banner}
              alt=""
              className="max-w-2xl w-full object-contain rounded-2xl"
            />
          </div>
        </motion.div>
      </section>

      <section id="blogs">
        <SingleBlogPage />
        <BlogCard />
      </section>
    </div>
  );
};

export default Home;
