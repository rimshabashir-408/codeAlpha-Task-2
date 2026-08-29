import multer from "multer";
import path from "path";
import fs from "fs";


// ==================================================
// Upload Directory
// ==================================================

const uploadDirectory = path.join(
    process.cwd(),
    "uploads",
    "profiles"
);


// ==================================================
// Create Directory If It Does Not Exist
// ==================================================

if (!fs.existsSync(uploadDirectory)) {

    fs.mkdirSync(
        uploadDirectory,
        {
            recursive: true,
        }
    );

}


// ==================================================
// Storage Configuration
// ==================================================

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(
            null,
            uploadDirectory
        );

    },


    filename: (req, file, cb) => {

        const extension =
            path.extname(file.originalname)
                .toLowerCase();

        const filename =
            `profile-${req.user.userId}-${Date.now()}${extension}`;

        cb(
            null,
            filename
        );

    },

});


// ==================================================
// File Filter
// ==================================================

const fileFilter = (req, file, cb) => {

    const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
    ];


    if (
        allowedTypes.includes(
            file.mimetype
        )
    ) {

        cb(
            null,
            true
        );

    } else {

        cb(
            new Error(
                "Only JPG, JPEG, PNG, and WEBP images are allowed"
            )
        );

    }

};


// ==================================================
// Multer Upload
// ==================================================

const uploadProfileImage = multer({

    storage,

    fileFilter,

    limits: {

        fileSize: 5 * 1024 * 1024,

    },

});


export default uploadProfileImage;