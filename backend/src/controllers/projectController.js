import mongoose from "mongoose";
import Project from "../models/Project.js";
import User from "../models/User.js";


// ==================================================
// CREATE PROJECT
// POST /api/projects
// ==================================================

export const createProject = async (req, res) => {
    try {
        const { name, description } = req.body;

        // Check required field
        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Project name is required",
            });
        }

        // Create project
        const project = await Project.create({
            name: name.trim(),
            description: description ? description.trim() : "",
            owner: req.user.userId,
            members: [],
        });

        // Populate owner information
        await project.populate("owner", "name email");

        return res.status(201).json({
            success: true,
            message: "Project created successfully",
            project,
        });

    } catch (error) {
        console.error("Create project error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};


// ==================================================
// GET ALL USER PROJECTS
// GET /api/projects
// ==================================================

export const getProjects = async (req, res) => {
    try {
        const userId = req.user.userId;

        const projects = await Project.find({
            $or: [
                { owner: userId },
                { members: userId },
            ],
        })
            .populate("owner", "name email")
            .populate("members", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: projects.length,
            projects,
        });

    } catch (error) {
        console.error("Get projects error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};


// ========================================
// Get Single Project
// ========================================

export const getProjectById = async (req, res) => {
    try {
        const { id } = req.params;

        const project = await Project.findById(id)
            .populate("owner", "name email")
            .populate("members", "name email");

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        // Check authorization
        const currentUserId = req.user.userId;

        const isOwner =
            project.owner._id.toString() === currentUserId;

        const isMember = project.members.some(
            (member) => member._id.toString() === currentUserId
        );

        if (!isOwner && !isMember) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to access this project",
            });
        }

        return res.status(200).json({
            success: true,
            project,
        });

    } catch (error) {
        console.error("Get project error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

// ==================================================
// UPDATE PROJECT
// PUT /api/projects/:id
// ==================================================

export const updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        // Validate MongoDB ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID",
            });
        }

        // Find project
        const project = await Project.findById(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        const userId = req.user.userId.toString();

        // Only owner can update
        if (project.owner.toString() !== userId) {
            return res.status(403).json({
                success: false,
                message: "Only the project owner can update this project",
            });
        }

        // Validate name if provided
        if (name !== undefined && !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Project name cannot be empty",
            });
        }

        // Update fields
        if (name !== undefined) {
            project.name = name.trim();
        }

        if (description !== undefined) {
            project.description = description.trim();
        }

        await project.save();

        // Populate references
        await project.populate("owner", "name email");
        await project.populate("members", "name email");

        return res.status(200).json({
            success: true,
            message: "Project updated successfully",
            project,
        });

    } catch (error) {
        console.error("Update project error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};


// ==================================================
// DELETE PROJECT
// DELETE /api/projects/:id
// ==================================================

export const deleteProject = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID",
            });
        }

        // Find project
        const project = await Project.findById(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        const userId = req.user.userId.toString();

        // Only owner can delete
        if (project.owner.toString() !== userId) {
            return res.status(403).json({
                success: false,
                message: "Only the project owner can delete this project",
            });
        }

        await Project.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Project deleted successfully",
        });

    } catch (error) {
        console.error("Delete project error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

// ==================================================
// ADD PROJECT MEMBER
// POST /api/projects/:id/members
// ==================================================

export const addProjectMember = async (req, res) => {
    try {
        const { id } = req.params;
        const { userId } = req.body;

        // Validate project ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID",
            });
        }

        // Validate user ID
        if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                success: false,
                message: "Valid user ID is required",
            });
        }

        // Find project
        const project = await Project.findById(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        const currentUserId = req.user.userId.toString();

        // Only owner can add members
        if (project.owner.toString() !== currentUserId) {
            return res.status(403).json({
                success: false,
                message: "Only the project owner can add members",
            });
        }

        // Owner cannot be added as member
        if (project.owner.toString() === userId.toString()) {
            return res.status(400).json({
                success: false,
                message: "Project owner is already the owner",
            });
        }

        // Check if user exists
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // Check duplicate membership
        const alreadyMember = project.members.some(
            (member) => member.toString() === userId.toString()
        );

        if (alreadyMember) {
            return res.status(409).json({
                success: false,
                message: "User is already a project member",
            });
        }

        // Add member
        project.members.push(userId);

        await project.save();

        // Return populated project
        await project.populate("owner", "name email");
        await project.populate("members", "name email");

        return res.status(200).json({
            success: true,
            message: "Project member added successfully",
            project,
        });

    } catch (error) {
        console.error("Add project member error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};



// ==================================================
// REMOVE PROJECT MEMBER
// DELETE /api/projects/:id/members/:userId
// ==================================================

export const removeProjectMember = async (req, res) => {
    try {
        const { id, userId } = req.params;

        // Validate project ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID",
            });
        }

        // Validate user ID
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID",
            });
        }

        // Find project
        const project = await Project.findById(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        const currentUserId = req.user.userId.toString();

        // Only owner can remove members
        if (project.owner.toString() !== currentUserId) {
            return res.status(403).json({
                success: false,
                message: "Only the project owner can remove members",
            });
        }

        // Find member
        const memberIndex = project.members.findIndex(
            (member) => member.toString() === userId.toString()
        );

        if (memberIndex === -1) {
            return res.status(404).json({
                success: false,
                message: "User is not a member of this project",
            });
        }

        // Remove member
        project.members.splice(memberIndex, 1);

        await project.save();

        // Populate response
        await project.populate("owner", "name email");
        await project.populate("members", "name email");

        return res.status(200).json({
            success: true,
            message: "Project member removed successfully",
            project,
        });

    } catch (error) {
        console.error("Remove project member error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};


