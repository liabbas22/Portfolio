import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Sidebar from "../component/Sidebar";
import Navbar from "../component/Navbar";
import About from "../component/About";
import Skill from "../component/Skill";
import Education from "../component/Education";
import Projects from "../component/Projects";
import LoadingEffect from "../component/LoadingEffect";

const Home = () => {
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

    const sidebarVariants = {
        hidden: { x: -200, opacity: 0 },
        visible: { x: 0, opacity: 1, transition: { duration: 0.9, ease: "easeOut" } },
    };

    const contentVariants = {
        hidden: { x: 200, opacity: 0 },
        visible: { x: 0, opacity: 1, transition: { duration: 0.9, ease: "easeOut" } },
    };

    return (
        <div className="bg-dark min-h-screen flex flex-col lg:flex-row gap-6 lg:gap-8 py-6 lg:py-10 px-6 md:px-10 lg:px-20 relative">

            {loading && (
                <LoadingEffect />
            )}

            <motion.div
                variants={sidebarVariants}
                initial="hidden"
                animate={loading ? "hidden" : "visible"}
            >
                <Sidebar />
            </motion.div>

            <motion.div
                variants={contentVariants}
                initial="hidden"
                animate={loading ? "hidden" : "visible"}
                className="border-gray-700 border-2 w-full rounded-xl p-4 sm:p-6 md:p-8 text-white"
            >
                <Navbar />
                <About />
                <Skill />
                <Education />
                {<Projects />}
            </motion.div>
        </div>
    );
};

export default Home;
