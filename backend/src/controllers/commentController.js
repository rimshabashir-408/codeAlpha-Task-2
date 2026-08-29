import mongoose from "mongoose";

import Comment from "../models/Comment.js";
import Task from "../models/Task.js";
import Project from "../models/Project.js";


// ==================================================
// Helper: Check User Access to Project
// ==================================================

const hasProjectAccess = (project, userId) => {

    if (!project || !userId) {
        return false;
    }

    const userIdString = userId.toString();

    const ownerId = project.owner
        ? project.owner.toString()
        : "";

    const isOwner =
        ownerId === userIdString;

    const isMember =
        Array.isArray(project.members) &&
        project.members.some(
            (member) =>
                member.toString() === userIdString
        );

    return isOwner || isMember;
};


// ==================================================
// Helper: Get Task + Project
// ==================================================

const getTaskWithProject = async (taskId) => {

    const task = await Task.findById(taskId);

    if (!task) {
        return {
            task: null,
            project: null,
        };
    }

    const project = await Project.findById(
        task.project
    );

    return {
        task,
        project,
    };
};


// ==================================================
// CREATE COMMENT
// POST /api/tasks/:taskId/comments
// ==================================================

export const createComment = async (req, res) => {

    try {

        const { taskId } = req.params;
        const { text } = req.body;

        const userId = req.user.userId;


        // ========================================
        // Validate Task ID
        // ========================================

        if (
            !mongoose.Types.ObjectId.isValid(taskId)
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid task ID",
            });

        }


        // ========================================
        // Validate Text
        // ========================================

        if (
            typeof text !== "string" ||
            !text.trim()
        ) {

            return res.status(400).json({
                success: false,
                message: "Comment text is required",
            });

        }


        // ========================================
        // Find Task + Project
        // ========================================

        const {
            task,
            project,
        } = await getTaskWithProject(taskId);


        if (!task) {

            return res.status(404).json({
                success: false,
                message: "Task not found",
            });

        }


        if (!project) {

            return res.status(404).json({
                success: false,
                message: "Project not found",
            });

        }


        // ========================================
        // Authorization
        // ========================================

        const hasAccess =
            hasProjectAccess(
                project,
                userId
            );


        if (!hasAccess) {

            return res.status(403).json({
                success: false,
                message:
                    "You are not authorized to comment on this task",
            });

        }


        // ========================================
        // Create Comment
        // ========================================

        const comment = await Comment.create({

            text: text.trim(),

            task: taskId,

            author: userId,

        });


        // ========================================
        // Populate Author
        // ========================================

        await comment.populate(
            "author",
            "name email"
        );

// ========================================
// Real-Time Comment Created Event
// ========================================

const io = req.app.get("io");

if (io) {

    io.to(`project-${project._id}`).emit(
        "comment-created",
        {
            comment,
            taskId: taskId.toString(),
        }
    );

    // Notification
    io.to(`project-${project._id}`).emit(
        "notification",
        {
            type: "comment",
            message: `${comment.author?.name || "A user"} added a comment`,
            taskId: taskId.toString(),
        }
    );
}
        // ========================================
        // Response
        // ========================================

        return res.status(201).json({

            success: true,

            message:
                "Comment created successfully",

            comment,

        });

    } catch (error) {

        console.error(
            "Create comment error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error",

        });

    }
};


// ==================================================
// GET COMMENTS FOR TASK
// GET /api/tasks/:taskId/comments
// ==================================================

export const getComments = async (req, res) => {

    try {

        const { taskId } = req.params;

        const userId = req.user.userId;


        // ========================================
        // Validate Task ID
        // ========================================

        if (
            !mongoose.Types.ObjectId.isValid(taskId)
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid task ID",
            });

        }


        // ========================================
        // Find Task + Project
        // ========================================

        const {
            task,
            project,
        } = await getTaskWithProject(taskId);


        if (!task) {

            return res.status(404).json({
                success: false,
                message: "Task not found",
            });

        }


        if (!project) {

            return res.status(404).json({
                success: false,
                message: "Project not found",
            });

        }


        // ========================================
        // Authorization
        // ========================================

        const hasAccess =
            hasProjectAccess(
                project,
                userId
            );


        if (!hasAccess) {

            return res.status(403).json({
                success: false,
                message:
                    "You are not authorized to view comments for this task",
            });

        }


        // ========================================
        // Get Comments
        // ========================================

        const comments = await Comment.find({
            task: taskId,
        })
            .populate(
                "author",
                "name email"
            )
            .sort({
                createdAt: 1,
            });


        // ========================================
        // Response
        // ========================================

        return res.status(200).json({

            success: true,

            count: comments.length,

            comments,

        });

    } catch (error) {

        console.error(
            "Get comments error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error",

        });

    }
};


// ==================================================
// GET SINGLE COMMENT
// GET /api/comments/:id
// ==================================================

export const getCommentById = async (req, res) => {

    try {

        const { id } = req.params;

        const userId = req.user.userId;


        // ========================================
        // Validate Comment ID
        // ========================================

        if (
            !mongoose.Types.ObjectId.isValid(id)
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid comment ID",
            });

        }


        // ========================================
        // Find Comment
        // ========================================

        const comment = await Comment.findById(id)
            .populate(
                "author",
                "name email"
            );


        if (!comment) {

            return res.status(404).json({
                success: false,
                message: "Comment not found",
            });

        }


        // ========================================
        // Find Task + Project
        // ========================================

        const {
            task,
            project,
        } = await getTaskWithProject(
            comment.task
        );


        if (!task) {

            return res.status(404).json({
                success: false,
                message: "Task not found",
            });

        }


        if (!project) {

            return res.status(404).json({
                success: false,
                message: "Project not found",
            });

        }


        // ========================================
        // Authorization
        // ========================================

        const hasAccess =
            hasProjectAccess(
                project,
                userId
            );


        if (!hasAccess) {

            return res.status(403).json({
                success: false,
                message:
                    "You are not authorized to view this comment",
            });

        }


        // ========================================
        // Response
        // ========================================

        return res.status(200).json({

            success: true,

            comment,

        });

    } catch (error) {

        console.error(
            "Get comment error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error",

        });

    }
};


// ==================================================
// UPDATE COMMENT
// PUT /api/comments/:id
// ==================================================

export const updateComment = async (req, res) => {

    try {

        const { id } = req.params;
        const { text } = req.body;

        const userId = req.user.userId;


        // ========================================
        // Validate Comment ID
        // ========================================

        if (
            !mongoose.Types.ObjectId.isValid(id)
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid comment ID",
            });

        }


        // ========================================
        // Validate Text
        // ========================================

        if (
            typeof text !== "string" ||
            !text.trim()
        ) {

            return res.status(400).json({
                success: false,
                message: "Comment text is required",
            });

        }


        // ========================================
        // Find Comment
        // ========================================

        const comment =
            await Comment.findById(id);


        if (!comment) {

            return res.status(404).json({
                success: false,
                message: "Comment not found",
            });

        }


        // ========================================
        // Find Task + Project
        // ========================================

        const {
            task,
            project,
        } = await getTaskWithProject(
            comment.task
        );


        if (!task) {

            return res.status(404).json({
                success: false,
                message: "Task not found",
            });

        }


        if (!project) {

            return res.status(404).json({
                success: false,
                message: "Project not found",
            });

        }


        // ========================================
        // Project Authorization
        // ========================================

        const hasAccess =
            hasProjectAccess(
                project,
                userId
            );


        if (!hasAccess) {

            return res.status(403).json({
                success: false,
                message:
                    "You are not authorized to update this comment",
            });

        }


        // ========================================
        // Comment Ownership
        // ========================================

        if (
            comment.author.toString() !==
            userId.toString()
        ) {

            return res.status(403).json({
                success: false,
                message:
                    "You can only edit your own comments",
            });

        }


        // ========================================
        // Update Comment
        // ========================================

        comment.text = text.trim();

        await comment.save();


        // ========================================
        // Populate Author
        // ========================================

        await comment.populate(
            "author",
            "name email"
        );

// ========================================
// Real-Time Comment Updated Event
// ========================================

const io = req.app.get("io");

if (io) {

    io.to(`project-${project._id}`).emit(
        "comment-updated",
        {
            comment,
            taskId: comment.task.toString(),
        }
    );
}
        // ========================================
        // Response
        // ========================================

        return res.status(200).json({

            success: true,

            message:
                "Comment updated successfully",

            comment,

        });

    } catch (error) {

        console.error(
            "Update comment error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error",

        });

    }
};


// ==================================================
// DELETE COMMENT
// DELETE /api/comments/:id
// ==================================================

export const deleteComment = async (req, res) => {

    try {

        const { id } = req.params;

        const userId = req.user.userId;


        // ========================================
        // Validate Comment ID
        // ========================================

        if (
            !mongoose.Types.ObjectId.isValid(id)
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid comment ID",
            });

        }

const taskId = comment.task;
        // ========================================
        // Find Comment
        // ========================================

        const comment =
            await Comment.findById(id);
// ========================================
// Real-Time Comment Deleted Event
// ========================================

const io = req.app.get("io");

if (io) {

    io.to(`project-${project.project?._id || project._id}`).emit(
        "comment-deleted",
        {
            commentId: id,
            taskId: taskId.toString(),
        }
    );
}

        if (!comment) {

            return res.status(404).json({
                success: false,
                message: "Comment not found",
            });

        }


        // ========================================
        // Find Task + Project
        // ========================================

        const {
            task,
            project,
        } = await getTaskWithProject(
            comment.task
        );


        if (!task) {

            return res.status(404).json({
                success: false,
                message: "Task not found",
            });

        }


        if (!project) {

            return res.status(404).json({
                success: false,
                message: "Project not found",
            });

        }


        // ========================================
        // Project Authorization
        // ========================================

        const hasAccess =
            hasProjectAccess(
                project,
                userId
            );


        if (!hasAccess) {

            return res.status(403).json({
                success: false,
                message:
                    "You are not authorized to delete this comment",
            });

        }


        // ========================================
        // Comment Ownership
        // ========================================

        if (
            comment.author.toString() !==
            userId.toString()
        ) {

            return res.status(403).json({
                success: false,
                message:
                    "You can only delete your own comments",
            });

        }


        // ========================================
        // Delete Comment
        // ========================================

        await Comment.findByIdAndDelete(id);


        // ========================================
        // Response
        // ========================================

        return res.status(200).json({

            success: true,

            message:
                "Comment deleted successfully",

        });

    } catch (error) {

        console.error(
            "Delete comment error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error",

        });

    }
};