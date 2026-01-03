import { NavLink } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { GiSkills } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import { GoProjectRoadmap } from "react-icons/go";
const Sidebar = () => {
  const linkClass =
    " flex items-center gap-2 justify-center px-2 md:px-4 md:justify-start md py-2 rounded-lg text-gray-200 hover:bg-yellow-500  hover:text-gray-100 transition border-yellow-500 border-2 font-medium";

  return (
    <div className="w-fit lg:w-64 min-h-screen bg-dark border-r border-gray-700 p-4">
      <h2 className="text-xl font-bold text-yellow-500 mb-8 flex flex-col md:flex-row font-sans  md:gap-2 ml-2">
        <span>Admin</span> <span>Panel</span>
      </h2>

      <nav className="space-y-2">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            `flex items-center justify-center md:justify-start gap-3 px-4 py-2.5 rounded-lg transition-all
       ${isActive
              ? "bg-primary text-dark font-semibold"
              : "text-gray-400 hover:bg-gray-800 hover:text-white border-2 border-yellow-500"}`
          }
        >
          <MdDashboard className="text-xl" />
          <span className="hidden md:block">Dashboard</span>
        </NavLink>

        <NavLink
          to="/admin/profile"
          className={({ isActive }) =>
            `flex items-center justify-center md:justify-start gap-3 px-4 py-2.5 rounded-lg transition-all
       ${isActive
              ? "bg-primary text-dark font-semibold"
              : "text-gray-400 hover:bg-gray-800 hover:text-white  border-2 border-yellow-500"}`
          }
        >
          <CgProfile className="text-xl" />
          <span className="hidden md:block">Profile</span>
        </NavLink>

        <NavLink
          to="/admin/skills"
          className={({ isActive }) =>
            `flex items-center justify-center md:justify-start gap-3 px-4 py-2.5 rounded-lg transition-all
       ${isActive
              ? "bg-primary text-dark font-semibold"
              : "text-gray-400 hover:bg-gray-800 hover:text-white  border-2 border-yellow-500"}`
          }
        >
          <GiSkills className="text-xl" />
          <span className="hidden md:block">Skills</span>
        </NavLink>

        <NavLink
          to="/admin/projects"
          className={({ isActive }) =>
            `flex items-center justify-center md:justify-start gap-3 px-4 py-2.5 rounded-lg transition-all
       ${isActive
              ? "bg-primary text-dark font-semibold"
              : "text-gray-400 hover:bg-gray-800 hover:text-white  border-2 border-yellow-500"}`
          }
        >
          <GoProjectRoadmap className="text-xl" />
          <span className="hidden md:block">Projects</span>
        </NavLink>
      </nav>

    </div>
  );
};

export default Sidebar;
