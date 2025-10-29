import React from "react";
import { motion } from "framer-motion";

const AboutMe = () => {
  return (
    <section className="w-full bg-white dark:bg-gray-900 py-20 px-6 md:px-20">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* About Me Text */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            About Me
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            Hi! I’m <strong>Sondip Kumar</strong>, a passionate MERN Stack
            Developer focused on building modern, responsive web applications. I
            specialize in creating clean, functional, and professional websites
            using MongoDB, Express, React, and Node.js.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            My goal is to work on challenging projects—whether{" "}
            <strong>remote, hybrid, or on-site</strong>—that allow me to grow as
            a developer and deliver high-quality applications that make a
            difference.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            When I’m not coding, I enjoy exploring new technologies, walking,
            and drinking hibiscus tea.
          </p>
        </motion.div>

        {/* Education Section */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl font-semibold text-gray-900 dark:text-white mb-4">
            Education
          </h3>
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white">
              Master’s Degree
            </h4>
            <p className="text-gray-700 dark:text-gray-300">
              National University, Bangladesh
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutMe;
