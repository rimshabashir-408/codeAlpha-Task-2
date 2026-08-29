import express from "express";

import {
    getProfile,
    uploadProfileImage,
    removeProfileImage,
} from "../controllers/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";

import profileUpload from "../middleware/uploadMiddleware.js";


const router = express.Router();


// ==================================================
// Get Profile
// GET /api/users/profile
// ==================================================

router.get(
    "/profile",
    authMiddleware,
    getProfile
);


// ==================================================
// Upload Profile Image
// PUT /api/users/profile/image
// ==================================================

router.put(
    "/profile/image",

    // Check JWT
    authMiddleware,

    // Receive exactly one file
    // from FormData field "profileImage"
    profileUpload.single("profileImage"),

    // Controller
    uploadProfileImage
);


// ==================================================
// Remove Profile Image
// DELETE /api/users/profile/image
// ==================================================

router.delete(
    "/profile/image",

    authMiddleware,

    removeProfileImage
);


export default router;