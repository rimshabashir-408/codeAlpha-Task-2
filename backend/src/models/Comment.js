import mongoose from "mongoose";


// ========================================
// Comment Schema
// ========================================

const commentSchema = new mongoose.Schema(
    {
        // ========================================
        // Comment Text
        // ========================================

        text: {
            type: String,
            required: true,
            trim: true,
        },

        // ========================================
        // Task Reference
        // ========================================

        task: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Task",
            required: true,
        },

        // ========================================
        // Comment Author
        // ========================================

        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);


// ========================================
// Comment Model
// ========================================

const Comment = mongoose.model(
    "Comment",
    commentSchema
);


// ========================================
// Export
// ========================================

export default Comment;