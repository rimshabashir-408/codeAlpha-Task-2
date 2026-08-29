import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    createTask,
} from "../services/taskService";

import {
    getProjectById,
} from "../services/projectService";


function TaskCreate() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [project, setProject] = useState(null);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("todo");
    const [assignee, setAssignee] = useState("");

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");


    // ========================================
    // Fetch Project
    // ========================================

    useEffect(() => {

        const fetchProject = async () => {

            try {

                setLoading(true);
                setError("");

                const data = await getProjectById(id);

                setProject(data.project);

            } catch (error) {

                console.error(
                    "Project fetch error:",
                    error
                );

                setError(error.message);

            } finally {

                setLoading(false);
            }
        };

        fetchProject();

    }, [id]);


    // ========================================
    // Create Task
    // ========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setSubmitting(true);
            setError("");

            const taskData = {
                title,
                description,
                status,
                assignee: assignee || null,
            };

            await createTask(id, taskData);

            navigate(`/projects/${id}`);

        } catch (error) {

            console.error(
                "Create task error:",
                error
            );

            setError(error.message);

        } finally {

            setSubmitting(false);
        }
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
                    style={{
                        color: "#64748B",
                    }}
                >
                    Loading project...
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
                className="bg-white border-b"
                style={{
                    borderColor: "#E2E8F0",
                }}
            >

                <div className="max-w-3xl mx-auto px-6 py-5">

                    <button
                        type="button"
                        onClick={() =>
                            navigate(`/projects/${id}`)
                        }
                        className="text-sm font-medium"
                        style={{
                            color: "#2563EB",
                        }}
                    >
                        ← Back to Project Board
                    </button>

                </div>

            </header>


            {/* ========================================
                Form
            ======================================== */}

            <main className="max-w-3xl mx-auto px-6 py-8">

                <div
                    className="bg-white rounded-2xl border p-8 shadow-sm"
                    style={{
                        borderColor: "#E2E8F0",
                    }}
                >

                    <h1
                        className="text-2xl font-bold"
                        style={{
                            color: "#172033",
                        }}
                    >
                        Create Task
                    </h1>

                    <p
                        className="text-sm mt-1"
                        style={{
                            color: "#64748B",
                        }}
                    >
                        Add a new task to {project?.name}
                    </p>


                    {/* ========================================
                        Error
                    ======================================== */}

                    {error && (

                        <div
                            className="mt-6 rounded-lg border px-4 py-3 text-sm"
                            style={{
                                backgroundColor: "#FEF2F2",
                                borderColor: "#FECACA",
                                color: "#DC2626",
                            }}
                        >
                            {error}
                        </div>

                    )}


                    <form
                        onSubmit={handleSubmit}
                        className="mt-6 space-y-5"
                    >

                        {/* ========================================
                            Title
                        ======================================== */}

                        <div>

                            <label
                                className="block text-sm font-medium mb-2"
                                style={{
                                    color: "#172033",
                                }}
                            >
                                Task Title
                            </label>

                            <input
                                type="text"
                                value={title}
                                onChange={(e) =>
                                    setTitle(e.target.value)
                                }
                                placeholder="Enter task title"
                                required
                                className="w-full rounded-lg border px-4 py-3 text-sm outline-none"
                                style={{
                                    borderColor: "#CBD5E1",
                                    color: "#172033",
                                }}
                            />

                        </div>


                        {/* ========================================
                            Description
                        ======================================== */}

                        <div>

                            <label
                                className="block text-sm font-medium mb-2"
                                style={{
                                    color: "#172033",
                                }}
                            >
                                Description
                            </label>

                            <textarea
                                value={description}
                                onChange={(e) =>
                                    setDescription(
                                        e.target.value
                                    )
                                }
                                placeholder="Enter task description"
                                rows="4"
                                className="w-full rounded-lg border px-4 py-3 text-sm outline-none resize-none"
                                style={{
                                    borderColor: "#CBD5E1",
                                    color: "#172033",
                                }}
                            />

                        </div>


                        {/* ========================================
                            Status
                        ======================================== */}

                        <div>

                            <label
                                className="block text-sm font-medium mb-2"
                                style={{
                                    color: "#172033",
                                }}
                            >
                                Status
                            </label>

                            <select
                                value={status}
                                onChange={(e) =>
                                    setStatus(e.target.value)
                                }
                                className="w-full rounded-lg border px-4 py-3 text-sm outline-none bg-white"
                                style={{
                                    borderColor: "#CBD5E1",
                                    color: "#172033",
                                }}
                            >

                                <option value="todo">
                                    To Do
                                </option>

                                <option value="in-progress">
                                    In Progress
                                </option>

                                <option value="done">
                                    Done
                                </option>

                            </select>

                        </div>


                        {/* ========================================
                            Assignee
                        ======================================== */}

                        <div>

                            <label
                                className="block text-sm font-medium mb-2"
                                style={{
                                    color: "#172033",
                                }}
                            >
                                Assign Task
                            </label>

                            <select
                                value={assignee}
                                onChange={(e) =>
                                    setAssignee(e.target.value)
                                }
                                className="w-full rounded-lg border px-4 py-3 text-sm outline-none bg-white"
                                style={{
                                    borderColor: "#CBD5E1",
                                    color: "#172033",
                                }}
                            >

                                <option value="">
                                    Unassigned
                                </option>

                                {/* Project Members */}

                                {project?.members?.map(
                                    (member) => (

                                        <option
                                            key={member._id || member}
                                            value={
                                                member._id || member
                                            }
                                        >
                                            {member.name ||
                                                member.email ||
                                                member}
                                        </option>

                                    )
                                )}

                            </select>

                            <p
                                className="text-xs mt-2"
                                style={{
                                    color: "#64748B",
                                }}
                            >
                                Only project members can be assigned.
                            </p>

                        </div>


                        {/* ========================================
                            Buttons
                        ======================================== */}

                        <div className="flex gap-3 pt-3">

                            <button
                                type="button"
                                onClick={() =>
                                    navigate(
                                        `/projects/${id}`
                                    )
                                }
                                className="flex-1 rounded-lg border px-5 py-3 text-sm font-semibold transition"
                                style={{
                                    backgroundColor: "#FFFFFF",
                                    borderColor: "#CBD5E1",
                                    color: "#172033",
                                }}
                            >
                                Cancel
                            </button>


                            <button
                                type="submit"
                                disabled={submitting}
                                className="flex-1 rounded-lg px-5 py-3 text-sm font-semibold text-white transition"
                                style={{
                                    backgroundColor:
                                        submitting
                                            ? "#93C5FD"
                                            : "#2563EB",
                                }}
                            >
                                {submitting
                                    ? "Creating..."
                                    : "Create Task"}
                            </button>

                        </div>

                    </form>

                </div>

            </main>

        </div>
    );
}


export default TaskCreate;