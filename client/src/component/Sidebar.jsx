import React, { useEffect, useState } from "react";
import assets from "../assets/assets";
import { BsGithub } from "react-icons/bs";
import { FaLinkedin, FaSquareFacebook } from "react-icons/fa6";
import { motion } from "framer-motion";
import { getProfileAPI } from '../Services/api.js';

const Sidebar = () => {
  const [profile, setProfile] = useState();
  useEffect(() => {
    loadProfile()
  }, [])
  const backendUrl = process.env.REACT_APP_BACKEND_URL;
  const loadProfile = async () => {
    const res = await getProfileAPI();
    setProfile(res?.data?.profile)
  }

  const sidebarVariants = {
    hidden: { x: -200, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.9,
        ease: "easeOut",
        staggerChildren: 0.3,
      },
    },
  };


  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <motion.aside
      className="bg-dark text-white w-full lg:w-80
      min-h-fit p-8 rounded-2xl border border-gray-700
      lg:sticky top-8 self-start flex flex-col"
      variants={sidebarVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="flex flex-col items-center gap-3"
        variants={itemVariants}
      >
        <img
          src={profile?.profileImage}
          alt="Ali Abbas"
          className="w-24 h-24 rounded-full object-cover"
        />
        <h2 className="text-xl font-bold">{profile?.name}</h2>
        <span
          className="text-primary text-sm font-semibold
          border border-gray-700 px-4 py-1 rounded-md"
        >
          {profile?.role}
        </span>
      </motion.div>

      <motion.div
        className="border-y border-gray-700 my-6 py-4 space-y-4 text-sm"
        variants={itemVariants}
      >
        <div>
          <p className="text-gray-400">Email</p>
          <p className="font-medium">{profile?.email}</p>
        </div>
        <div>
          <p className="text-gray-400">Phone</p>
          <p className="font-medium">{profile?.phone}</p>
        </div>
        <div>
          <p className="text-gray-400">Location</p>
          <p className="font-medium">{profile?.location}</p>
        </div>
      </motion.div>

      <motion.div
        className="flex justify-center gap-3 text-2xl"
        variants={itemVariants}
      >
        <a
          className="cursor-pointer text-gray-400 hover:text-gray-200 transition"
          href="https://github.com/liabbas22"
        >
          <BsGithub />
        </a>
        <a
          className="cursor-pointer text-gray-400 hover:text-gray-200 transition"
          href="https://www.facebook.com"
        >
          <FaSquareFacebook />
        </a>
        <a
          className="cursor-pointer text-gray-400 hover:text-gray-200 transition"
          href="https://www.linkedin.com/"
        >
          <FaLinkedin />
        </a>
      </motion.div>
    </motion.aside>
  );
};

export default Sidebar;
