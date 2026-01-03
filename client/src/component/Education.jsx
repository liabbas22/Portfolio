import React from "react";
import Title from "./Title";
import { EducationData } from "../Static-Data/data";
import { motion } from "framer-motion";

const Education = () => {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.4 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  return (
    <motion.section
      id="education"
      className="mt-12"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <Title text="Education" />

      <div className="relative mt-8 pl-8 border-l-4 rounded-sm border-gray-700">
        {EducationData?.map((item, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="relative mb-10"
          >
            <span className="absolute -left-[41px] top-[2px] w-4 h-4 rounded-full bg-primary border-4 border-dark"></span>
            <p className="text-sm text-gray-400">{item.year}</p>
            <h3 className="text-lg font-semibold text-white mt-1">{item.degree}</h3>
            <h4 className="text-gray-400 text-sm tracking-wider italic my-1">{item.marks}</h4>
            <p className="italic text-gray-400 text-sm">{item.institute}</p>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Education;
