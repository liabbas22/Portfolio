import React, { useEffect, useState } from "react";
import Title from "./Title";
import { useNavigate } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";
import { getProjectsApi } from "../Services/api.js";

const Projects = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await getProjectsApi();
      setProjects(res?.data?.data || []);
    } catch (error) {
      console.log("Error Project Get:", error);
    }
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -100, scale: 0.85, rotate: -2 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      rotate: 0,
      transition: { type: "spring", stiffness: 120, damping: 15 },
    },
    hover: {
      scale: 1.05,
      y: -5,
      rotate: 1,
      transition: { type: "spring", stiffness: 300, damping: 20 },
    },
  };

  const displayProjects = projects.slice(0, 6);

  return (
    <motion.section
      id="projects"
      className="mt-12"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Title text="Projects" />

      <motion.div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
        {displayProjects && displayProjects.length > 0 ? (
          displayProjects.map((item, index) => (
            <motion.div
              key={item._id || index}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              transition={{ delay: index * 0.1 }}
            >
              <ProjectCard item={item} index={index} />
            </motion.div>
          ))
        ) : (
          <motion.p
            className="text-gray-400 col-span-full text-center text-lg mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Projects not found.
          </motion.p>
        )}
      </motion.div>

      {projects?.length > 6 && (
        <div className="mt-10 text-center">
          <button
            className="px-6 py-2 border border-primary text-primary 
              rounded-lg hover:bg-yellow-600 hover:text-white
              transition-all duration-300 font-semibold tracking-wide"
            onClick={() => navigate("/all-projects")}
          >
            View All Projects
          </button>
        </div>
      )}
    </motion.section>
  );
};

export default Projects;
