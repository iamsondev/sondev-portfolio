import React from "react";
import { motion } from "framer-motion";

const Banner = () => {
  return (
    <section className="w-full min-h-[90vh] flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-blue-400 to-purple-500 relative px-6 md:px-20 py-12 overflow-hidden">
      {/* Left content */}
      <motion.div
        className="flex-1 text-center md:text-left md:pr-12 z-10"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold text-white mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Hi, I’m Sondip Kumar
        </motion.h1>

        <motion.p
          className="text-lg md:text-2xl text-white mb-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          MERN Stack Developer | Remote Job Enthusiast
        </motion.p>

        <motion.p
          className="text-white/90 mb-6 text-base md:text-lg max-w-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          I build modern, responsive web applications using MongoDB, Express,
          React, and Node.js. My goal is to create clean, functional, and
          professional websites and apps for remote projects.
        </motion.p>
      </motion.div>

      {/* Right photo */}
      <motion.div
        className="flex-1 flex justify-center md:justify-end z-10 mt-8 md:mt-0"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
      >
        <img
          src="https://i.ibb.co/67x4Hpjv/sondevp.jpg"
          alt="Sondip Kumar"
          className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-white shadow-2xl"
        />
      </motion.div>

      {/* Optional overlay */}
      <div className="absolute inset-0 bg-black/20 md:bg-black/10"></div>
    </section>
  );
};

export default Banner;
