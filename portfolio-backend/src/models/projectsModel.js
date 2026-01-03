import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
        },

        image: {
            type: String,
        },

        tags: {
            type: [String],
            default: [],
        },

        liveUrl: {
            type: String,
        },
    },
    { timestamps: true }
);

const ProjectModel =
    mongoose.models.Project || mongoose.model("Project", projectSchema);

export default ProjectModel;
