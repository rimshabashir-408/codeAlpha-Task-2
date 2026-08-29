import fs from "fs";
import path from "path";

import User from "../models/User.js";


// ==================================================
// GET PROFILE
// GET /api/users/profile
// ==================================================

export const getProfile = async (req, res) => {

    try {

        // ========================================
        // Find Current User
        // ========================================

        const user =
            await User.findById(
                req.user.userId
            ).select("-password");


        // ========================================
        // User Not Found
        // ========================================

        if (!user) {

            return res.status(404).json({

                success: false,

                message:
                    "User not found",

            });

        }


        // ========================================
        // Response
        // ========================================

        return res.status(200).json({

            success: true,

            user,

        });

    } catch (error) {

        console.error(
            "Get profile error:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Server error",

        });

    }

};



// ==================================================
// UPLOAD PROFILE IMAGE
// PUT /api/users/profile/image
// ==================================================

export const uploadProfileImage = async (req, res) => {

    try {

        const userId =
            req.user.userId;


        // ========================================
        // Check Uploaded File
        // ========================================

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message:
                    "Profile image is required",

            });

        }


        // ========================================
        // Find User
        // ========================================

        const user =
            await User.findById(
                userId
            );


        if (!user) {

            // Remove uploaded file because
            // user does not exist

            if (
                req.file.path &&
                fs.existsSync(
                    req.file.path
                )
            ) {

                fs.unlinkSync(
                    req.file.path
                );

            }


            return res.status(404).json({

                success: false,

                message:
                    "User not found",

            });

        }


        // ========================================
        // Remove Previous Image
        // ========================================

        if (
            user.profileImage &&
            user.profileImage.startsWith(
                "/uploads/"
            )
        ) {

            const oldImagePath =
                user.profileImage.replace(
                    "/uploads/",
                    ""
                );


            const fullOldPath =
                path.join(
                    process.cwd(),
                    "uploads",
                    oldImagePath
                );


            if (
                fs.existsSync(
                    fullOldPath
                )
            ) {

                fs.unlinkSync(
                    fullOldPath
                );

            }

        }


        // ========================================
        // Save New Image Path
        // ========================================

        user.profileImage =
            `/uploads/profiles/${req.file.filename}`;


        await user.save();


        // ========================================
        // Safe User Response
        // ========================================

        const safeUser =
            await User.findById(
                userId
            ).select("-password");


        // ========================================
        // Response
        // ========================================

        return res.status(200).json({

            success: true,

            message:
                "Profile image uploaded successfully",

            user: safeUser,

        });

    } catch (error) {

        console.error(
            "Upload profile image error:",
            error
        );


        // ========================================
        // Delete Uploaded File If Error
        // ========================================

        if (
            req.file?.path &&
            fs.existsSync(
                req.file.path
            )
        ) {

            fs.unlinkSync(
                req.file.path
            );

        }


        return res.status(500).json({

            success: false,

            message:
                error.message ||
                "Server error",

        });

    }

};



// ==================================================
// REMOVE PROFILE IMAGE
// DELETE /api/users/profile/image
// ==================================================

export const removeProfileImage = async (req, res) => {

    try {

        const userId =
            req.user.userId;


        // ========================================
        // Find User
        // ========================================

        const user =
            await User.findById(
                userId
            );


        if (!user) {

            return res.status(404).json({

                success: false,

                message:
                    "User not found",

            });

        }


        // ========================================
        // Delete Physical Image
        // ========================================

        if (
            user.profileImage &&
            user.profileImage.startsWith(
                "/uploads/"
            )
        ) {

            const imagePath =
                user.profileImage.replace(
                    "/uploads/",
                    ""
                );


            const fullPath =
                path.join(
                    process.cwd(),
                    "uploads",
                    imagePath
                );


            if (
                fs.existsSync(
                    fullPath
                )
            ) {

                fs.unlinkSync(
                    fullPath
                );

            }

        }


        // ========================================
        // Remove Image From Database
        // ========================================

        user.profileImage = "";

        await user.save();


        // ========================================
        // Safe User Response
        // ========================================

        const safeUser =
            await User.findById(
                userId
            ).select("-password");


        // ========================================
        // Response
        // ========================================

        return res.status(200).json({

            success: true,

            message:
                "Profile image removed successfully",

            user: safeUser,

        });

    } catch (error) {

        console.error(
            "Remove profile image error:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Server error",

        });

    }

};