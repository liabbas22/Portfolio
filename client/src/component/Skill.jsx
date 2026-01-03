import React, { useEffect, useState } from "react";
import Title from "./Title";
import { motion } from "framer-motion";
import { getSkillApi } from "../Services/api";

import * as FaIcons from "react-icons/fa";
import * as RiIcons from "react-icons/ri";
import * as SiIcons from "react-icons/si";
import * as BsIcons from "react-icons/bs";
import * as DiIcons from "react-icons/di";

const allIcons = {
  ...FaIcons,
  ...RiIcons,
  ...SiIcons,
  ...BsIcons,
  ...DiIcons,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      when: "beforeChildren",
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.8, rotate: -5 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 15,
    },
  },
  hover: {
    scale: 1.05,
    rotate: 2,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

const blinkAnimation = {
  hidden: { opacity: 1 },
  visible: {
    opacity: [1, 0.5, 1],
    transition: {
      delay: 1,
      duration: 0.6,
    },
  },
};

const Skill = () => {
  const [skills, setSkills] = useState([]);
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    fetchSkills();
  }, []);

  useEffect(() => {
    if (skills.length > 0) {
      const timer = setTimeout(() => setBlink(true), 500);
      return () => clearTimeout(timer);
    }
  }, [skills]);

  const fetchSkills = async () => {
    try {
      const res = await getSkillApi();
      setSkills(res?.skills || []);
    } catch (error) {
      console.log("Error Skill:", error);
    }
  };

  return (
    <section id="skills" className="py-12">
      <Title text="My Skills" />

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {skills.map((skill) => {
          const Icon = allIcons[skill.icon?.trim()];

          return (
            <motion.div
              key={skill._id}
              variants={cardVariants}
              whileHover="hover"
              animate={blink ? "visible" : ""}
              initial="hidden"
              className="flex flex-col items-center justify-center gap-2 p-4
              border border-gray-700 rounded-lg bg-yellow-400
              shadow-lg cursor-pointer text-dark"
            >
              {Icon && <Icon className="text-5xl" />}
              <motion.span
                variants={blinkAnimation}
                initial="hidden"
                animate={blink ? "visible" : "hidden"}
                className="font-medium"
              >
                {skill.name}
              </motion.span>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Skill;
