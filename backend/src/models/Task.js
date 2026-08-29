import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        // ========================================
        // Task Title
        // ========================================

        title: {
            type: String,
            required: true,
            trim: true,
        },

        // ========================================
        // Task Description
        // ========================================

        description: {
            type: String,
            trim: true,
            default: "",
        },

        // ========================================
        // Task Status
        // ========================================

        status: {
            type: String,
            enum: [
                "todo",
                "in-progress",
                "done",
            ],
            default: "todo",
        },

        // ========================================
        // Project
        // ========================================

        project: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            required: true,
        },

        // ========================================
        // Task Creator
        // ========================================

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
      
      },

      // ========================================
// Task Assignee
// ========================================

assignee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null,
},


    },




    
    {
        timestamps: true,
    }
);

const Task = mongoose.model("Task", taskSchema);

export default Task;