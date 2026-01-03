import React, { useEffect, useState } from "react";
import AdminTitle from "../components/AdminTitle";
import { getProjectsApi, deleteProjectApi } from "../services/api";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Projects = () => {
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await getProjectsApi();
      setProjects(res?.data?.data || []);
      console.log("Profile", res);

    } catch (error) {
      toast.error("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    toast.info(
      <div className="flex flex-col gap-3">
        <span className="text-dark">Are you sure you want to delete this project?</span>
        <div className="flex gap-3">
          <button
            onClick={async () => {
              try {
                await deleteProjectApi(id);
                toast.dismiss();
                toast.success("Project deleted successfully");
                setProjects((prev) => prev.filter((p) => p._id !== id));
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
        <AdminTitle title="Projects" />
        <Link
          to="/admin/add-project"
          className="text-sm md:text-md px-4 py-1.5 rounded-lg border border-primary text-primary
          hover:bg-primary hover:text-dark transition-all font-semibold mt-[5px]"
        >
          Add Project
        </Link>
      </div>

      {loading && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
          <div className="w-10 h-10 border-4 border-yellow-500 border-t-white rounded-full animate-spin"></div>
        </div>
      )}

      {!loading && projects.length === 0 && <p className="text-gray-400">No projects found</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {projects?.map((project) => (
          <div
            key={project._id}
            className="flex flex-col gap-2 border border-gray-700 rounded-lg p-4 bg-dark hover:border-primary transition"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-40 object-cover rounded-lg"
            />
            <h3 className="text-lg font-semibold text-gray-200">{project.title}</h3>
            <p className="text-sm text-gray-400">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags?.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-primary text-dark px-2 py-1 rounded-md"
                >
                  {tag.replace(/['"]+/g, "")}
                </span>
              ))}
            </div>
            <div className="flex gap-2 mt-2">
              <Link
                to={`/admin/add-project`}
                state={project}
                className="flex-1 text-xs px-2 py-1 rounded-md border border-primary text-primary
                hover:bg-primary hover:text-dark transition text-center"
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(project._id)}
                className="flex-1 text-xs px-2 py-1 rounded-md border border-red-500 text-red-500
                hover:bg-red-500 hover:text-dark transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
