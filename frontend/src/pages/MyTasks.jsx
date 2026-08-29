import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getMyTasks } from "../services/taskService";


function MyTasks() {

    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // ========================================
    // Fetch My Tasks
    // ========================================

    useEffect(() => {

        const fetchMyTasks = async () => {

            try {

                setLoading(true);
                setError("");

                const data = await getMyTasks();

                setTasks(data.tasks || []);

            } catch (error) {

                console.error(
                    "My tasks error:",
                    error
                );

                setError(
                    error.message ||
                    "Failed to load your tasks."
                );

            } finally {

                setLoading(false);

            }

        };


        fetchMyTasks();

    }, []);


    // ========================================
    // Status Label
    // ========================================

    const getStatusLabel = (status) => {

        if (status === "in-progress") {
            return "In Progress";
        }

        if (status === "done") {
            return "Done";
        }

        return "To Do";

    };


    // ========================================
    // Status Style
    // ========================================

    const getStatusStyle = (status) => {

        if (status === "done") {

            return {
                backgroundColor: "#DCFCE7",
                color: "#15803D",
            };

        }

        if (status === "in-progress") {

            return {
                backgroundColor: "#DBEAFE",
                color: "#1D4ED8",
            };

        }

        return {
            backgroundColor: "#F1F5F9",
            color: "#475569",
        };

    };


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
                    Loading your tasks...
                </p>

            </div>
        );

    }


    // ========================================
    // UI
    // ========================================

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

                <div className="max-w-7xl mx-auto px-6 py-6">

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


            {/* ========================================
                Main
            ======================================== */}

            <main className="max-w-7xl mx-auto px-6 py-8">

                {/* ========================================
                    Page Heading
                ======================================== */}

                <div className="mb-8">

                    <h1
                        className="text-3xl font-bold"
                        style={{
                            color: "#172033",
                        }}
                    >
                        My Tasks
                    </h1>

                    <p
                        className="mt-2 text-sm"
                        style={{
                            color: "#64748B",
                        }}
                    >
                        View all tasks assigned to you.
                    </p>

                </div>


                {/* ========================================
                    Error
                ======================================== */}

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


                {/* ========================================
                    Empty State
                ======================================== */}

                {tasks.length === 0 ? (

                    <div
                        className="rounded-2xl border p-12 text-center shadow-sm"
                        style={{
                            backgroundColor: "#FFFFFF",
                            borderColor: "#E2E8F0",
                        }}
                    >

                        <h2
                            className="text-xl font-semibold"
                            style={{
                                color: "#172033",
                            }}
                        >
                            No tasks assigned
                        </h2>

                        <p
                            className="mt-2 text-sm"
                            style={{
                                color: "#64748B",
                            }}
                        >
                            Tasks assigned to you will
                            appear here.
                        </p>

                    </div>

                ) : (

                    /* ========================================
                        Task List
                    ======================================== */

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                        {tasks.map((task) => (

                            <div
                                key={task._id}
                                className="rounded-2xl border p-6 shadow-sm"
                                style={{
                                    backgroundColor: "#FFFFFF",
                                    borderColor: "#E2E8F0",
                                }}
                            >

                                {/* ========================================
                                    Task Header
                                ======================================== */}

                                <div className="flex items-start justify-between gap-3">

                                    <h2
                                        className="text-lg font-semibold"
                                        style={{
                                            color: "#172033",
                                        }}
                                    >
                                        {task.title}
                                    </h2>

                                    <span
                                        className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold"
                                        style={getStatusStyle(
                                            task.status
                                        )}
                                    >
                                        {getStatusLabel(
                                            task.status
                                        )}
                                    </span>

                                </div>


                                {/* ========================================
                                    Description
                                ======================================== */}

                                <p
                                    className="mt-3 text-sm leading-relaxed"
                                    style={{
                                        color: "#64748B",
                                    }}
                                >
                                    {task.description ||
                                        "No description provided."}
                                </p>


                                {/* ========================================
                                    Project
                                ======================================== */}

                                <div className="mt-5">

                                    <p
                                        className="text-xs font-medium uppercase tracking-wide"
                                        style={{
                                            color: "#94A3B8",
                                        }}
                                    >
                                        Project
                                    </p>

                                    <p
                                        className="mt-1 text-sm font-semibold"
                                        style={{
                                            color: "#172033",
                                        }}
                                    >
                                        {task.project?.name ||
                                            "Unknown Project"}
                                    </p>

                                </div>


                                {/* ========================================
                                    Assignee
                                ======================================== */}

                                <div className="mt-4">

                                    <p
                                        className="text-xs font-medium uppercase tracking-wide"
                                        style={{
                                            color: "#94A3B8",
                                        }}
                                    >
                                        Assigned To
                                    </p>

                                    <p
                                        className="mt-1 text-sm"
                                        style={{
                                            color: "#475569",
                                        }}
                                    >
                                        {task.assignee?.name ||
                                            task.assignee?.email ||
                                            "You"}
                                    </p>

                                </div>


                                {/* ========================================
                                    Open Project
                                ======================================== */}

                                {task.project?._id && (

                                    <button
                                        type="button"
                                        onClick={() =>
                                            navigate(
                                                `/projects/${task.project._id}`
                                            )
                                        }
                                        className="mt-6 w-full rounded-lg border px-4 py-2.5 text-sm font-semibold transition"
                                        style={{
                                            backgroundColor:
                                                "#FFFFFF",
                                            borderColor:
                                                "#2563EB",
                                            color:
                                                "#2563EB",
                                        }}
                                    >
                                        Open Project
                                    </button>

                                )}

                            </div>

                        ))}

                    </div>

                )}

            </main>

        </div>
    );
}


export default MyTasks;