import React from 'react'
import Title from './Title.jsx';
import { aboutText } from '../Static-Data/data.js';
import { motion } from "framer-motion";

const About = () => {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.4,
      },
    },
  };

  const paragraphVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="mt-4"
    >
      <Title text={"About"} />

      {aboutText?.map((text, index) => (
        <motion.p
          key={index}
          variants={paragraphVariants}
          className='pb-3 text-gray-400 font-sans tracking-wider'
        >
          {text?.p}
        </motion.p>
      ))}
    </motion.div>
  )
}

export default About
