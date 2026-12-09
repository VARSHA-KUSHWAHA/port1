import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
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
            default: "",
        },

        liveLink: {
            type: String,
            default: "",
        },

        githubLink: {
            type: String,
            default: "",
        },

        technologies: {
            type: [String],
            default: [],
        },
    },
    {
        timestamps: true,
    }
);

const Project =
    mongoose.models.Project ||
    mongoose.model("Project", ProjectSchema);

export default Project;