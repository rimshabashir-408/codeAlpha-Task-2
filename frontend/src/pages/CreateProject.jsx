import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createProject } from "../services/projectService";


function CreateProject() {

    const navigate = useNavigate();


    // ==================================================
    // Form State
    // ==================================================

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");


    // ==================================================
    // Submit Form
    // ==================================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");


        // ==============================================
        // Validate Project Name
        // ==============================================

        if (!name.trim()) {

            setError(
                "Project name is required."
            );

            return;
        }


        try {

            setLoading(true);


            // ==========================================
            // Create Project
            // ==========================================

            const data =
                await createProject({
                    name: name.trim(),
                    description: description.trim(),
                });


            // ==========================================
            // Success
            // ==========================================

            setSuccess(
                "Project created successfully."
            );


            // ==========================================
            // Clear Form
            // ==========================================

            setName("");

            setDescription("");


            // ==========================================
            // Redirect To Created Project
            // ==========================================

            if (data.project?._id) {

                setTimeout(() => {

                    navigate(
                        `/projects/${data.project._id}`
                    );

                }, 700);

            } else {

                setTimeout(() => {

                    navigate("/dashboard");

                }, 700);

            }


        } catch (error) {

            console.error(
                "Create project error:",
                error
            );


            setError(
                error.message ||
                "Failed to create project."
            );

        } finally {

            setLoading(false);

        }

    };


    // ==================================================
    // Cancel
    // ==================================================

    const handleCancel = () => {

        if (loading) {
            return;
        }

        navigate("/dashboard");

    };


    // ==================================================
    // UI
    // ==================================================

    return (

        <div
            className="min-h-screen"
            style={{
                backgroundColor:
                    "#F4F7FB",
            }}
        >

            {/* ==================================================
                Header
            ================================================== */}

            <header
                className="border-b"
                style={{
                    backgroundColor:
                        "#FFFFFF",
                    borderColor:
                        "#E2E8F0",
                }}
            >

                <div className="max-w-4xl mx-auto px-6 py-5">

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/dashboard")
                        }
                        className="text-sm font-medium"
                        style={{
                            color:
                                "#2563EB",
                        }}
                    >
                        ← Back to Dashboard
                    </button>

                </div>

            </header>


            {/* ==================================================
                Main
            ================================================== */}

            <main
                className="max-w-4xl mx-auto px-6 py-10"
            >

                <div
                    className="rounded-2xl border p-8 shadow-sm"
                    style={{
                        backgroundColor:
                            "#FFFFFF",
                        borderColor:
                            "#E2E8F0",
                    }}
                >

                    {/* ==================================================
                        Heading
                    ================================================== */}

                    <div>

                        <h1
                            className="text-3xl font-bold"
                            style={{
                                color:
                                    "#172033",
                            }}
                        >
                            Create New Project
                        </h1>


                        <p
                            className="mt-2 text-sm"
                            style={{
                                color:
                                    "#64748B",
                            }}
                        >
                            Create a new project and start
                            managing your tasks and team.
                        </p>

                    </div>


                    {/* ==================================================
                        Error
                    ================================================== */}

                    {error && (

                        <div
                            className="mt-6 rounded-lg border px-4 py-3 text-sm"
                            style={{
                                backgroundColor:
                                    "#FEF2F2",
                                borderColor:
                                    "#FECACA",
                                color:
                                    "#DC2626",
                            }}
                        >
                            {error}
                        </div>

                    )}


                    {/* ==================================================
                        Success
                    ================================================== */}

                    {success && (

                        <div
                            className="mt-6 rounded-lg border px-4 py-3 text-sm"
                            style={{
                                backgroundColor:
                                    "#F0FDF4",
                                borderColor:
                                    "#BBF7D0",
                                color:
                                    "#15803D",
                            }}
                        >
                            {success}
                        </div>

                    )}


                    {/* ==================================================
                        Form
                    ================================================== */}

                    <form
                        onSubmit={handleSubmit}
                        className="mt-8 space-y-6"
                    >

                        {/* ==============================================
                            Project Name
                        =============================================== */}

                        <div>

                            <label
                                htmlFor="project-name"
                                className="block text-sm font-semibold"
                                style={{
                                    color:
                                        "#172033",
                                }}
                            >
                                Project Name
                            </label>


                            <input
                                id="project-name"
                                type="text"
                                value={name}
                                onChange={(e) =>
                                    setName(
                                        e.target.value
                                    )
                                }
                                placeholder="Enter project name"
                                disabled={loading}
                                maxLength={100}
                                className="mt-2 w-full rounded-lg border px-4 py-3 text-sm outline-none transition"
                                style={{
                                    borderColor:
                                        "#CBD5E1",
                                    color:
                                        "#172033",
                                    backgroundColor:
                                        "#FFFFFF",
                                }}
                            />


                            <p
                                className="mt-2 text-xs"
                                style={{
                                    color:
                                        "#94A3B8",
                                }}
                            >
                                Choose a clear name for your
                                project.
                            </p>

                        </div>


                        {/* ==============================================
                            Description
                        =============================================== */}

                        <div>

                            <label
                                htmlFor="project-description"
                                className="block text-sm font-semibold"
                                style={{
                                    color:
                                        "#172033",
                                }}
                            >
                                Description
                            </label>


                            <textarea
                                id="project-description"
                                value={description}
                                onChange={(e) =>
                                    setDescription(
                                        e.target.value
                                    )
                                }
                                placeholder="Enter project description"
                                disabled={loading}
                                rows="6"
                                maxLength={500}
                                className="mt-2 w-full resize-none rounded-lg border px-4 py-3 text-sm outline-none transition"
                                style={{
                                    borderColor:
                                        "#CBD5E1",
                                    color:
                                        "#172033",
                                    backgroundColor:
                                        "#FFFFFF",
                                }}
                            />


                            <p
                                className="mt-2 text-xs"
                                style={{
                                    color:
                                        "#94A3B8",
                                }}
                            >
                                Add a short description to
                                explain the purpose of the project.
                            </p>

                        </div>


                        {/* ==============================================
                            Buttons
                        =============================================== */}

                        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">

                            {/* Cancel */}

                            <button
                                type="button"
                                onClick={
                                    handleCancel
                                }
                                disabled={loading}
                                className="rounded-lg border px-6 py-3 text-sm font-semibold transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                                style={{
                                    backgroundColor:
                                        "#FFFFFF",
                                    borderColor:
                                        "#CBD5E1",
                                    color:
                                        "#172033",
                                }}
                            >
                                Cancel
                            </button>


                            {/* Create */}

                            <button
                                type="submit"
                                disabled={
                                    loading ||
                                    !name.trim()
                                }
                                className="rounded-lg px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                                style={{
                                    backgroundColor:
                                        "#2563EB",
                                }}
                            >
                                {loading
                                    ? "Creating..."
                                    : "Create Project"}
                            </button>

                        </div>

                    </form>

                </div>

            </main>

        </div>
    );
}


export default CreateProject;