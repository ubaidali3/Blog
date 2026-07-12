import React from "react";
import { useMyContext } from "../Provider/usecontext";
import { useNavigate, useParams } from "react-router-dom";

const BlogDetailsPage = () => {
  const { id } = useParams();
  const { apiBlogs } = useMyContext();
  const navigate = useNavigate();

  const blog = apiBlogs.find((item) => item.id === id);

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col gap-4 justify-center items-center bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
        <h1 className="text-4xl font-black tracking-tight">Blog Not Found</h1>
        <p className="text-gray-500 dark:text-gray-400">
          The article you are looking for doesn't exist.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all text-gray-600 dark:text-gray-400"
          >
            ← Back
          </button>
          <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider border border-blue-100 dark:border-blue-900/50">
            {blog.category}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight md:leading-none mb-6">
          {blog.title}
        </h1>

        <div className="flex items-center gap-3 mb-10 pb-6 border-b border-gray-100 dark:border-gray-900">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
            {blog.author ? blog.author.charAt(0).toUpperCase() : "A"}
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
              By {blog.author}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Published recently • 5 min read
            </p>
          </div>
        </div>

        <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-2xl md:rounded-3xl shadow-lg mb-12 group">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-base md:text-xl leading-relaxed md:leading-loose text-gray-700 dark:text-gray-300 font-normal whitespace-pre-line">
            {blog.description}
          </p>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-100 dark:border-gray-900 flex justify-center">
          <button
            onClick={() => navigate(-1)}
            className="px-8 py-3.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-950 font-medium hover:opacity-90 transition-all shadow-md active:scale-98"
          >
            Continue Reading Others
          </button>
        </div>
      </div>
    </article>
  );
};

export default BlogDetailsPage;
