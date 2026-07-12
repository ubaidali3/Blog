import React, { useState } from "react";
import logo from "../assets/logo.PNG";
import ubaid from "../assets/ubaid.jpg";

import Themetoggle from "./Themetoggle";
import { useMyContext } from "../Provider/usecontext";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  // Mobile menu ko open/close karne ke liye state
  const [showbar, setshowbar] = useState(false);
  const navigate = useNavigate();

  const { showCreatepage, apiBlogs, SetShowCreatepage, search, setSearch } =
    useMyContext();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full bg-white border-b border-b-slate-100 shadow-sm sticky top-0 z-50 dark:bg-gray-900/70 "
    >
      <div className="flex flex-col md:flex-row md:justify-between md:items-center w-full px-4 py-3 gap-3 md:px-10 lg:px-16 md:gap-6">
        <div className="flex justify-between md:m-auto items-center">
          <img src={logo} className="w-24 md:w-28 object-cover" />

          <button
            className="text-2xl focus:outline-none text-slate-700 p-1 md:hidden dark:text-white "
            onClick={() => setshowbar(!showbar)}
          >
            {showbar ? "X" : "☰"}
          </button>
        </div>

        <ul className="hidden md:flex justify-evenly gap-6 text-sm font-medium text-slate-600 items-center dark:text-white  ">
          <li>
            <a
              href="#home"
              className="border-b-2 border-transparent hover:border-green-500"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#blog"
              className="border-b-2 border-transparent hover:border-green-500"
            >
              Blogs
            </a>
          </li>
          <li>
            <a
              href="#Categories"
              className="border-b-2 border-transparent hover:border-green-500"
            >
              Categories
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="border-b-2 border-transparent hover:border-green-500"
              onClick={() => navigate("/about")}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="border-b-2 border-transparent hover:border-green-500"
              onClick={() => navigate("/contact")}
            >
              contact
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-3 justify-between md:w-auto w-full md:justify-end">
          <div className="relative flex-1  md:flex-none md:w-60 lg:w-72">
            <input
              type="text"
              placeholder="search blogs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-sm outline-none focus:border-green-500 transition-all focus:bg-white"
            />
          </div>
          <Themetoggle />
          <button
            className="bg-green-500 hover:bg-green-600 text-white active:scale-95 px-3 py-1.5 md:px-4 md:py-2  rounded-lg text-xs md:text-sm font-semibold shrink-0 transition-all shadow-sm shadow-green-500"
            onClick={() => SetShowCreatepage(!showCreatepage)}
          >
            <span className="text-sm md:hidden">+</span>
            <span className="hidden md:inline">Create Blog</span>
          </button>
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden border border-slate-200 shrink-0 hidden md:block">
            <img
              src={ubaid}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {showbar && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-b-slate-200 shadow-sm md:hidden dark:bg-gray-900 ">
          <div className="flex  items-center gap-3 px-6 py-3 border-b  border-slate-100 bg-slate-50/50">
            <img
              src={ubaid}
              alt=""
              className="w-8 h-8 rounded-full object-cover dark:bg-gray-900"
            />
            <span className="text-sm font-medium text-slate-700">
              My Profile
            </span>
          </div>

          <ul className="flex flex-col py-1 dark:text-white  ">
            <li>
              <a
                href="#home"
                className="block px-6 py-3 text-slate-700 hover:bg-slate-50 font-medium text-sm border-b border-slate-50 dark:text-white  dark:hover:text-black"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#blog"
                className="block px-6 py-3 text-slate-700 hover:bg-slate-50 font-medium text-sm border-b border-slate-50 dark:text-white  dark:hover:text-black"
              >
                Blog
              </a>
            </li>
            <li>
              <a
                href="#Categories"
                className="block px-6 py-3 text-slate-700 hover:bg-slate-50 font-medium text-sm border-b border-slate-50 dark:text-white  dark:hover:text-black"
              >
                Categories
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="block px-6 py-3 text-slate-700 hover:bg-slate-50 font-medium text-sm border-b border-slate-50 dark:text-white  dark:hover:text-black"
                onClick={() => navigate("/about")}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="block px-6 py-3 text-slate-700 hover:bg-slate-50 font-medium text-sm border-b border-slate-50 dark:text-white  dark:hover:text-black"
                onClick={() => navigate("/contact")}
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
