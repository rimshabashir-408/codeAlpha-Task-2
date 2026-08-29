import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        // ========================================
        // User Name
        // ========================================

        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 50,
        },


        // ========================================
        // User Email
        // ========================================

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },


        // ========================================
        // User Password
        // ========================================

        password: {
            type: String,
            required: true,
            minlength: 6,
        },


        // ========================================
        // Profile Image
        // ========================================

      profileImage: {
    type: String,
    default: "",
    trim: true,
},
    },

    {
        timestamps: true,
    }
);


// ========================================
// User Model
// ========================================

const User = mongoose.model(
    "User",
    userSchema
);


export default User;