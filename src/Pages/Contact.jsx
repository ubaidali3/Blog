import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-hot-toast' 

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const onsubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    formData.append(
      "access_key",
      "6418a3ee-0160-4ff8-8b5b-b807a2f23607"
    );

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success("Thank You For Your Submission");
        e.target.reset();
      } else {
        toast.error(data.message || "Something Went Wrong");
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      
    
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight sm:text-5xl">
          Get In Touch
        </h2>
        <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Have a question or want to work together? Drop a message below!
        </p>
      </motion.div>

      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full max-w-2xl bg-white dark:bg-gray-800 p-6 sm:p-10 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700"
      >
        <form onSubmit={onsubmit} className="grid sm:grid-cols-2 gap-6">
          
          {/* نام ان پٹ */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Write your name..."
              className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-600 bg-transparent outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 transition-all text-gray-900 dark:text-white"
              required
            />
          </div>

       
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Your Email</label>
            <input
              type="email"
              name="email"
              placeholder="name@example.com"
              className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-600 bg-transparent outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 transition-all text-gray-900 dark:text-white"
              required
            />
          </div>

         
          <div className="sm:col-span-2 flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Message</label>
            <textarea
              name="message"
              rows={6}
              placeholder="Write your message here..."
              required
              className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-600 bg-transparent outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 transition-all resize-none text-gray-900 dark:text-white"
            ></textarea>
          </div>

          
          <div className="sm:col-span-2 mt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full sm:w-max px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-xl transition-colors shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </motion.button>
          </div>

        </form>
      </motion.div>
    </section>
  )
}

export default Contact