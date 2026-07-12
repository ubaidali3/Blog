import React from 'react'
import { motion } from 'framer-motion'
import ubaid from '../assets/about ubaid.jpeg'

const About = () => {
  return (
    <section className="py-12 overflow-hidden">
     
      <motion.h1 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className='text-5xl font-bold text-center'
      >
        About Me
      </motion.h1>

      <div className='flex flex-col lg:flex-row justify-evenly w-full items-center mt-10 px-6 max-w-6xl mx-auto gap-10'>
        
       
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="left w-full h-100 lg:w-96 lg:h-80 shadow-2xl rounded-2xl overflow-hidden"
        >
          <img 
            src={ubaid} 
            alt="Ubaid Ali" 
            className='w-full h-full object-cover transition-transform duration-5xl hover:scale-105' 
          />
        </motion.div>

     
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="right w-full lg:w-1/2 space-y-4 text-gray-700 dark:text-gray-300"
        >
          <h3 className='text-2xl font-bold text-gray-900 dark:text-white'>
            Hi, I'm <span className="text-blue-600">Ubaid Ali</span>
          </h3>
          
          <p className='text-lg leading-relaxed'>
            A passionate **Frontend Developer** who enjoys building modern, responsive, and interactive web applications.
          </p>

          <p className='text-lg leading-relaxed'>
            My journey started with **HTML, CSS, and JavaScript**, and over time I expanded my skills by learning **React.js, Tailwind CSS, Bootstrap, DaisyUI, and Redux Toolkit**. I enjoy transforming ideas into clean and user-friendly interfaces.
          </p>

          <p className='text-lg leading-relaxed'>
            So far, I have worked on several projects including an **Amazon Clone, Weather App, News Application, LinkedIn Clone, School Website, Burger Hut Landing Page, and E-Commerce Applications**. These projects helped me strengthen my understanding of component-based architecture, state management, API integration, and responsive design.
          </p>

          <p className='text-lg leading-relaxed'>
            Currently, I am focused on creating professional and visually appealing web experiences with smooth animations and modern UI/UX practices.
          </p>
        </motion.div>

      </div>
    </section>
  )
}

export default About