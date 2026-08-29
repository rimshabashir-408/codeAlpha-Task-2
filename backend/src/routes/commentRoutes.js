import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
    createComment,
    getComments,
    getCommentById,
    updateComment,
    deleteComment,
} from "../controllers/commentController.js";

const router = express.Router();

router.post(
    "/tasks/:taskId/comments",
    authMiddleware,
    createComment
);

router.get(
    "/tasks/:taskId/comments",
    authMiddleware,
    getComments
);

router.get(
    "/comments/:id",
    authMiddleware,
    getCommentById
);

router.put(
    "/comments/:id",
    authMiddleware,
    updateComment
);

router.delete(
    "/comments/:id",
    authMiddleware,
    deleteComment
);

export default router;