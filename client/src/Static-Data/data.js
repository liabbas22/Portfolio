import { FaHtml5 } from "react-icons/fa";
import { FaCss3 } from "react-icons/fa";
import { FaJs } from "react-icons/fa";
import { FaReact } from "react-icons/fa6";
import { IoMdGitMerge } from "react-icons/io";
import { SiTypescript } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { TbBrandMongodb } from "react-icons/tb";
import { FaNode } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { BsFiletypeScss } from "react-icons/bs";
import { RiNextjsLine } from "react-icons/ri";
import assets from "../assets/assets";
const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
];

const aboutText =
  [{ p: "I am a passionate and detail-oriented Frontend Developer with expertise in creating responsive, user-friendly, and visually appealing web applications. Skilled in JavaScript, HTML5, CSS3, and the MERN stack, I take pride in delivering high-quality work that meets both client and user expectations." },
  {
    p: "Throughout my previous projects, I have successfully built dynamic web applications using React, Node.js, Express, MongoDB, and Tailwind CSS with seamless version control and collaboration through GitHub. My focus is always on writing clean, maintainable code while implementing modern web development best practices to ensure optimal performance and scalability."
  },
  { p: "I enjoy transforming ideas into fully functional digital experiences and am always eager to learn new technologies that enhance the user experience." },
  ];

const skills = [{ icon: <FaHtml5 />, text: 'HTML5' },
{ icon: <FaCss3 />, text: 'CSS' },
{ icon: <RiTailwindCssFill />, text: 'Tailwind Css' },
{ icon: <BsFiletypeScss />, text: 'Scss' },
{ icon: <FaJs />, text: 'Javascript' },
{ icon: <FaReact />, text: 'React' },
{ icon: <IoMdGitMerge />, text: 'Git & Github' },
{ icon: <SiTypescript />, text: 'Typescript' },
{ icon: <SiExpress />, text: 'Express' },
{ icon: <TbBrandMongodb />, text: 'Mongodb' },
{ icon: <FaNode />, text: 'Node js' },
{ icon: <RiNextjsLine />, text: 'Next js' },

]
const EducationData = [
  {
    year: "2022–2025",
    degree: "Bachelor of Science in Computer Science (BSCS)",
    institute: "University of Sindh, Campus Thatta",
    marks: "CGPA: 3.68",
    description:
      "Studied Algorithms, DBMS, Computer Networks, and Operating Systems.",
  },
  {
    year: "2019–2021",
    degree: "Intermediate in Engineering (FSc)",
    institute: "The Concept College System, Makli, District Thatta",
    marks: "Percentage: 91.82%",
    description:
      "Strong foundation in mathematics, physics, and problem-solving.",
  },
];
const portfolioData = [
  {
    id: 1,
    title: "Pure Plant E-Commerce Website",
    des: "A full-stack e-commerce platform for plant products with user authentication, cart, and order management.",
    img: assets.img1,
    tag: ["React", "MongoDB", "Express.js", "Node.js", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "Online Plant Store Frontend",
    des: "A responsive frontend design for an online plant store focusing on UI and user experience.",
    img: assets.img3,
    tag: ["React", "Tailwind CSS", "Responsive Design"],
  },
  {
    id: 3,
    title: "Green Shop Admin Dashboard",
    des: "An admin dashboard to manage products, categories, and orders efficiently.",
    img: assets.img2,
    tag: ["React", "REST API", "Dashboard UI"],
  },
  {
    id: 4,
    title: "Plant Product Landing Page",
    des: "A modern landing page designed to showcase plant products and promotional offers.",
    img: assets.img1,
    tag: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 5,
    title: "Eco Plant Store UI",
    des: "A clean and minimal user interface design for an eco-friendly plant shopping platform.",
    img: assets.img3,
    tag: ["React", "Tailwind CSS", "UI Design"],
  },
  {
    id: 6,
    title: "Nursery Management System",
    des: "A web-based system for managing nursery inventory and product listings.",
    img: assets.img2,
    tag: ["Node.js", "Express.js", "MongoDB"],
  },
];



export { aboutText, navItems, skills, EducationData, portfolioData };
