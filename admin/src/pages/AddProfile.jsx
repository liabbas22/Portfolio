import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AdminTitle from "../components/AdminTitle";
import { createProfileAPI, updateProfileAPI } from "../services/api";
import { toast } from "react-toastify";

const AddProfile = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const editData = location.state || null;

    const [formData, setFormData] = useState({
        name: "",
        role: "",
        email: "",
        phone: "",
        location: "",
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (editData) {
            setFormData({
                name: editData.name || "",
                role: editData.role || "",
                email: editData.email || "",
                phone: editData.phone || "",
                location: editData.location || "",
            });
            setPreview(editData.profileImage || null);
        }
    }, [editData]);

    useEffect(() => {
        return () => {
            if (preview && preview.startsWith("blob:")) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            Object.entries(formData).forEach(([key, value]) => {
                data.append(key, value);
            });
            if (image) data.append("profileImage", image);

            if (editData) {
                await updateProfileAPI(data);
                toast.success("Profile updated successfully");
            } else {
                await createProfileAPI(data);
                toast.success("Profile created successfully");
            }

            navigate("/admin/profile");
        } catch (error) {
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <AdminTitle title={editData ? "Edit Profile" : "Add Profile"} />

            <form
                onSubmit={handleSubmit}
                className="bg-dark border border-gray-700 rounded-xl p-6 grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
                <div className="space-y-4">
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        required
                        className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2 text-gray-200 focus:border-primary outline-none"
                    />

                    <input
                        type="text"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        placeholder="Role"
                        required
                        className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2 text-gray-200 focus:border-primary outline-none"
                    />

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        required
                        className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2 text-gray-200 focus:border-primary outline-none"
                    />

                    <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone"
                        className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2 text-gray-200 focus:border-primary outline-none"
                        required />

                    <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Location"
                        className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2 text-gray-200 focus:border-primary outline-none"
                        required />

                </div>

                <div className="space-y-3 flex flex-col">
                    <label className="text-sm text-gray-400">Profile Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="text-sm text-gray-400"
                    />

                    {preview && (
                        <img
                            src={preview}
                            alt="Preview"
                            className="w-32 h-32 rounded-full object-cover border-2 border-primary"
                        />
                    )}
                </div>

                <div className="lg:col-span-2 flex justify-end gap-3 pt-4 border-t border-gray-700">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="px-4 py-2 rounded-lg border border-gray-500 text-gray-300 hover:bg-gray-700 transition font-semibold text-sm"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-2 rounded-lg bg-primary text-dark font-semibold hover:bg-yellow-500 transition text-sm disabled:opacity-60"
                    >
                        {loading ? "Saving..." : "Save"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddProfile;
