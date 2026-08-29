import { useState } from "react";
import { createTask } from "../services/taskService";

function TaskForm({
    projectId,
    projectMembers = [],
    projectOwner = null,
    onTaskCreated,
    onCancel,
}) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("todo");
    const [assignee, setAssignee] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    // ========================================
    // Submit Task
    // ========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        if (!title.trim()) {

            setError("Task title is required.");

            return;
        }


        try {

            setLoading(true);


            const data = await createTask(
                projectId,
                {
                    title: title.trim(),
                    description: description.trim(),
                    status,
                    assignee: assignee || null,
                }
            );


            if (onTaskCreated) {

                onTaskCreated(data.task);

            }


            // Reset form

            setTitle("");
            setDescription("");
            setStatus("todo");
            setAssignee("");


        } catch (error) {

            console.error(
                "Create task error:",
                error
            );

            setError(
                error.message ||
                "Failed to create task."
            );


        } finally {

            setLoading(false);

        }
    };


    return (

        <div
            className="rounded-2xl border p-6 shadow-sm"
            style={{
                backgroundColor: "#FFFFFF",
                borderColor: "#E2E8F0",
            }}
        >

            {/* ========================================
                Heading
            ======================================== */}

            <h2
                className="text-xl font-semibold"
                style={{
                    color: "#172033",
                }}
            >
                Create New Task
            </h2>


            <p
                className="mt-1 text-sm"
                style={{
                    color: "#64748B",
                }}
            >
                Add a task to this project.
            </p>


            {/* ========================================
                Error
            ======================================== */}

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


            {/* ========================================
                Form
            ======================================== */}

            <form
                onSubmit={handleSubmit}
                className="mt-6 space-y-5"
            >

                {/* ========================================
                    Title
                ======================================== */}

                <div>

                    <label
                        className="block text-sm font-medium"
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
                        disabled={loading}
                        className="mt-2 w-full rounded-lg border px-4 py-3 text-sm outline-none transition"
                        style={{
                            borderColor: "#CBD5E1",
                            color: "#172033",
                            backgroundColor: "#FFFFFF",
                        }}
                    />

                </div>


                {/* ========================================
                    Description
                ======================================== */}

                <div>

                    <label
                        className="block text-sm font-medium"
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
                        disabled={loading}
                        className="mt-2 w-full resize-none rounded-lg border px-4 py-3 text-sm outline-none transition"
                        style={{
                            borderColor: "#CBD5E1",
                            color: "#172033",
                            backgroundColor: "#FFFFFF",
                        }}
                    />

                </div>


                {/* ========================================
                    Status
                ======================================== */}

                <div>

                    <label
                        className="block text-sm font-medium"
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
                        disabled={loading}
                        className="mt-2 w-full rounded-lg border px-4 py-3 text-sm outline-none"
                        style={{
                            borderColor: "#CBD5E1",
                            color: "#172033",
                            backgroundColor: "#FFFFFF",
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
                        className="block text-sm font-medium"
                        style={{
                            color: "#172033",
                        }}
                    >
                        Assign To
                    </label>


                    <select
                        value={assignee}
                        onChange={(e) =>
                            setAssignee(e.target.value)
                        }
                        disabled={loading}
                        className="mt-2 w-full rounded-lg border px-4 py-3 text-sm outline-none"
                        style={{
                            borderColor: "#CBD5E1",
                            color: "#172033",
                            backgroundColor: "#FFFFFF",
                        }}
                    >

                        {/* =================================
                            No Assignee
                        ================================== */}

                        <option value="">
                            No Assignee
                        </option>


                        {/* =================================
                            Project Owner
                        ================================== */}

                        {projectOwner && (

                            <option
                                value={
                                    projectOwner._id ||
                                    projectOwner
                                }
                            >
                                {projectOwner.name
                                    ? `${projectOwner.name} (Owner)`
                                    : projectOwner.email ||
                                      "Project Owner"}
                            </option>

                        )}


                        {/* =================================
                            Project Members
                        ================================== */}

                        {projectMembers.length > 0 && (

                            projectMembers.map((member) => (

                                <option
                                    key={
                                        member._id ||
                                        member
                                    }
                                    value={
                                        member._id ||
                                        member
                                    }
                                >
                                    {member.name ||
                                        member.email ||
                                        member}
                                </option>

                            ))

                        )}

                    </select>


                    {/* =================================
                        Helper Text
                    ================================== */}

                    {projectMembers.length === 0 &&
                        !projectOwner && (

                            <p
                                className="mt-2 text-xs"
                                style={{
                                    color: "#DC2626",
                                }}
                            >
                                No project members are available
                                for assignment.
                            </p>

                        )}


                    {projectMembers.length > 0 && (

                        <p
                            className="mt-2 text-xs"
                            style={{
                                color: "#64748B",
                            }}
                        >
                            Select the project owner or a
                            project member.
                        </p>

                    )}

                </div>


                {/* ========================================
                    Buttons
                ======================================== */}

                <div className="flex gap-3 pt-2">

                    {/* Cancel */}

                    {onCancel && (

                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={loading}
                            className="flex-1 rounded-lg border px-5 py-3 text-sm font-semibold transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                            style={{
                                backgroundColor: "#FFFFFF",
                                borderColor: "#CBD5E1",
                                color: "#172033",
                            }}
                        >
                            Cancel
                        </button>

                    )}


                    {/* Create */}

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 rounded-lg px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        style={{
                            backgroundColor: "#2563EB",
                        }}
                    >
                        {loading
                            ? "Creating..."
                            : "Create Task"}
                    </button>

                </div>

            </form>

        </div>
    );
}


export default TaskForm;