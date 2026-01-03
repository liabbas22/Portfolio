import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminTitle from "../components/AdminTitle";
import { createSkillApi } from "../services/api";
import { toast } from "react-toastify";

const AddSkill = () => {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [icon, setIcon] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name || !icon) {
            toast.error("All fields are required");
            return;
        }

        setLoading(true);

        try {
            await createSkillApi({ name, icon });
            toast.success("Skill added successfully");
            navigate("/admin/skills");
        } catch (error) {
            toast.error("Failed to add skill");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <AdminTitle title="Add Skill" />

            <form
                onSubmit={handleSubmit}
                className="max-w-xl bg-dark border border-gray-700 rounded-xl p-6 space-y-5"
            >
                <input
                    type="text"
                    placeholder="Skill Name (React, Node.js)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2
          text-gray-200 focus:outline-none focus:border-primary"
                />

                <input
                    type="text"
                    placeholder="Icon Name (FaReact, SiMongodb)"
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2
          text-gray-200 focus:outline-none focus:border-primary"
                />

                <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="px-4 py-2 rounded-lg border border-gray-500 text-gray-300
            hover:bg-gray-700 transition font-semibold text-sm"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-2 rounded-lg bg-primary text-dark font-semibold
            hover:bg-yellow-500 transition text-sm disabled:opacity-60 hover:text-gray-100"
                    >
                        {loading ? "Saving..." : <p className="flex items-center gap-1">Save <span className="hidden sm:block">Skill</span></p>}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddSkill;
