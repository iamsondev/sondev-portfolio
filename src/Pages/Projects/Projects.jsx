import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Room Hunter",
    description:
      "A Roommate Finder website featuring authentication, CRUD operations, like system, and responsive design. Built with MERN stack and secure JWT authentication.",
    tech: "React, Node.js, Express, MongoDB, Tailwind CSS",
    live: "https://room-hunter.netlify.app/",
    githubClient: "https://github.com/iamsondev/room-hunter-client-side",
    githubServer: "https://github.com/iamsondev/room-hunter-server-side",
  },
  {
    title: "CanvasBite",
    description:
      "A full-stack Restaurant Management System where users can add, manage, and purchase foods with authentication, search, and filtering features.",
    tech: "React, Node.js, Express, MongoDB, Tailwind CSS",
    live: "https://canvasbite-food-managment.netlify.app/",
    githubClient: "https://github.com/iamsondev/canvasbite_client",
    githubServer: "https://github.com/iamsondev/canvasbite_server",
  },
  {
    title: "Pawlume",
    description:
      "A Pet Adoption Platform with role-based dashboards, Stripe donations, adoption requests, and full admin control — built using MERN stack and modern UI.",
    tech: "React, Node.js, Express, MongoDB, Stripe, Tailwind CSS",
    live: "https://pawlume-pet-adoptation.netlify.app/",
    githubClient: "https://github.com/iamsondev/palume_client",
    githubServer: "https://github.com/iamsondev/pawlume-server",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-gradient-to-b from-[#1a0b2e] to-[#2a145a] text-gray-100 py-20 px-6 md:px-20"
    >
      <div className="max-w-6xl mx-auto text-center mb-12">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </motion.h2>
        <motion.p
          className="text-gray-300 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Here are some of my featured full-stack web applications built with
          the MERN stack and modern UI/UX design.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-[#2b0b45]/60 border border-purple-600 rounded-2xl p-6 shadow-xl hover:shadow-purple-800/40 transition-all duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-purple-300 mb-3">
              {project.title}
            </h3>
            <p className="text-gray-300 mb-4">{project.description}</p>
            <p className="text-sm text-gray-400 mb-4 italic">
              Tech Stack: {project.tech}
            </p>

            <div className="flex flex-wrap gap-3 mt-4">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition"
              >
                Live Demo
              </a>
              <a
                href={project.githubClient}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg transition"
              >
                GitHub Client
              </a>
              <a
                href={project.githubServer}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg transition"
              >
                GitHub Server
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
