import mongoose from "mongoose";


// ========================================
// Project Schema
// ========================================

const projectSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            trim: true,
            default: "",
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        members: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],
    },
    {
        timestamps: true,
    }
);


// ========================================
// Project Model
// ========================================

const Project = mongoose.model("Project", projectSchema);


// ========================================
// Export
// ========================================

export default Project;