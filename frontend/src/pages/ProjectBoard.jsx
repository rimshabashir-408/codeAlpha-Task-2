// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// import { createProject } from "../services/projectService";


// // ==================================================
// // Create Project Component
// // ==================================================

// function CreateProject() {

//     const navigate = useNavigate();

//     const [formData, setFormData] = useState({
//         name: "",
//         description: "",
//     });

//     const [error, setError] = useState("");
//     const [loading, setLoading] = useState(false);


//     // ==================================================
//     // Handle Input Change
//     // ==================================================

//     const handleChange = (e) => {

//         const { name, value } = e.target;

//         setFormData((previousData) => ({
//             ...previousData,
//             [name]: value,
//         }));

//         setError("");
//     };


//     // ==================================================
//     // Handle Submit
//     // ==================================================

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         setError("");


//         // Validate project name

//         if (!formData.name.trim()) {

//             setError("Project name is required.");

//             return;
//         }


//         try {

//             setLoading(true);


//             // Create project

//             await createProject({
//                 name: formData.name.trim(),
//                 description: formData.description.trim(),
//             });


//             // Redirect to dashboard

//             navigate("/dashboard");

//         } catch (error) {

//             console.error("Create project error:", error);

//             setError(
//                 error.message || "Failed to create project."
//             );

//         } finally {

//             setLoading(false);

//         }
//     };


//     // ==================================================
//     // UI
//     // ==================================================

//     return (

//         <div className="min-h-screen bg-[#F4F7FB]">

//             {/* ==================================================
//                 Header
//             ================================================== */}

//             <header className="bg-[#FFFFFF] border-b border-slate-200">

//                 <div className="max-w-5xl mx-auto px-6 py-5">

//                     <button
//                         type="button"
//                         onClick={() => navigate("/dashboard")}
//                         className="text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] transition"
//                     >
//                         ← Back to Dashboard
//                     </button>

//                 </div>

//             </header>


//             {/* ==================================================
//                 Main
//             ================================================== */}

//             <main className="max-w-3xl mx-auto px-6 py-10">

//                 <div className="bg-[#FFFFFF] rounded-2xl border border-slate-200 shadow-sm p-8">


//                     {/* ==================================================
//                         Heading
//                     ================================================== */}

//                     <div className="mb-8">

//                         <h1 className="text-3xl font-bold text-[#172033]">
//                             Create New Project
//                         </h1>

//                         <p className="mt-2 text-sm text-[#64748B]">
//                             Create a project and start managing your team.
//                         </p>

//                     </div>


//                     {/* ==================================================
//                         Error
//                     ================================================== */}

//                     {error && (

//                         <div className="mb-6 rounded-lg border border-red-200 bg-[#FEF2F2] px-4 py-3 text-sm text-[#DC2626]">
//                             {error}
//                         </div>

//                     )}


//                     {/* ==================================================
//                         Form
//                     ================================================== */}

//                     <form
//                         onSubmit={handleSubmit}
//                         className="space-y-6"
//                     >


//                         {/* ==================================================
//                             Project Name
//                         ================================================== */}

//                         <div>

//                             <label
//                                 htmlFor="name"
//                                 className="block text-sm font-semibold text-[#172033] mb-2"
//                             >
//                                 Project Name
//                             </label>

//                             <input
//                                 id="name"
//                                 name="name"
//                                 type="text"
//                                 value={formData.name}
//                                 onChange={handleChange}
//                                 placeholder="Enter project name"
//                                 disabled={loading}
//                                 className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#172033] outline-none transition placeholder:text-[#64748B] focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
//                             />

//                         </div>


//                         {/* ==================================================
//                             Description
//                         ================================================== */}

//                         <div>

//                             <label
//                                 htmlFor="description"
//                                 className="block text-sm font-semibold text-[#172033] mb-2"
//                             >
//                                 Description
//                             </label>

//                             <textarea
//                                 id="description"
//                                 name="description"
//                                 value={formData.description}
//                                 onChange={handleChange}
//                                 placeholder="Describe your project..."
//                                 rows="6"
//                                 disabled={loading}
//                                 className="w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#172033] outline-none transition placeholder:text-[#64748B] focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
//                             />

//                         </div>


//                         {/* ==================================================
//                             Buttons
//                         ================================================== */}

//                         <div className="flex justify-end gap-3 pt-2">


//                             {/* Cancel */}

//                             <button
//                                 type="button"
//                                 onClick={() => navigate("/dashboard")}
//                                 disabled={loading}
//                                 className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#172033] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
//                             >
//                                 Cancel
//                             </button>


//                             {/* Create */}

//                             <button
//                                 type="submit"
//                                 disabled={loading}
//                                 className="rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
//                             >
//                                 {loading
//                                     ? "Creating Project..."
//                                     : "Create Project"}
//                             </button>

//                         </div>

//                     </form>

//                 </div>

//             </main>

//         </div>
//     );
// }


// // ==================================================
// // Export
// // ==================================================

// export default CreateProject;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getProjects } from "../services/projectService";


function ProjectBoard() {

    const navigate = useNavigate();

    const [projects, setProjects] = useState([]);

    const [selectedProject, setSelectedProject] =
        useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // ========================================
    // Fetch Projects
    // ========================================

    useEffect(() => {

        const fetchProjects = async () => {

            try {

                setLoading(true);
                setError("");

                const data =
                    await getProjects();

                const userProjects =
                    data.projects || [];

                setProjects(userProjects);


                // First project by default

                if (userProjects.length > 0) {

                    setSelectedProject(
                        userProjects[0]
                    );

                }

            } catch (error) {

                console.error(
                    "Project board error:",
                    error
                );

                setError(
                    error.message ||
                    "Failed to load projects."
                );

            } finally {

                setLoading(false);

            }

        };


        fetchProjects();

    }, []);


    // ========================================
    // Loading
    // ========================================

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
                    Loading project board...
                </p>

            </div>
        );

    }


    // ========================================
    // Error
    // ========================================

    if (error) {

        return (
            <div
                className="min-h-screen flex items-center justify-center"
                style={{
                    backgroundColor: "#F4F7FB",
                }}
            >

                <p
                    style={{
                        color: "#DC2626",
                    }}
                >
                    {error}
                </p>

            </div>
        );

    }


    // ========================================
    // No Project
    // ========================================

    if (!selectedProject) {

        return (
            <div
                className="min-h-screen flex flex-col items-center justify-center"
                style={{
                    backgroundColor: "#F4F7FB",
                }}
            >

                <h2
                    className="text-xl font-semibold"
                    style={{
                        color: "#172033",
                    }}
                >
                    No projects available
                </h2>

                <button
                    type="button"
                    onClick={() =>
                        navigate("/dashboard")
                    }
                    className="mt-4 rounded-lg px-5 py-3 text-sm font-semibold text-white"
                    style={{
                        backgroundColor: "#2563EB",
                    }}
                >
                    Back to Dashboard
                </button>

            </div>
        );

    }


    return (

        <div
            className="min-h-screen"
            style={{
                backgroundColor: "#F4F7FB",
            }}
        >

            {/* ========================================
                Header
            ======================================== */}

            <header
                className="border-b"
                style={{
                    backgroundColor: "#FFFFFF",
                    borderColor: "#E2E8F0",
                }}
            >

                <div className="max-w-7xl mx-auto px-6 py-5">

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


            <main className="max-w-7xl mx-auto px-6 py-8">

                {/* ========================================
                    Heading
                ======================================== */}

                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

                    <div>

                        <h1
                            className="text-3xl font-bold"
                            style={{
                                color: "#172033",
                            }}
                        >
                            Project Board
                        </h1>

                        <p
                            className="mt-2 text-sm"
                            style={{
                                color: "#64748B",
                            }}
                        >
                            Manage tasks for your project.
                        </p>

                    </div>


                    {/* ========================================
                        Project Selector
                    ======================================== */}

                    <div>

                        <label
                            className="block text-xs font-medium uppercase tracking-wide"
                            style={{
                                color: "#64748B",
                            }}
                        >
                            Select Project
                        </label>

                        <select
                            value={
                                selectedProject._id
                            }
                            onChange={(e) => {

                                const project =
                                    projects.find(
                                        (item) =>
                                            item._id ===
                                            e.target.value
                                    );

                                setSelectedProject(
                                    project || null
                                );

                            }}
                            className="mt-2 rounded-lg border px-4 py-3 text-sm outline-none"
                            style={{
                                borderColor: "#CBD5E1",
                                color: "#172033",
                                backgroundColor: "#FFFFFF",
                            }}
                        >

                            {projects.map(
                                (project) => (

                                    <option
                                        key={
                                            project._id
                                        }
                                        value={
                                            project._id
                                        }
                                    >
                                        {project.name}
                                    </option>

                                )
                            )}

                        </select>

                    </div>

                </div>


                {/* ========================================
                    Project Preview
                ======================================== */}

                <div
                    className="mt-8 rounded-2xl border p-8 shadow-sm"
                    style={{
                        backgroundColor: "#FFFFFF",
                        borderColor: "#E2E8F0",
                    }}
                >

                    <h2
                        className="text-2xl font-bold"
                        style={{
                            color: "#172033",
                        }}
                    >
                        {selectedProject.name}
                    </h2>

                    <p
                        className="mt-2 text-sm"
                        style={{
                            color: "#64748B",
                        }}
                    >
                        {selectedProject.description ||
                            "No description provided."}
                    </p>


                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                `/projects/${selectedProject._id}`
                            )
                        }
                        className="mt-6 rounded-lg px-5 py-3 text-sm font-semibold text-white"
                        style={{
                            backgroundColor: "#2563EB",
                        }}
                    >
                        Open Full Project Board
                    </button>

                </div>

            </main>

        </div>
    );
}


export default ProjectBoard;