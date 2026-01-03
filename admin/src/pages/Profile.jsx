import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminTitle from "../components/AdminTitle";
import { BsGithub } from "react-icons/bs";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { getProfileAPI, deleteProfileAPI } from "../services/api";
import { toast } from "react-toastify";

const Profile = () => {
    const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        loadProfile();
    }, [actionLoading, loading]);

    const loadProfile = async () => {
        try {
            const res = await getProfileAPI();
            setProfileData(res?.data?.profile || null);
        } catch (error) {
            console.log("Failed to load profile");

        } finally {
            setLoading(false);
        }
    };

    const handleDelete = () => {
        toast.info(
            ({ closeToast }) => (
                <div className="flex flex-col gap-3">
                    <span className="text-dark font-medium font-sans">
                        Are you sure you want to delete this profile?
                    </span>

                    <div className="flex justify-end gap-3">
                        <button
                            onClick={async () => {
                                try {
                                    setActionLoading(true);
                                    await deleteProfileAPI();
                                    setProfileData(null);
                                    toast.success("Profile deleted successfully");
                                } catch {
                                    toast.error("Delete failed");
                                } finally {
                                    setActionLoading(false);
                                    closeToast();
                                }
                            }}
                            className="bg-red-600 text-white px-4 py-1.5 rounded-md hover:bg-red-500 transition text-sm font-semibold"
                        >
                            Yes
                        </button>

                        <button
                            onClick={closeToast}
                            className="bg-gray-500 text-white px-4 py-1.5 rounded-md hover:bg-gray-400 transition text-sm font-semibold"
                        >
                            No
                        </button>
                    </div>
                </div>
            ),
            {
                autoClose: false,
                closeOnClick: false,
            }
        );
    };

    if (loading)
        return <p className="text-gray-400 text-center">
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                <div className="w-10 h-10 border-4 border-yellow-500 border-t-white rounded-full animate-spin"></div>
            </div>
        </p>;

    return (
        <div className="space-y-6 relative">
            {actionLoading && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="w-10 h-10 border-4 border-yellow-500 border-t-white rounded-full animate-spin"></div>
                </div>
            )}

            <div className="flex items-center justify-between">
                <AdminTitle title="Profile" />
                <Link
                    to="/admin/add-profile"
                    className="px-4 py-2 mt-1 rounded-lg border border-primary text-primary hover:bg-primary hover:text-dark transition font-semibold text-sm"
                >
                    Add Profile
                </Link>
            </div>

            {!profileData ? (
                <p className="text-gray-400">No profile found</p>
            ) : (
                <div className="border border-gray-700 rounded-xl p-6 bg-dark space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex flex-col items-center text-center gap-4">
                            <img
                                src={profileData.profileImage}
                                alt="Profile"
                                className="w-32 h-32 rounded-full object-cover border-2 border-primary"
                            />

                            <div>
                                <h3 className="text-gray-100 text-xl font-bold font-sans uppercase">{profileData.name}</h3>
                                <p className="text-primary text-sm font-semibold">{profileData.role}</p>
                            </div>

                            <div className="flex gap-4">
                                {profileData.socials?.map((item, i) => {
                                    const Icon = item.icon === "BsGithub" ? BsGithub : null;
                                    return (
                                        <a
                                            key={i}
                                            href={item.link}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-xl text-gray-400 hover:text-primary transition"
                                        >
                                            {Icon && <Icon />}
                                        </a>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="md:col-span-2 space-y-4">
                            <div className="flex items-center gap-3 text-gray-300">
                                <FaEnvelope className="text-primary" />
                                <span>{profileData.email}</span>
                            </div>

                            <div className="flex items-center gap-3 text-gray-300">
                                <FaPhoneAlt className="text-primary" />
                                <span>{profileData.phone}</span>
                            </div>

                            <div className="flex items-center gap-3 text-gray-300">
                                <FaMapMarkerAlt className="text-primary" />
                                <span>{profileData.location}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
                        <Link
                            to="/admin/add-profile"
                            state={profileData}
                            className="px-4 py-2 rounded-lg border border-primary text-primary hover:bg-primary hover:text-dark transition font-semibold text-sm"
                        >
                            Edit
                        </Link>

                        <button
                            onClick={handleDelete}
                            className="px-4 py-2 rounded-lg border border-red-500 text-red-500 hover:bg-red-500 hover:text-dark transition font-semibold text-sm"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;
