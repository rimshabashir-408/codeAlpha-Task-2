import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getProfile,
    uploadProfileImage,
    removeProfileImage,
} from "../services/userService";


const API_URL = "http://localhost:5000";


function Profile() {

    const navigate = useNavigate();

    const fileInputRef = useRef(null);


    const [user, setUser] = useState(null);

    const [preview, setPreview] = useState("");

    const [selectedFile, setSelectedFile] = useState(null);

    const [loading, setLoading] = useState(true);

    const [uploading, setUploading] = useState(false);

    const [removing, setRemoving] = useState(false);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");


    // ==================================================
    // Fetch Profile
    // ==================================================

    useEffect(() => {

        const fetchProfile = async () => {

            try {

                setLoading(true);
                setError("");

                const data = await getProfile();

                setUser(data.user);

            } catch (error) {

                console.error(
                    "Profile error:",
                    error
                );

                setError(
                    error.message ||
                    "Failed to load profile."
                );

            } finally {

                setLoading(false);

            }

        };

        fetchProfile();

    }, []);


    // ==================================================
    // Cleanup Preview URL
    // ==================================================

    useEffect(() => {

        return () => {

            if (preview) {

                URL.revokeObjectURL(preview);

            }

        };

    }, [preview]);


    // ==================================================
    // Open File Picker
    // ==================================================

    const handleChooseImage = () => {

        if (uploading || removing) {
            return;
        }

        fileInputRef.current?.click();

    };


    // ==================================================
    // Select Image
    // ==================================================

    const handleImageSelect = (e) => {

        const file = e.target.files?.[0];


        if (!file) {
            return;
        }


        setError("");
        setSuccess("");


        // ==============================================
        // Allowed File Types
        // ==============================================

        const allowedTypes = [
            "image/jpeg",
            "image/jpg",
            "image/png",
            "image/webp",
        ];


        if (!allowedTypes.includes(file.type)) {

            setSelectedFile(null);
            setPreview("");

            e.target.value = "";

            setError(
                "Only JPG, JPEG, PNG, and WEBP images are allowed."
            );

            return;

        }


        // ==============================================
        // Maximum File Size: 5 MB
        // ==============================================

        const maxSize = 5 * 1024 * 1024;


        if (file.size > maxSize) {

            setSelectedFile(null);
            setPreview("");

            e.target.value = "";

            setError(
                "Image size must be 5 MB or less."
            );

            return;

        }


        // ==============================================
        // Create Preview
        // ==============================================

        const previewUrl =
            URL.createObjectURL(file);


        setSelectedFile(file);

        setPreview(previewUrl);

    };


    // ==================================================
    // Upload Image
    // ==================================================

    const handleUpload = async () => {

        if (!selectedFile) {

            setError(
                "Please choose an image first."
            );

            return;
        }


        try {

            setUploading(true);

            setError("");
            setSuccess("");


            const data =
                await uploadProfileImage(
                    selectedFile
                );


            // ==========================================
            // Update User
            // ==========================================

            setUser(data.user);


            // ==========================================
            // Clear Selected File
            // ==========================================

            setSelectedFile(null);


            // ==========================================
            // Clear Preview
            // ==========================================

            setPreview("");


            // ==========================================
            // Reset File Input
            // ==========================================

            if (fileInputRef.current) {

                fileInputRef.current.value = "";

            }


            setSuccess(
                "Profile image updated successfully."
            );

        } catch (error) {

            console.error(
                "Profile image upload error:",
                error
            );

            setError(
                error.message ||
                "Failed to upload profile image."
            );

        } finally {

            setUploading(false);

        }

    };


    // ==================================================
    // Remove Image
    // ==================================================

    const handleRemoveImage = async () => {

        const confirmed =
            window.confirm(
                "Are you sure you want to remove your profile image?"
            );


        if (!confirmed) {
            return;
        }


        try {

            setRemoving(true);

            setError("");
            setSuccess("");


            const data =
                await removeProfileImage();


            setUser(data.user);

            setSelectedFile(null);

            setPreview("");


            if (fileInputRef.current) {

                fileInputRef.current.value = "";

            }


            setSuccess(
                "Profile image removed successfully."
            );

        } catch (error) {

            console.error(
                "Remove profile image error:",
                error
            );

            setError(
                error.message ||
                "Failed to remove profile image."
            );

        } finally {

            setRemoving(false);

        }

    };


    // ==================================================
    // Logout
    // ==================================================

    const handleLogout = () => {

        localStorage.removeItem("token");

        window.location.href = "/login";

    };


    // ==================================================
    // Saved Image URL
    // ==================================================

    const savedImage =
        user?.profileImage
            ? `${API_URL}${user.profileImage}`
            : "";


    // ==================================================
    // Image To Display
    // ==================================================

    const displayedImage =
        preview || savedImage;


    // ==================================================
    // Loading
    // ==================================================

    if (loading) {

        return (

            <div
                className="min-h-screen flex items-center justify-center"
                style={{
                    backgroundColor: "#F4F7FB",
                }}
            >

                <p
                    className="text-sm"
                    style={{
                        color: "#64748B",
                    }}
                >
                    Loading profile...
                </p>

            </div>

        );

    }


    // ==================================================
    // Complete Page Error
    // ==================================================

    if (error && !user) {

        return (

            <div
                className="min-h-screen flex items-center justify-center px-6"
                style={{
                    backgroundColor: "#F4F7FB",
                }}
            >

                <div
                    className="w-full max-w-md rounded-2xl border p-6 text-center shadow-sm"
                    style={{
                        backgroundColor: "#FFFFFF",
                        borderColor: "#E2E8F0",
                    }}
                >

                    <p
                        className="text-sm"
                        style={{
                            color: "#DC2626",
                        }}
                    >
                        {error}
                    </p>


                    <button
                        type="button"
                        onClick={handleLogout}
                        className="mt-5 rounded-lg px-5 py-3 text-sm font-semibold text-white"
                        style={{
                            backgroundColor: "#2563EB",
                        }}
                    >
                        Go to Login
                    </button>

                </div>

            </div>

        );

    }


    // ==================================================
    // Profile UI
    // ==================================================

    return (

        <div
            className="min-h-screen"
            style={{
                backgroundColor: "#F4F7FB",
            }}
        >

            {/* ==================================================
                Header
            ================================================== */}

            <header
                className="border-b"
                style={{
                    backgroundColor: "#FFFFFF",
                    borderColor: "#E2E8F0",
                }}
            >

                <div className="max-w-5xl mx-auto px-6 py-5">

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/dashboard")
                        }
                        className="text-sm font-medium"
                        style={{
                            color: "#2563EB",
                        }}
                    >
                        ← Back to Dashboard
                    </button>

                </div>

            </header>


            {/* ==================================================
                Main
            ================================================== */}

            <main className="max-w-5xl mx-auto px-6 py-10">

                <div
                    className="overflow-hidden rounded-2xl border shadow-sm"
                    style={{
                        backgroundColor: "#FFFFFF",
                        borderColor: "#E2E8F0",
                    }}
                >

                    {/* ==================================================
                        Profile Header
                    ================================================== */}

                    <div
                        className="border-b px-8 py-8"
                        style={{
                            borderColor: "#E2E8F0",
                        }}
                    >

                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

                            {/* Profile Image */}

                            <div
                                className="h-28 w-28 overflow-hidden rounded-full border-4"
                                style={{
                                    backgroundColor: "#DBEAFE",
                                    borderColor: "#FFFFFF",
                                    boxShadow:
                                        "0 0 0 1px #E2E8F0",
                                }}
                            >

                                {displayedImage ? (

                                    <img
                                        src={displayedImage}
                                        alt="Profile"
                                        className="h-full w-full object-cover"
                                    />

                                ) : (

                                    <div
                                        className="flex h-full w-full items-center justify-center text-3xl font-bold"
                                        style={{
                                            color: "#1D4ED8",
                                        }}
                                    >
                                        {user?.name
                                            ?.charAt(0)
                                            ?.toUpperCase() || "U"}
                                    </div>

                                )}

                            </div>


                            {/* User Info */}

                            <div>

                                <h1
                                    className="text-2xl font-bold"
                                    style={{
                                        color: "#172033",
                                    }}
                                >
                                    {user?.name || "User"}
                                </h1>

                                <p
                                    className="mt-1 text-sm"
                                    style={{
                                        color: "#64748B",
                                    }}
                                >
                                    {user?.email ||
                                        "No email available"}
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* ==================================================
                        Profile Picture Section
                    ================================================== */}

                    <div className="px-8 py-8">

                        <h2
                            className="text-lg font-semibold"
                            style={{
                                color: "#172033",
                            }}
                        >
                            Profile Picture
                        </h2>


                        <p
                            className="mt-1 text-sm"
                            style={{
                                color: "#64748B",
                            }}
                        >
                            Choose a JPG, JPEG, PNG, or WEBP image up to 5 MB.
                        </p>


                        {/* ==================================================
                            Hidden File Input
                        ================================================== */}

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/jpg,image/png,image/webp"
                            onChange={handleImageSelect}
                            className="hidden"
                        />


                        {/* ==================================================
                            Choose Image Button
                        ================================================== */}

                        <div className="mt-5">

                            <button
                                type="button"
                                onClick={handleChooseImage}
                                disabled={
                                    uploading ||
                                    removing
                                }
                                className="rounded-lg px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                                style={{
                                    backgroundColor: "#2563EB",
                                }}
                            >
                                {selectedFile
                                    ? "Change Image"
                                    : "Choose Image"}
                            </button>

                        </div>


                        {/* ==================================================
                            Selected File Information
                        ================================================== */}

                        {selectedFile && (

                            <div className="mt-4">

                                <p
                                    className="text-sm font-medium"
                                    style={{
                                        color: "#172033",
                                    }}
                                >
                                    Selected:{" "}
                                    {selectedFile.name}
                                </p>

                                <p
                                    className="mt-1 text-xs"
                                    style={{
                                        color: "#64748B",
                                    }}
                                >
                                    {(
                                        selectedFile.size /
                                        (1024 * 1024)
                                    ).toFixed(2)}{" "}
                                    MB
                                </p>

                            </div>

                        )}


                        {/* ==================================================
                            Preview
                        ================================================== */}

                        {preview && (

                            <div className="mt-6">

                                <p
                                    className="text-xs font-semibold uppercase tracking-wide"
                                    style={{
                                        color: "#94A3B8",
                                    }}
                                >
                                    Preview
                                </p>


                                <img
                                    src={preview}
                                    alt="Selected profile preview"
                                    className="mt-3 h-28 w-28 rounded-full border object-cover"
                                    style={{
                                        borderColor: "#CBD5E1",
                                    }}
                                />

                            </div>

                        )}


                        {/* ==================================================
                            Error Message
                        ================================================== */}

                        {error && (

                            <div
                                className="mt-5 rounded-lg border px-4 py-3 text-sm"
                                style={{
                                    backgroundColor: "#FEF2F2",
                                    borderColor: "#FECACA",
                                    color: "#DC2626",
                                }}
                            >
                                {error}
                            </div>

                        )}


                        {/* ==================================================
                            Success Message
                        ================================================== */}

                        {success && (

                            <div
                                className="mt-5 rounded-lg border px-4 py-3 text-sm"
                                style={{
                                    backgroundColor: "#F0FDF4",
                                    borderColor: "#BBF7D0",
                                    color: "#15803D",
                                }}
                            >
                                {success}
                            </div>

                        )}


                        {/* ==================================================
                            Action Buttons
                        ================================================== */}

                        <div className="mt-6 flex flex-wrap gap-3">

                            <button
                                type="button"
                                onClick={handleUpload}
                                disabled={
                                    !selectedFile ||
                                    uploading ||
                                    removing
                                }
                                className="rounded-lg px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                                style={{
                                    backgroundColor: "#16A34A",
                                }}
                            >
                                {uploading
                                    ? "Uploading..."
                                    : "Upload Image"}
                            </button>


                            {user?.profileImage && (

                                <button
                                    type="button"
                                    onClick={
                                        handleRemoveImage
                                    }
                                    disabled={
                                        uploading ||
                                        removing
                                    }
                                    className="rounded-lg border px-5 py-3 text-sm font-semibold transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                                    style={{
                                        backgroundColor: "#FFFFFF",
                                        borderColor: "#FCA5A5",
                                        color: "#DC2626",
                                    }}
                                >
                                    {removing
                                        ? "Removing..."
                                        : "Remove Image"}
                                </button>

                            )}

                        </div>

                    </div>


                    {/* ==================================================
                        Account Information
                    ================================================== */}

                    <div
                        className="border-t px-8 py-8"
                        style={{
                            borderColor: "#E2E8F0",
                        }}
                    >

                        <h2
                            className="text-lg font-semibold"
                            style={{
                                color: "#172033",
                            }}
                        >
                            Account Information
                        </h2>


                        <div className="mt-5 grid gap-5 sm:grid-cols-2">

                            {/* Full Name */}

                            <div
                                className="rounded-xl border p-4"
                                style={{
                                    backgroundColor: "#F8FAFC",
                                    borderColor: "#E2E8F0",
                                }}
                            >

                                <p
                                    className="text-xs font-semibold uppercase tracking-wide"
                                    style={{
                                        color: "#94A3B8",
                                    }}
                                >
                                    Full Name
                                </p>

                                <p
                                    className="mt-2 text-sm font-medium"
                                    style={{
                                        color: "#172033",
                                    }}
                                >
                                    {user?.name ||
                                        "Not available"}
                                </p>

                            </div>


                            {/* Email */}

                            <div
                                className="rounded-xl border p-4"
                                style={{
                                    backgroundColor: "#F8FAFC",
                                    borderColor: "#E2E8F0",
                                }}
                            >

                                <p
                                    className="text-xs font-semibold uppercase tracking-wide"
                                    style={{
                                        color: "#94A3B8",
                                    }}
                                >
                                    Email Address
                                </p>

                                <p
                                    className="mt-2 break-all text-sm font-medium"
                                    style={{
                                        color: "#172033",
                                    }}
                                >
                                    {user?.email ||
                                        "Not available"}
                                </p>

                            </div>

                        </div>


                        {/* ==================================================
                            Logout
                        ================================================== */}

                        <div
                            className="mt-8 flex justify-end border-t pt-6"
                            style={{
                                borderColor: "#E2E8F0",
                            }}
                        >

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="rounded-lg px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                                style={{
                                    backgroundColor: "#DC2626",
                                }}
                            >
                                Logout
                            </button>

                        </div>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default Profile;