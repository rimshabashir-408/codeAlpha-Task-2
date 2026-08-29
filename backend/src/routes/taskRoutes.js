import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getMyTasks,
} from "../controllers/taskController.js";


const router = express.Router();


// ========================================
// Create Task
// POST /api/projects/:projectId/tasks
// ========================================

router.post(
    "/projects/:projectId/tasks",
    authMiddleware,
    createTask
);


// ========================================
// Get All Tasks of Project
// GET /api/projects/:projectId/tasks
// ========================================

router.get(
    "/projects/:projectId/tasks",
    authMiddleware,
    getTasks
);



// ==================================================
// Get My Tasks
// GET /api/tasks/my-tasks
// ==================================================

router.get(
    "/tasks/my-tasks",
    authMiddleware,
    getMyTasks
);


// ========================================
// Get Single Task
// GET /api/tasks/:id
// ========================================

router.get(
    "/tasks/:id",
    authMiddleware,
    getTaskById
);


// ========================================
// Update Task
// PUT /api/tasks/:id
// ========================================

router.put(
    "/tasks/:id",
    authMiddleware,
    updateTask
);


// ========================================
// Delete Task
// DELETE /api/tasks/:id
// ========================================

router.delete(
    "/tasks/:id",
    authMiddleware,
    deleteTask
);


export default router;