import ProfileModel from "../models/portfolioModel.js";

export const createProfile = async (req, res) => {
    try {
        const {
            name,
            role,
            email,
            phone,
            location,
        } = req.body;

        let profileImage = "";
        if (req.file) profileImage = req.file.path;


        const profile = await ProfileModel.create({
            name,
            role,
            email,
            phone,
            location,
            profileImage,
        });

        res.status(201).json({
            success: true,
            message: "Profile created successfully",
            profile,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: '' });
        console.log(error.message);

    }
};
export const getProfile = async (req, res) => {
    try {
        const profile = await ProfileModel.findOne();

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found",
            });
        }

        res.status(200).json({
            success: true,
            profile,
        });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            success: false,
            message: "Failed to fetch profile",
        });
    }
};
export const updateProfile = async (req, res) => {
    try {
        const {
            name,
            role,
            email,
            phone,
            location,
        } = req.body;

        let updateData = {
            name,
            role,
            email,
            phone,
            location,
        };

        if (req.file) {
            updateData.profileImage = req.file.path;
        }

        const updatedProfile = await ProfileModel.findOneAndUpdate(
            {},
            updateData,
            { new: true }
        );

        if (!updatedProfile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            profile: updatedProfile,
        });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            success: false,
            message: "Profile update failed",
        });
    }
};
export const deleteProfile = async (req, res) => {
    try {
        const deletedProfile = await ProfileModel.findOneAndDelete();

        if (!deletedProfile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile deleted successfully",
        });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            success: false,
            message: "Profile deletion failed",
        });
    }
};



