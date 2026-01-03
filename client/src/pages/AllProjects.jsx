import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "../component/ProjectCard.jsx";
import { getProjectsApi, getSkillApi } from "../Services/api.js";
import LoadingEffect from "../component/LoadingEffect.jsx";

const normalize = (value = "") => value.toLowerCase().trim();

const FilterSidebar = ({ skills, selectedSkills, handleSkillClick }) => {
  return (
    <motion.div
      className="hidden lg:block md:w-64 w-full border border-gray-700 rounded-xl p-5 bg-transparent flex-shrink-0 self-start"
      initial={{ x: -200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h3 className="text-gray-300 text-xl font-bold mb-4">Filter by Skills</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => {
          const isSelected = selectedSkills.includes(normalize(skill.name));
          return (
            <button
              key={skill._id}
              type="button"
              onClick={() => handleSkillClick(normalize(skill.name))}
              className={`px-3 py-1 rounded-full border text-sm font-medium transition ${
                isSelected
                  ? "bg-yellow-500 border-yellow-500 text-black"
                  : "border-gray-500 text-gray-200"
              }`}
            >
              {skill.name}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
};

const AllProjects = () => {
  const [search, setSearch] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [projectsRes, skillsRes] = await Promise.all([
        getProjectsApi(),
        getSkillApi(),
      ]);
      setProjects(projectsRes?.data?.data || []);
      setSkills(skillsRes?.skills || []);
    } catch (error) {
      console.error("Failed to load data", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSkillClick = (skillName) => {
    setSelectedSkills((prev) =>
      prev.includes(skillName)
        ? prev.filter((s) => s !== skillName)
        : [...prev, skillName]
    );
  };

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title
      ?.toLowerCase()
      .includes(search.toLowerCase());
    const matchesSkill =
      selectedSkills.length === 0 ||
      project.tags?.some((tag) =>
        selectedSkills.includes(normalize(tag))
      );
    return matchesSearch && matchesSkill;
  });

  if (loading) {
    return (
      <div className="bg-dark min-h-screen flex items-center justify-center text-white">
      <LoadingEffect/>
      </div>
    );
  }

  // Animation variants
  const gridVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 120, damping: 14 },
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.5 } },
  };

  return (
    <div className="bg-dark min-h-screen flex flex-col lg:flex-row px-6 md:px-12 lg:px-24 py-8 gap-8">
      {/* Sidebar */}
      <FilterSidebar
        skills={skills}
        selectedSkills={selectedSkills}
        handleSkillClick={handleSkillClick}
      />

      {/* Main Content */}
      <motion.div
        className="flex-1 flex flex-col gap-6"
        initial={{ x: 200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Top Bar */}
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="text-yellow-500 border border-yellow-500 px-5 py-2 rounded-lg
            hover:bg-yellow-500 hover:text-white transition-all text-sm font-medium flex gap-2 items-center"
          >
            <FaArrowAltCircleLeft className="text-lg" /> Back
          </Link>

          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-dark border border-primary rounded-lg pl-4 pr-10 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
            />
            <IoSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-primary text-xl" />
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7 border-gray-700 border-2 p-8 rounded-lg"
          variants={gridVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence>
            {filteredProjects.length > 0 ? (
              filteredProjects.map((item) => (
                <motion.div
                  key={item._id}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <ProjectCard item={item} />
                </motion.div>
              ))
            ) : (
              <motion.p
                key="no-projects"
                className="text-gray-400 col-span-full text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                No projects found.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AllProjects;
