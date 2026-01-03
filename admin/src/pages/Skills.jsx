import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminTitle from "../components/AdminTitle";
import { getSkillApi, deleteSkillApi } from "../services/api.js";
import { toast } from "react-toastify";

import * as FaIcons from "react-icons/fa";
import * as RiIcons from "react-icons/ri";
import * as SiIcons from "react-icons/si";
import * as IoIcons from "react-icons/io";
import * as BsIcons from "react-icons/bs";
import * as TbIcons from "react-icons/tb";
import * as DiIcons from "react-icons/di"; 

const allIcons = { ...FaIcons, ...RiIcons, ...SiIcons, ...IoIcons, ...BsIcons, ...TbIcons, ...DiIcons };

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const res = await getSkillApi();
      setSkills(res?.skills || []);
    } catch {
      toast.error("Failed to load skills");
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = (id) => {
    toast.info(
      <div className="flex flex-col gap-3">
        <span className="text-gray-700 font-sans font-medium">Are you sure you want to delete this skill?</span>
        <div className="flex gap-3">
          <button
            onClick={async () => {
              try {
                await deleteSkillApi(id);
                toast.dismiss();
                toast.success("Skill deleted successfully");
                setSkills((prev) => prev.filter((s) => s._id !== id));
              } catch {
                toast.error("Delete failed");
              }
            }}
            className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-500"
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss()}
            className="bg-gray-400 text-white px-3 py-1 rounded-md hover:bg-gray-500"
          >
            No
          </button>
        </div>
      </div>,
      { autoClose: false }
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <AdminTitle title="Skills" />
        <Link
          to="/admin/add-skill"
          className="text-sm md:text-md px-4 py-1.5 rounded-lg border border-primary text-primary
          hover:bg-primary hover:text-dark transition-all font-semibold mt-1"
        >
          Add Skill
        </Link>
      </div>

      {loading && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
          <div className="w-10 h-10 border-4 border-yellow-500 border-t-white rounded-full animate-spin"></div>
        </div>
      )}

      {!loading && skills.length === 0 && <p className="text-gray-400">No skills found</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {skills?.map((skill) => {
          const Icon = allIcons[skill.icon?.trim()] || null;

          return (
            <div
              key={skill._id}
              className="flex flex-col items-center justify-between gap-4 p-4
              border border-gray-700 rounded-lg bg-dark hover:border-primary transition"
            >
              <div className="flex flex-col items-center gap-2">
                {Icon ? (
                  <Icon className="text-5xl text-primary" />
                ) : (
                  <span className="text-gray-500 text-sm">No Icon</span>
                )}
                <span className="font-medium text-gray-200 text-sm text-center">{skill.name}</span>
              </div>

              <div className="flex gap-2 w-full">

                <button
                  onClick={() => confirmDelete(skill._id)}
                  className="flex-1 text-xs px-2 py-1 rounded-md border border-red-500 text-red-500
                  hover:bg-red-500 hover:text-gray-100 transition font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Skills;
