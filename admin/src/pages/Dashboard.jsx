import { FaProjectDiagram, FaTools } from "react-icons/fa";
import AdminTitle from "../components/AdminTitle";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getProjectsApi, getSkillApi } from "../services/api";

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    loadProjects();
    loadSkills();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await getProjectsApi();
      setProjects(res?.data?.data || []);
    } catch (error) {
      toast.error("Failed to load projects");
    }
  };

  const loadSkills = async () => {
    try {
      const res = await getSkillApi();
      setSkills(res?.skills || []);
    } catch (error) {
      toast.error("Failed to load skills");
    }
  };

  const stats = [
    {
      title: "Total Projects",
      value: projects.length,
      icon: <FaProjectDiagram />,
    },
    {
      title: "Total Skills",
      value: skills.length,
      icon: <FaTools />,
    },
  ];

  return (
    <div className="space-y-6">
      <AdminTitle title="Dashboard" />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="border border-gray-700 rounded-xl p-6 bg-dark
            flex items-center gap-4 hover:border-primary transition"
          >
            <div className="text-3xl text-primary">{item.icon}</div>

            <div>
              <p className="text-sm text-gray-400">{item.title}</p>
              <h3 className="text-xl font-bold text-gray-100">
                {item.value}
              </h3>
            </div>
          </div>
        ))}
      </div>

      <div className="border border-gray-700 rounded-xl p-6 bg-dark">
        <h3 className="text-lg font-semibold mb-2">Overview</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Welcome to your admin dashboard. From here you can manage projects,
          update skills, and control your portfolio content professionally.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
