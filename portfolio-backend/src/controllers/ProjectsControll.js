import ProjectModel from "../models/projectsModel.js";

export const createProject = async (req, res) => {
    try {
        let imageUrl = "";
        if (req.file) {
            imageUrl = req.file.path;
        }

        const tags =
            typeof req.body.tags === "string"
                ? req.body.tags
                    .split(",")
                    .map(t => t.trim())
                    .filter(Boolean)
                : [];

        const project = await ProjectModel.create({
            title: req.body.title,
            description: req.body.description,
            image: imageUrl,
            tags,
            liveUrl: req.body.liveUrl,
        });

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

export const getProject = async (req, res) => {
    try {
        const projects = await ProjectModel.find().sort({ _id: -1 });

        res.status(200).json({
            success: true,
            data: projects,
            message: "Projects fetched successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch projects",
            error: error.message,
        });
    }
};
export const updateProject = async (req, res) => {
    try {
        const { id } = req.params;

        const tags =
            typeof req.body.tags === "string"
                ? req.body.tags
                    .split(",")
                    .map(t => t.trim())
                    .filter(Boolean)
                : [];

        const updatedProject = await ProjectModel.findByIdAndUpdate(
            id,
            {
                title: req.body.title,
                description: req.body.description,
                liveUrl: req.body.liveUrl,
                tags,
                ...(req.file && { image: req.file.path }),
            },
            { new: true, runValidators: true }
        );

        if (!updatedProject) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: updatedProject,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

export const deleteProject = async (req, res) => {
    try {
        const id = req.params.id
        const deleteProject = await ProjectModel.findByIdAndDelete(id);
        if (!deleteProject) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }
        res.status(201).json({ success: true, message: "Project deleted successfully" })
    } catch (error) {
        res.status(400).json({ success: false, message: "Invalid ID" })
    }
}
export const getProjectById = async (req, res) => {
    try {
        const project = await ProjectModel.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        res.status(200).json({
            success: true,
            data: project,
            message: "Get Single Project Successfully"
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid ID",
        });
    }
};
