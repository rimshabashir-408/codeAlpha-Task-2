import { useEffect, useState } from "react";

import {
    updateTask,
    deleteTask,
} from "../services/taskService";

import { getProfile } from "../services/userService";
import CommentsSection from "./CommentsSection";


function TaskCard({
    task,
    projectMembers = [],
    projectOwner = null,
    onTaskUpdated,
    onTaskDeleted,
}) {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [currentUserId, setCurrentUserId] = useState(null);
    const [showComments, setShowComments] = useState(false);


    // ========================================
    // Fetch Current User
    // ========================================

    useEffect(() => {

        const fetchCurrentUser = async () => {

            try {

                const data = await getProfile();

                setCurrentUserId(
                    data.user?._id || null
                );

            } catch (error) {

                console.error(
                    "Current user error:",
                    error
                );

            }
        };

        fetchCurrentUser();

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
                color: "#166534",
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
    // Update Status
    // ========================================

    const handleStatusChange = async (e) => {

        const newStatus = e.target.value;

        try {

            setLoading(true);
            setError("");

            const data = await updateTask(
                task._id,
                {
                    status: newStatus,
                }
            );

            if (onTaskUpdated) {
                onTaskUpdated(data.task);
            }

        } catch (error) {

            console.error(
                "Status update error:",
                error
            );

            setError(error.message);

        } finally {

            setLoading(false);

        }
    };


    // ========================================
    // Update Assignee
    // ========================================

    const handleAssigneeChange = async (e) => {

        const selectedUserId = e.target.value;

        try {

            setLoading(true);
            setError("");

            const data = await updateTask(
                task._id,
                {
                    assignee:
                        selectedUserId || null,
                }
            );

            if (onTaskUpdated) {
                onTaskUpdated(data.task);
            }

        } catch (error) {

            console.error(
                "Assignee update error:",
                error
            );

            setError(error.message);

        } finally {

            setLoading(false);

        }
    };


    // ========================================
    // Delete Task
    // ========================================

    const handleDelete = async () => {

    const confirmed = window.confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmed) {
        return;
    }

    try {

        setLoading(true);
        setError("");

        await deleteTask(task._id);

        if (onTaskDeleted) {
            onTaskDeleted(task._id);
        }

    } catch (error) {

        console.error(
            "Delete task error:",
            error
        );

        // ========================================
        // Task Already Deleted / Not Found
        // ========================================

        if (
            error.message === "Task not found" ||
            error.message.includes("not found")
        ) {

            // Remove stale task from UI
            if (onTaskDeleted) {
                onTaskDeleted(task._id);
            }

            return;
        }

        setError(
            error.message ||
            "Failed to delete task."
        );

    } finally {

        setLoading(false);

    }
};

    // ========================================
    // Task Card
    // ========================================

    return (

        <div
            className="rounded-xl border p-5 bg-white shadow-sm"
            style={{
                borderColor: "#E2E8F0",
            }}
        >

            {/* ========================================
                Title + Status
            ======================================== */}

            <div className="flex items-start justify-between gap-3">

                <h3
                    className="text-base font-semibold"
                    style={{
                        color: "#172033",
                    }}
                >
                    {task.title}
                </h3>

                <span
                    className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold"
                    style={getStatusStyle(task.status)}
                >
                    {getStatusLabel(task.status)}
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
                Assignee
            ======================================== */}

            <div className="mt-5">

                <label
                    className="text-xs font-medium uppercase tracking-wide"
                    style={{
                        color: "#64748B",
                    }}
                >
                    Assigned To
                </label>

                <select
                    value={
                        task.assignee?._id ||
                        task.assignee ||
                        ""
                    }
                    onChange={handleAssigneeChange}
                    disabled={loading}
                    className="mt-2 w-full rounded-lg border px-3 py-2 text-sm outline-none"
                    style={{
                        borderColor: "#CBD5E1",
                        color: "#172033",
                        backgroundColor: "#FFFFFF",
                    }}
                >

                    <option value="">
                        Unassigned
                    </option>

                    {projectOwner && (

                        <option
                            value={
                                projectOwner._id ||
                                projectOwner
                            }
                        >
                            {projectOwner.name ||
                                projectOwner.email ||
                                "Project Owner"}{" "}
                            (Owner)
                        </option>

                    )}

                    {projectMembers.map((member) => (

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

                    ))}

                </select>

            </div>


            {/* ========================================
                Current Assignee
            ======================================== */}

            <div className="mt-3">

                {task.assignee ? (

                    <div
                        className="flex items-center gap-3 rounded-lg px-3 py-2"
                        style={{
                            backgroundColor: "#F4F7FB",
                        }}
                    >

                        <div
                            className="h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold"
                            style={{
                                backgroundColor: "#DBEAFE",
                                color: "#1D4ED8",
                            }}
                        >
                            {task.assignee.name
                                ?.charAt(0)
                                ?.toUpperCase() || "U"}
                        </div>

                        <div>

                            <p
                                className="text-sm font-medium"
                                style={{
                                    color: "#172033",
                                }}
                            >
                                {task.assignee.name ||
                                    "Unknown User"}
                            </p>

                            {task.assignee.email && (

                                <p
                                    className="text-xs"
                                    style={{
                                        color: "#64748B",
                                    }}
                                >
                                    {task.assignee.email}
                                </p>

                            )}

                        </div>

                    </div>

                ) : (

                    <p
                        className="text-sm"
                        style={{
                            color: "#94A3B8",
                        }}
                    >
                        No member assigned.
                    </p>

                )}

            </div>


            {/* ========================================
                Error
            ======================================== */}

            {error && (

                <div
                    className="mt-4 rounded-lg px-3 py-2 text-xs"
                    style={{
                        backgroundColor: "#FEF2F2",
                        color: "#DC2626",
                    }}
                >
                    {error}
                </div>

            )}


            {/* ========================================
                Status + Delete + Comments
            ======================================== */}

            <div className="flex gap-3 mt-5">

                <select
                    value={task.status}
                    onChange={handleStatusChange}
                    disabled={loading}
                    className="flex-1 rounded-lg border px-3 py-2 text-sm outline-none"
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


                <button
                    type="button"
                    onClick={() =>
                        setShowComments(
                            (previous) => !previous
                        )
                    }
                    className="rounded-lg px-4 py-2 text-sm font-medium"
                    style={{
                        backgroundColor: "#EFF6FF",
                        color: "#2563EB",
                    }}
                >
                    {showComments
                        ? "Hide Comments"
                        : "Comments"}
                </button>


                <button
                    type="button"
                    onClick={handleDelete}
                    disabled={loading}
                    className="rounded-lg px-4 py-2 text-sm font-medium"
                    style={{
                        backgroundColor: "#FEF2F2",
                        color: "#DC2626",
                    }}
                >
                    Delete
                </button>

            </div>


            {/* ========================================
                Comments
            ======================================== */}

            {showComments && (

              <CommentsSection
    taskId={task._id}
    currentUserId={currentUserId}
/>

            )}

        </div>
    );
}


export default TaskCard;