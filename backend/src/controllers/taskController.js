import mongoose from "mongoose";
import Task from "../models/Task.js";
import Project from "../models/Project.js";


// ==================================================
// Allowed Task Statuses
// ==================================================

const allowedStatuses = [
    "todo",
    "in-progress",
    "done",
];


// ==================================================
// Helper: Check Project Access
// ==================================================

const hasProjectAccess = (project, userId) => {

    const isOwner =
        project.owner.toString() === userId.toString();

    const isMember =
        project.members.some(
            (member) =>
                member.toString() === userId.toString()
        );

    return {
        isOwner,
        isMember,
        hasAccess: isOwner || isMember,
    };
};


// ==================================================
// Helper: Check Project User
// ==================================================

const isUserInProject = (project, userId) => {

    const isOwner =
        project.owner.toString() === userId.toString();

    const isMember =
        project.members.some(
            (member) =>
                member.toString() === userId.toString()
        );

    return isOwner || isMember;
};


// ==================================================
// Create Task
// POST /api/projects/:projectId/tasks
// ==================================================

export const createTask = async (req, res) => {

    try {

        const { projectId } = req.params;

        const {
            title,
            description,
            status,
            assignee,
        } = req.body;


        // ========================================
        // Validate Project ID
        // ========================================

        if (!mongoose.Types.ObjectId.isValid(projectId)) {

            return res.status(400).json({

                success: false,

                message: "Invalid project ID",

            });

        }


        // ========================================
        // Check Title
        // ========================================

        if (
            !title ||
            typeof title !== "string" ||
            !title.trim()
        ) {

            return res.status(400).json({

                success: false,

                message: "Task title is required",

            });

        }


        // ========================================
        // Validate Status
        // ========================================

        if (
            status !== undefined &&
            !allowedStatuses.includes(status)
        ) {

            return res.status(400).json({

                success: false,

                message: "Invalid task status",

            });

        }


        // ========================================
        // Find Project
        // ========================================

        const project =
            await Project.findById(projectId);


        if (!project) {

            return res.status(404).json({

                success: false,

                message: "Project not found",

            });

        }


        // ========================================
        // Current User
        // ========================================

        const userId = req.user.userId;


        // ========================================
        // Check Project Access
        // ========================================

        const {
            hasAccess,
        } = hasProjectAccess(
            project,
            userId
        );


        if (!hasAccess) {

            return res.status(403).json({

                success: false,

                message:
                    "You are not authorized to create tasks in this project",

            });

        }


        // ========================================
        // Validate Assignee
        // ========================================

        if (assignee) {

            // Check valid ObjectId
            if (
                !mongoose.Types.ObjectId.isValid(
                    assignee
                )
            ) {

                return res.status(400).json({

                    success: false,

                    message: "Invalid assignee ID",

                });

            }


            const isProjectMember =
                isUserInProject(
                    project,
                    assignee
                );


            if (!isProjectMember) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Assignee must belong to this project",

                });

            }

        }


        // ========================================
        // Create Task
        // ========================================

        const task = await Task.create({

            title: title.trim(),

            description:
                description || "",

            status:
                status || "todo",

            project: projectId,

            createdBy: userId,

            assignee:
                assignee || null,

        });


        // ========================================
        // Populate Task
        // ========================================

        await task.populate(
            "assignee",
            "name email"
        );

        await task.populate(
            "createdBy",
            "name email"
        );


        // ========================================
        // Socket.IO Event
        // ========================================

        const io = req.app.get("io");

        if (io) {

            io.to(`project-${projectId}`).emit(
                "task-created",
                task
            );

        }


        // ========================================
        // Response
        // ========================================

        return res.status(201).json({

            success: true,

            message:
                "Task created successfully",

            task,

        });


    } catch (error) {

        console.error(
            "Create task error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error",

        });

    }

};



// ==================================================
// Get All Tasks
// GET /api/projects/:projectId/tasks
// ==================================================

export const getTasks = async (req, res) => {

    try {

        const { projectId } = req.params;


        // ========================================
        // Validate Project ID
        // ========================================

        if (!mongoose.Types.ObjectId.isValid(projectId)) {

            return res.status(400).json({

                success: false,

                message: "Invalid project ID",

            });

        }


        // ========================================
        // Find Project
        // ========================================

        const project =
            await Project.findById(projectId);


        if (!project) {

            return res.status(404).json({

                success: false,

                message: "Project not found",

            });

        }


        // ========================================
        // Current User
        // ========================================

        const userId = req.user.userId;


        // ========================================
        // Authorization
        // ========================================

        const {
            hasAccess,
        } = hasProjectAccess(
            project,
            userId
        );


        if (!hasAccess) {

            return res.status(403).json({

                success: false,

                message:
                    "You are not authorized to view these tasks",

            });

        }


        // ========================================
        // Get Tasks
        // ========================================

        const tasks =
            await Task.find({
                project: projectId,
            })
                .populate(
                    "createdBy",
                    "name email"
                )
                .populate(
                    "assignee",
                    "name email"
                )
                .sort({
                    createdAt: -1,
                });


        // ========================================
        // Response
        // ========================================

        return res.status(200).json({

            success: true,

            tasks,

        });


    } catch (error) {

        console.error(
            "Get tasks error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error",

        });

    }

};



// ==================================================
// Get Single Task
// GET /api/tasks/:id
// ==================================================

export const getTaskById = async (req, res) => {

    try {

        const { id } = req.params;


        // ========================================
        // Validate Task ID
        // ========================================

        if (!mongoose.Types.ObjectId.isValid(id)) {

            return res.status(400).json({

                success: false,

                message: "Invalid task ID",

            });

        }


        // ========================================
        // Find Task
        // ========================================

        const task =
            await Task.findById(id)
                .populate(
                    "createdBy",
                    "name email"
                )
                .populate(
                    "assignee",
                    "name email"
                )
                .populate(
                    "project",
                    "name"
                );


        if (!task) {

            return res.status(404).json({

                success: false,

                message: "Task not found",

            });

        }


        // ========================================
        // Find Project
        // ========================================

        const project =
            await Project.findById(
                task.project._id
            );


        if (!project) {

            return res.status(404).json({

                success: false,

                message: "Project not found",

            });

        }


        // ========================================
        // Current User
        // ========================================

        const userId = req.user.userId;


        // ========================================
        // Authorization
        // ========================================

        const {
            hasAccess,
        } = hasProjectAccess(
            project,
            userId
        );


        if (!hasAccess) {

            return res.status(403).json({

                success: false,

                message:
                    "You are not authorized to view this task",

            });

        }


        // ========================================
        // Response
        // ========================================

        return res.status(200).json({

            success: true,

            task,

        });


    } catch (error) {

        console.error(
            "Get task error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error",

        });

    }

};



// ==================================================
// Update Task
// PUT /api/tasks/:id
// ==================================================

export const updateTask = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            title,
            description,
            status,
            assignee,
        } = req.body;


        // ========================================
        // Validate Task ID
        // ========================================

        if (!mongoose.Types.ObjectId.isValid(id)) {

            return res.status(400).json({

                success: false,

                message: "Invalid task ID",

            });

        }


        // ========================================
        // Find Task
        // ========================================

        const task =
            await Task.findById(id);


        if (!task) {

            return res.status(404).json({

                success: false,

                message: "Task not found",

            });

        }


        // ========================================
        // Find Project
        // ========================================

        const project =
            await Project.findById(
                task.project
            );


        if (!project) {

            return res.status(404).json({

                success: false,

                message: "Project not found",

            });

        }


        // ========================================
        // Current User
        // ========================================

        const userId = req.user.userId;


        // ========================================
        // Project Authorization
        // ========================================

        const {
            hasAccess,
        } = hasProjectAccess(
            project,
            userId
        );


        if (!hasAccess) {

            return res.status(403).json({

                success: false,

                message:
                    "You are not authorized to update this task",

            });

        }


        // ========================================
        // Update Title
        // ========================================

        if (title !== undefined) {

            if (
                typeof title !== "string" ||
                !title.trim()
            ) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Task title cannot be empty",

                });

            }

            task.title =
                title.trim();

        }


        // ========================================
        // Update Description
        // ========================================

        if (description !== undefined) {

            task.description =
                description;

        }


        // ========================================
        // Update Status
        // ========================================

        if (status !== undefined) {

            if (
                !allowedStatuses.includes(
                    status
                )
            ) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Invalid task status",

                });

            }


            task.status =
                status;

        }


        // ========================================
        // Update Assignee
        // ========================================

        if (assignee !== undefined) {

            // ----------------------------------------
            // Remove Assignee
            // ----------------------------------------

            if (
                assignee === null ||
                assignee === ""
            ) {

                task.assignee = null;

            }

            // ----------------------------------------
            // Add / Change Assignee
            // ----------------------------------------

            else {

                // Check valid ObjectId
                if (
                    !mongoose.Types.ObjectId.isValid(
                        assignee
                    )
                ) {

                    return res.status(400).json({

                        success: false,

                        message:
                            "Invalid assignee ID",

                    });

                }


                // Check project membership
                const isProjectMember =
                    isUserInProject(
                        project,
                        assignee
                    );


                if (!isProjectMember) {

                    return res.status(400).json({

                        success: false,

                        message:
                            "Assignee must belong to this project",

                    });

                }


                task.assignee =
                    assignee;

            }

        }


        // ========================================
        // Save Task
        // ========================================

        await task.save();


        // ========================================
        // Populate Response
        // ========================================

        await task.populate(
            "createdBy",
            "name email"
        );

        await task.populate(
            "assignee",
            "name email"
        );


        // ========================================
        // Socket.IO Event
        // IMPORTANT:
        // project & task now exist
        // ========================================

        const io = req.app.get("io");

        if (io) {

            io.to(
                `project-${project._id}`
            ).emit(
                "task-updated",
                task
            );

        }


        // ========================================
        // Response
        // ========================================

        return res.status(200).json({

            success: true,

            message:
                "Task updated successfully",

            task,

        });


    } catch (error) {

        console.error(
            "Update task error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error",

        });

    }

};



// ==================================================
// Delete Task
// DELETE /api/tasks/:id
// ==================================================

export const deleteTask = async (req, res) => {

    try {

        const { id } = req.params;


        // ========================================
        // Validate Task ID
        // ========================================

        if (!mongoose.Types.ObjectId.isValid(id)) {

            return res.status(400).json({

                success: false,

                message: "Invalid task ID",

            });

        }


        // ========================================
        // Find Task
        // ========================================

        const task =
            await Task.findById(id);


        if (!task) {

            return res.status(404).json({

                success: false,

                message: "Task not found",

            });

        }


        // ========================================
        // Find Project
        // ========================================

        const project =
            await Project.findById(
                task.project
            );


        if (!project) {

            return res.status(404).json({

                success: false,

                message: "Project not found",

            });

        }


        // ========================================
        // Current User
        // ========================================

        const userId = req.user.userId;


        // ========================================
        // Only Project Owner Can Delete
        // ========================================

        const isOwner =
            project.owner.toString() ===
            userId.toString();


        if (!isOwner) {

            return res.status(403).json({

                success: false,

                message:
                    "Only project owner can delete tasks",

            });

        }


        // ========================================
        // Store Project ID Before Delete
        // ========================================

        const projectId =
            project._id.toString();


        // ========================================
        // Delete Task
        // ========================================

        await Task.findByIdAndDelete(id);


        // ========================================
        // Socket.IO Event
        // IMPORTANT:
        // Emit AFTER successful deletion
        // ========================================

        const io = req.app.get("io");

        if (io) {

            io.to(
                `project-${projectId}`
            ).emit(
                "task-deleted",
                {
                    taskId: id,
                    projectId: projectId,
                }
            );

        }


        // ========================================
        // Response
        // ========================================

        return res.status(200).json({

            success: true,

            message:
                "Task deleted successfully",

        });


    } catch (error) {

        console.error(
            "Delete task error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error",

        });

    }

};


// ==================================================
// Get My Tasks
// GET /api/tasks/my-tasks
// ==================================================

export const getMyTasks = async (req, res) => {

    try {

        const userId = req.user.userId;


        // ========================================
        // Get Tasks Assigned To Current User
        // ========================================

        const tasks = await Task.find({
            assignee: userId,
        })
            .populate(
                "assignee",
                "name email"
            )
            .populate(
                "createdBy",
                "name email"
            )
            .populate(
                "project",
                "name description"
            )
            .sort({
                createdAt: -1,
            });


        // ========================================
        // Response
        // ========================================

        return res.status(200).json({

            success: true,

            count: tasks.length,

            tasks,

        });

    } catch (error) {

        console.error(
            "Get my tasks error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Server error",

        });

    }

};