import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AdminTitle from "../components/AdminTitle";
import { createProjectApi, updateProjectApi, getSkillApi } from "../services/api";
import { toast } from "react-toastify";

const AddProject = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const project = location.state || null;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]); // ← multi-select
  const [liveUrl, setLiveUrl] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSkills();

    if (project) {
      setTitle(project.title || "");
      setDescription(project.description || "");
      setLiveUrl(project.liveUrl || "");
      setPreview(project.image || "");
      if (Array.isArray(project.tags)) setSelectedSkills(project.tags);
    }
  }, [project]);

  const loadSkills = async () => {
    try {
      const res = await getSkillApi();
      setSkills(res?.skills || []);
    } catch (error) {
      console.error("Failed to load skills", error);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSkillChange = (skillName) => {
    setSelectedSkills((prev) =>
      prev.includes(skillName)
        ? prev.filter((s) => s !== skillName)
        : [...prev, skillName]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedSkills.length) {
      toast.error("Please select at least one skill");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("tags", selectedSkills.join(","));
      formData.append("liveUrl", liveUrl);

      if (imageFile) formData.append("image", imageFile);

      if (project?._id) {
        await updateProjectApi(project._id, formData);
        toast.success("Project updated successfully");
      } else {
        if (!imageFile) {
          toast.error("Image is required");
          return;
        }
        await createProjectApi(formData);
        toast.success("Project created successfully");
      }

      navigate("/admin/projects");
    } catch (error) {
      console.error(error);
      toast.error("Project save failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdminTitle title={project ? "Edit Project" : "Add Project"} />

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl bg-dark border border-gray-700 rounded-xl p-6 space-y-5"
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Project Title"
          className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2 text-gray-200"
          required
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Project Description"
          rows={4}
          className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2 text-gray-200"
          required
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="text-gray-300"
        />

        {preview && (
          <div className="h-56 border border-gray-700 rounded-lg overflow-hidden bg-black">
            <img src={preview} className="w-full h-full object-contain" />
          </div>
        )}

        {/* Skill Multi-Select */}
        <div className="bg-dark border border-gray-700 rounded-lg px-4 py-2 text-gray-200">
          <label className="block mb-2 font-medium text-gray-300">
            Select Skills
          </label>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <button
                type="button"
                key={skill._id}
                onClick={() => handleSkillChange(skill.name)}
                className={`px-3 py-1 rounded-full border ${
                  selectedSkills.includes(skill.name)
                    ? "bg-yellow-500 border-yellow-500 text-black"
                    : "border-gray-500 text-gray-200"
                } transition`}
              >
                {skill.name}
              </button>
            ))}
          </div>
        </div>

        <input
          value={liveUrl}
          onChange={(e) => setLiveUrl(e.target.value)}
          placeholder="Live URL"
          className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2 text-gray-200"
          required
        />

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2 border border-gray-500 rounded-lg text-gray-300"
          >
            Cancel
          </button>

          <button
            disabled={loading}
            className="px-6 py-2 bg-primary text-dark rounded-lg font-semibold"
          >
            {loading
              ? "Saving..."
              : project
              ? "Update Project"
              : "Add Project"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProject;
