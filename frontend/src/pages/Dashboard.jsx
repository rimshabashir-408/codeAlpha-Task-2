import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import {
    getProjects,
    deleteProject,
} from "../services/projectService";


// ==================================================
// Dashboard Component
// ==================================================

function Dashboard() {

    const navigate = useNavigate();

    // ==================================================
    // State
    // ==================================================

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ==================================================
    // Fetch Projects
    // ==================================================

    useEffect(() => {

        const fetchProjects = async () => {

            try {

                setLoading(true);
                setError("");

                const data = await getProjects();

                setProjects(data.projects || []);

            } catch (error) {

                console.error("Projects error:", error);

                setError(error.message);

            } finally {

                setLoading(false);

            }
        };

        fetchProjects();

    }, []);


    // ==================================================
    // Delete Project
    // ==================================================

    const handleDelete = async (projectId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (!confirmed) {
            return;
        }

        try {

            setError("");

            await deleteProject(projectId);

            setProjects((previousProjects) =>
                previousProjects.filter(
                    (project) => project._id !== projectId
                )
            );

        } catch (error) {

            console.error("Delete project error:", error);

            setError(error.message);

        }
    };


    // ==================================================
    // Logout
    // ==================================================

    const handleLogout = () => {

        localStorage.removeItem("token");

        navigate("/login");

    };


    // ==================================================
    // Loading State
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
                    Loading projects...
                </p>

            </div>
        );
    }


    // ==================================================
    // Dashboard UI
    // ==================================================

    return (

        <div
            className="min-h-screen flex"
            style={{
                backgroundColor: "#F4F7FB",
            }}
        >

            {/* ==================================================
                SIDEBAR
            ================================================== */}

            <aside
                className="w-64 min-h-screen flex flex-col"
                style={{
                    background:
                        "linear-gradient(180deg, #6d0f67 0%, #43134f 100%)",
                }}
            >

                {/* ==================================================
                    Logo / Project Name
                ================================================== */}

                <div className="px-6 py-6">

                    <h1 className="text-xl font-bold text-white">
                        Project Management
                    </h1>

                    <p
                        className="text-sm font-medium mt-1"
                        style={{
                            color: "#E9D5E7",
                        }}
                    >
                        Tool
                    </p>

                </div>


                {/* ==================================================
    Navigation
================================================== */}

<nav className="px-4 space-y-2">

    {/* Dashboard */}

    <button
        type="button"
        onClick={() => navigate("/dashboard")}
        className="w-full flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-white transition"
        style={{
            backgroundColor: "rgba(255,255,255,0.16)",
        }}
    >
        <span className="text-lg">
            ◈
        </span>

        Dashboard
    </button>


    {/* My Projects */}

    <button
        type="button"
        onClick={() => navigate("/dashboard")}
        className="w-full flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition"
        style={{
            color: "#F5EAF4",
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor =
                "rgba(255,255,255,0.10)";
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor =
                "transparent";
        }}
    >
        <span className="text-lg">
            ▣
        </span>

        My Projects
    </button>


 {/* Project Board */}

<button
    type="button"
    onClick={() => {
        if (projects.length > 0) {
            navigate("/project-board");
        }
    }}
    className="w-full flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition"
    style={{
        color: "#F5EAF4",
    }}
    onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor =
            "rgba(255,255,255,0.10)";
    }}
    onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor =
            "transparent";
    }}
>
    <span className="text-lg">
        ▦
    </span>

    Project Board
</button>


    {/* My Tasks */}

    <button
        type="button"
        onClick={() => navigate("/my-tasks")}
        className="w-full flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition"
        style={{
            color: "#F5EAF4",
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor =
                "rgba(255,255,255,0.10)";
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor =
                "transparent";
        }}
    >
        <span className="text-lg">
            ✓
        </span>

        My Tasks
    </button>


    {/* Divider */}

    <div
        className="my-4 border-t"
        style={{
            borderColor: "rgba(255,255,255,0.15)",
        }}
    />


    {/* Profile */}

    <button
        type="button"
        onClick={() => navigate("/home")}
        className="w-full flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition"
        style={{
            color: "#F5EAF4",
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor =
                "rgba(255,255,255,0.10)";
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor =
                "transparent";
        }}
    >
        <span className="text-lg">
            ◯
        </span>

        Profile
    </button>

</nav>

                {/* ==================================================
                    Bottom Logout
                ================================================== */}

                <div className="mt-auto px-4 pb-6">

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition"
                        style={{
                            color: "#F5EAF4",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor =
                                "rgba(255,255,255,0.10)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor =
                                "transparent";
                        }}
                    >

                        <span className="text-lg">
                            ↪
                        </span>

                        Logout

                    </button>

                </div>

            </aside>


            {/* ==================================================
                MAIN CONTENT
            ================================================== */}

            <main className="flex-1 min-w-0">

                {/* ==================================================
                    Top Header
                ================================================== */}

                <header
                    className="border-b"
                    style={{
                        backgroundColor: "#FFFFFF",
                        borderColor: "#E2E8F0",
                    }}
                >

                    <div className="px-8 py-6">

                        <div className="flex items-center justify-between">

                            <div>

                                <h2
                                    className="text-3xl font-bold"
                                    style={{
                                        color: "#172033",
                                    }}
                                >
                                    My Projects
                                </h2>

                                <p
                                    className="text-sm mt-1"
                                    style={{
                                        color: "#64748B",
                                    }}
                                >
                                    View and manage your projects
                                </p>

                            </div>


                            {/* Create Project */}

                            <button
                                type="button"
                                onClick={() =>
                                    navigate("/projects/create")
                                }
                                className="rounded-lg px-5 py-3 text-sm font-semibold text-white transition"
                                style={{
                                    backgroundColor: "#6d0f67",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor =
                                        "#d145ba";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor =
                                        "#6d0f67";
                                }}
                            >
                                + Create Project
                            </button>

                        </div>

                    </div>

                </header>


                {/* ==================================================
                    Projects Content
                ================================================== */}

                <section className="px-8 py-8">


                    {/* Error */}

                    {error && (

                        <div
                            className="mb-6 rounded-lg border px-4 py-3 text-sm"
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
                        Empty State
                    ================================================== */}

                    {projects.length === 0 ? (

                        <div
                            className="rounded-2xl border p-12 text-center"
                            style={{
                                backgroundColor: "#FFFFFF",
                                borderColor: "#E2E8F0",
                                boxShadow:
                                    "0 2px 8px rgba(15, 23, 42, 0.05)",
                            }}
                        >

                            <h3
                                className="text-lg font-semibold"
                                style={{
                                    color: "#172033",
                                }}
                            >
                                No projects yet
                            </h3>

                            <p
                                className="text-sm mt-2"
                                style={{
                                    color: "#64748B",
                                }}
                            >
                                Create your first project to get started.
                            </p>

                        </div>

                    ) : (


                        /* ==================================================
                            Project Cards
                        ================================================== */

                        <div
                            className="
                                grid
                                gap-6
                                sm:grid-cols-2
                                lg:grid-cols-3
                                xl:grid-cols-4
                            "
                        >

                            {projects.map((project) => (

                                <div
                                    key={project._id}
                                    className="rounded-2xl border p-5 transition hover:-translate-y-1"
                                    style={{
                                        backgroundColor: "#FFFFFF",
                                        borderColor: "#E2E8F0",
                                        boxShadow:
                                            "0 2px 8px rgba(15, 23, 42, 0.05)",
                                    }}
                                >

                                    {/* Project Name */}

                                    <h3
                                        className="text-lg font-semibold"
                                        style={{
                                            color: "#172033",
                                        }}
                                    >
                                        {project.name}
                                    </h3>


                                    {/* Description */}

                                    <p
                                        className="text-sm mt-2 line-clamp-3"
                                        style={{
                                            color: "#64748B",
                                        }}
                                    >
                                        {project.description ||
                                            "No description provided."}
                                    </p>


                                    {/* Members */}

                                    <div className="mt-6 flex items-center justify-between">

                                        <div>

                                            <p
                                                className="text-xs"
                                                style={{
                                                    color: "#64748B",
                                                }}
                                            >
                                                Members
                                            </p>

                                            <p
                                                className="text-sm font-semibold mt-1"
                                                style={{
                                                    color: "#172033",
                                                }}
                                            >
                                                {project.members?.length || 0}
                                            </p>

                                        </div>

                                    </div>


                                    {/* Actions */}

                                    <div className="flex gap-3 mt-6">

                                        {/* View */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                navigate(
                                                    `/projects/${project._id}`
                                                )
                                            }
                                            className="flex-1 rounded-lg border px-4 py-2 text-sm font-semibold transition"
                                            style={{
                                                backgroundColor: "#FFFFFF",
                                                borderColor: "#2563EB",
                                                color: "#2563EB",
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor =
                                                    "#EFF6FF";
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor =
                                                    "#FFFFFF";
                                            }}
                                        >
                                            View
                                        </button>


                                        {/* Delete */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleDelete(
                                                    project._id
                                                )
                                            }
                                            className="rounded-lg px-4 py-2 text-sm font-medium transition"
                                            style={{
                                                backgroundColor: "#FEF2F2",
                                                color: "#DC2626",
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor =
                                                    "#FEE2E2";
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor =
                                                    "#FEF2F2";
                                            }}
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </section>

            </main>

        </div>
    );
}


// ==================================================
// Export
// ==================================================

export default Dashboard;