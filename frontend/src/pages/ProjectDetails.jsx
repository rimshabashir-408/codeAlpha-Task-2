import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    getProjectById,
    addProjectMember,
} from "../services/projectService";

import { getTasks } from "../services/taskService";

import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import socket from "../services/socket";
import NotificationToast from "../components/NotificationToast";


function ProjectDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [project, setProject] = useState(null);
    const [tasks, setTasks] = useState([]);

    const [loading, setLoading] = useState(true);
    const [tasksLoading, setTasksLoading] = useState(true);

    const [error, setError] = useState("");
    const [taskError, setTaskError] = useState("");

    const [showTaskForm, setShowTaskForm] = useState(false);
// ========================================
// Real-Time Notification
// ========================================

const [notification, setNotification] = useState("");
    // ========================================
    // Add Member State
    // ========================================

    const [memberUserId, setMemberUserId] = useState("");
    const [memberLoading, setMemberLoading] = useState(false);
    const [memberError, setMemberError] = useState("");
    const [memberSuccess, setMemberSuccess] = useState("");


    // ========================================
    // Fetch Project
    // ========================================
useEffect(() => {

    socket.emit("join-project", id);

    return () => {
        socket.emit("leave-project", id);
    };

}, [id]);


   // ========================================
    // Fetch Tasks
    // ========================================
    useEffect(() => {

        const fetchProject = async () => {

            try {

                setLoading(true);
                setError("");

                const data = await getProjectById(id);

                setProject(data.project);

            } catch (error) {

                console.error("Project details error:", error);

                setError(error.message);

            } finally {

                setLoading(false);

            }
        };

        fetchProject();

    }, [id]);


       // ========================================
    // Fetch Tasks
    // ========================================
useEffect(() => {
const handleTaskCreated = () => {

    setShowTaskForm(false);

};


    const handleTaskUpdated = (updatedTask) => {

        setTasks((previousTasks) =>
            previousTasks.map((task) =>
                task._id === updatedTask._id
                    ? updatedTask
                    : task
            )
        );
    };


    const handleTaskDeleted = ({ taskId }) => {

        setTasks((previousTasks) =>
            previousTasks.filter(
                (task) => task._id !== taskId
            )
        );
    };


    socket.on(
        "task-created",
        handleTaskCreated
    );

    socket.on(
        "task-updated",
        handleTaskUpdated
    );

    socket.on(
        "task-deleted",
        handleTaskDeleted
    );


    return () => {

        socket.off(
            "task-created",
            handleTaskCreated
        );

        socket.off(
            "task-updated",
            handleTaskUpdated
        );

        socket.off(
            "task-deleted",
            handleTaskDeleted
        );

    };

}, []);

// ========================================
// Auto Hide Notification
// ========================================

useEffect(() => {

    if (!notification) {
        return;
    }

    const timer = setTimeout(() => {

        setNotification("");

    }, 3000);

    return () => {
        clearTimeout(timer);
    };

}, [notification]);
    // ========================================
    // Fetch Tasks
    // ========================================

    useEffect(() => {

        const fetchTasks = async () => {

            try {

                setTasksLoading(true);
                setTaskError("");

                const data = await getTasks(id);

                setTasks(data.tasks || []);

            } catch (error) {

                console.error("Tasks error:", error);

                setTaskError(error.message);

            } finally {

                setTasksLoading(false);

            }
        };

        fetchTasks();

    }, [id]);


    // ========================================
    // Add Project Member
    // ========================================

    const handleAddMember = async (e) => {

        e.preventDefault();

        setMemberError("");
        setMemberSuccess("");

        if (!memberUserId.trim()) {

            setMemberError("Please enter a user ID.");

            return;
        }

        try {

            setMemberLoading(true);

            const data = await addProjectMember(
                id,
                memberUserId.trim()
            );

            // Update project with returned populated project
            setProject(data.project);

            setMemberUserId("");

            setMemberSuccess(
                "Project member added successfully."
            );

        } catch (error) {

            console.error(
                "Add member error:",
                error
            );

            setMemberError(error.message);

        } finally {

            setMemberLoading(false);

        }
    };


    // ========================================
    // Task Created
    // ========================================

    const handleTaskCreated = (newTask) => {

        setTasks((previousTasks) => [
            ...previousTasks,
            newTask,
        ]);

        setShowTaskForm(false);
    };


    // ========================================
    // Task Updated
    // ========================================

    const handleTaskUpdated = (updatedTask) => {

        setTasks((previousTasks) =>
            previousTasks.map((task) =>
                task._id === updatedTask._id
                    ? updatedTask
                    : task
            )
        );
    };


    // ========================================
    // Task Deleted
    // ========================================

    const handleTaskDeleted = (taskId) => {

        setTasks((previousTasks) =>
            previousTasks.filter(
                (task) => task._id !== taskId
            )
        );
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
                <NotificationToast
    message={notification}
/>
                <p
                    className="text-sm"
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
    // Error
    // ========================================

    if (error) {

        return (
            <div
                className="min-h-screen flex flex-col items-center justify-center px-4"
                style={{
                    backgroundColor: "#F4F7FB",
                }}
            >

                <p
                    className="mb-5"
                    style={{
                        color: "#DC2626",
                    }}
                >
                    {error}
                </p>

                <button
                    type="button"
                    onClick={() => navigate("/dashboard")}
                    className="rounded-lg px-5 py-3 text-sm font-semibold text-white"
                    style={{
                        backgroundColor: "#2563EB",
                    }}
                >
                    Back to Dashboard
                </button>

            </div>
        );
    }


    // ========================================
    // Project Not Found
    // ========================================

    if (!project) {

        return (
            <div
                className="min-h-screen flex items-center justify-center"
                style={{
                    backgroundColor: "#F4F7FB",
                }}
            >
                <p style={{ color: "#64748B" }}>
                    Project not found.
                </p>
            </div>
        );
    }


    // ========================================
    // Filter Tasks
    // ========================================

    const todoTasks = tasks.filter(
        (task) => task.status === "todo"
    );

    const inProgressTasks = tasks.filter(
        (task) => task.status === "in-progress"
    );

    const doneTasks = tasks.filter(
        (task) => task.status === "done"
    );


    // ========================================
    // Project Details UI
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

                <div className="max-w-7xl mx-auto px-6 py-5">

                    <button
                        type="button"
                        onClick={() => navigate("/dashboard")}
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
                    Project Information
                ======================================== */}

                <div
                    className="rounded-2xl border p-6 shadow-sm"
                    style={{
                        backgroundColor: "#FFFFFF",
                        borderColor: "#E2E8F0",
                    }}
                >

                    <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">

                        <div>

                            <h1
                                className="text-3xl font-bold"
                                style={{
                                    color: "#172033",
                                }}
                            >
                                {project.name}
                            </h1>

                            <p
                                className="mt-2 max-w-3xl text-sm leading-relaxed"
                                style={{
                                    color: "#64748B",
                                }}
                            >
                                {project.description ||
                                    "No description provided."}
                            </p>

                        </div>


                        {/* Add Task */}

                        <button
                            type="button"
                            onClick={() =>
                                setShowTaskForm(true)
                            }
                            className="rounded-lg px-5 py-3 text-sm font-semibold text-white transition"
                            style={{
                                backgroundColor: "#2563EB",
                            }}
                        >
                            + Add Task
                        </button>

                    </div>


                    {/* ========================================
                        Add Project Member
                    ======================================== */}

                    <div className="mt-8">

                        <h2
                            className="text-sm font-semibold uppercase tracking-wide"
                            style={{
                                color: "#64748B",
                            }}
                        >
                            Add Project Member
                        </h2>

                        <form
                            onSubmit={handleAddMember}
                            className="mt-4 flex flex-col gap-3 sm:flex-row"
                        >

                            <input
                                type="text"
                                value={memberUserId}
                                onChange={(e) =>
                                    setMemberUserId(
                                        e.target.value
                                    )
                                }
                                placeholder="Enter user ID"
                                disabled={memberLoading}
                                className="flex-1 rounded-lg border px-4 py-3 text-sm outline-none"
                                style={{
                                    borderColor: "#CBD5E1",
                                    color: "#172033",
                                    backgroundColor: "#FFFFFF",
                                }}
                            />

                            <button
                                type="submit"
                                disabled={memberLoading}
                                className="rounded-lg px-5 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60"
                                style={{
                                    backgroundColor: "#2563EB",
                                }}
                            >
                                {memberLoading
                                    ? "Adding..."
                                    : "Add Member"}
                            </button>

                        </form>


                        {memberError && (

                            <p
                                className="mt-2 text-sm"
                                style={{
                                    color: "#DC2626",
                                }}
                            >
                                {memberError}
                            </p>

                        )}


                        {memberSuccess && (

                            <p
                                className="mt-2 text-sm"
                                style={{
                                    color: "#16A34A",
                                }}
                            >
                                {memberSuccess}
                            </p>

                        )}

                    </div>


                    {/* ========================================
                        Members
                    ======================================== */}

                    <div className="mt-8">

                        <div className="flex items-center justify-between">

                            <h2
                                className="text-sm font-semibold uppercase tracking-wide"
                                style={{
                                    color: "#64748B",
                                }}
                            >
                                Project Members
                            </h2>

                            <span
                                className="text-sm"
                                style={{
                                    color: "#64748B",
                                }}
                            >
                                {project.members?.length || 0} members
                            </span>

                        </div>


                        {project.members?.length > 0 ? (

                            <div className="mt-3 flex flex-wrap gap-2">

                                {project.members.map((member) => (

                                    <div
                                        key={
                                            member._id || member
                                        }
                                        className="rounded-lg border px-3 py-2 text-sm"
                                        style={{
                                            backgroundColor: "#F8FAFC",
                                            borderColor: "#CBD5E1",
                                            color: "#172033",
                                        }}
                                    >

                                        {member.name ||
                                            member.email ||
                                            member}

                                    </div>

                                ))}

                            </div>

                        ) : (

                            <p
                                className="mt-3 text-sm"
                                style={{
                                    color: "#64748B",
                                }}
                            >
                                No members added yet.
                            </p>

                        )}

                    </div>

                </div>


                {/* ========================================
                    Create Task Form
                ======================================== */}

                {showTaskForm && (

                    <div className="mt-6">

<TaskForm
    projectId={id}
    projectMembers={project.members || []}
    projectOwner={project.owner || null}
    onTaskCreated={handleTaskCreated}
    onCancel={() => setShowTaskForm(false)}
/>
                    </div>

                )}


                {/* ========================================
                    Task Error
                ======================================== */}

                {taskError && (

                    <div
                        className="mt-6 rounded-lg border px-4 py-3 text-sm"
                        style={{
                            backgroundColor: "#FEF2F2",
                            borderColor: "#FECACA",
                            color: "#DC2626",
                        }}
                    >
                        {taskError}
                    </div>

                )}


                {/* ========================================
                    Project Board
                ======================================== */}

                <div className="mt-8">

                    <div className="mb-5">

                        <h2
                            className="text-2xl font-bold"
                            style={{
                                color: "#172033",
                            }}
                        >
                            Project Board
                        </h2>

                        <p
                            className="mt-1 text-sm"
                            style={{
                                color: "#64748B",
                            }}
                        >
                            Manage your project tasks by status.
                        </p>

                    </div>


                    {tasksLoading ? (

                        <div
                            className="rounded-2xl border p-10 text-center"
                            style={{
                                backgroundColor: "#FFFFFF",
                                borderColor: "#E2E8F0",
                            }}
                        >

                            <p
                                className="text-sm"
                                style={{
                                    color: "#64748B",
                                }}
                            >
                                Loading tasks...
                            </p>

                        </div>

                    ) : (

                        <div className="grid gap-6 lg:grid-cols-3">


                            {/* ========================================
                                TODO
                            ======================================== */}

                            <div
                                className="rounded-2xl border p-4"
                                style={{
                                    backgroundColor: "#F8FAFC",
                                    borderColor: "#E2E8F0",
                                }}
                            >

                                <div className="mb-4 flex items-center justify-between">

                                    <h3
                                        className="font-semibold"
                                        style={{
                                            color: "#172033",
                                        }}
                                    >
                                        To Do
                                    </h3>

                                    <span
                                        className="rounded-full px-2.5 py-1 text-xs font-semibold"
                                        style={{
                                            backgroundColor: "#E2E8F0",
                                            color: "#475569",
                                        }}
                                    >
                                        {todoTasks.length}
                                    </span>

                                </div>


                                <div className="space-y-4">

                                    {todoTasks.length > 0 ? (

                                        todoTasks.map((task) => (

                                        <TaskCard
    key={task._id}
    task={task}
    projectMembers={project.members || []}
    projectOwner={project.owner || null}
    onTaskUpdated={handleTaskUpdated}
    onTaskDeleted={handleTaskDeleted}
/>

                                        ))

                                    ) : (

                                        <p
                                            className="py-6 text-center text-sm"
                                            style={{
                                                color: "#64748B",
                                            }}
                                        >
                                            No tasks
                                        </p>

                                    )}

                                </div>

                            </div>


                            {/* ========================================
                                IN PROGRESS
                            ======================================== */}

                            <div
                                className="rounded-2xl border p-4"
                                style={{
                                    backgroundColor: "#F8FAFC",
                                    borderColor: "#E2E8F0",
                                }}
                            >

                                <div className="mb-4 flex items-center justify-between">

                                    <h3
                                        className="font-semibold"
                                        style={{
                                            color: "#172033",
                                        }}
                                    >
                                        In Progress
                                    </h3>

                                    <span
                                        className="rounded-full px-2.5 py-1 text-xs font-semibold"
                                        style={{
                                            backgroundColor: "#DBEAFE",
                                            color: "#1D4ED8",
                                        }}
                                    >
                                        {inProgressTasks.length}
                                    </span>

                                </div>


                                <div className="space-y-4">

                                    {inProgressTasks.length > 0 ? (

                                        inProgressTasks.map((task) => (

                                         <TaskCard
    key={task._id}
    task={task}
    projectMembers={project.members || []}
    projectOwner={project.owner || null}
    onTaskUpdated={handleTaskUpdated}
    onTaskDeleted={handleTaskDeleted}
/>

                                        ))

                                    ) : (

                                        <p
                                            className="py-6 text-center text-sm"
                                            style={{
                                                color: "#64748B",
                                            }}
                                        >
                                            No tasks
                                        </p>

                                    )}

                                </div>

                            </div>


                            {/* ========================================
                                DONE
                            ======================================== */}

                            <div
                                className="rounded-2xl border p-4"
                                style={{
                                    backgroundColor: "#F8FAFC",
                                    borderColor: "#E2E8F0",
                                }}
                            >

                                <div className="mb-4 flex items-center justify-between">

                                    <h3
                                        className="font-semibold"
                                        style={{
                                            color: "#172033",
                                        }}
                                    >
                                        Done
                                    </h3>

                                    <span
                                        className="rounded-full px-2.5 py-1 text-xs font-semibold"
                                        style={{
                                            backgroundColor: "#DCFCE7",
                                            color: "#15803D",
                                        }}
                                    >
                                        {doneTasks.length}
                                    </span>

                                </div>


                                <div className="space-y-4">

                                    {doneTasks.length > 0 ? (

                                        doneTasks.map((task) => (

                                       <TaskCard
    key={task._id}
    task={task}
    projectMembers={project.members || []}
    projectOwner={project.owner || null}
    onTaskUpdated={handleTaskUpdated}
    onTaskDeleted={handleTaskDeleted}
/>

                                        ))

                                    ) : (

                                        <p
                                            className="py-6 text-center text-sm"
                                            style={{
                                                color: "#64748B",
                                            }}
                                        >
                                            No tasks
                                        </p>

                                    )}

                                </div>

                            </div>

                        </div>

                    )}

                </div>

            </main>

        </div>
    );
}


export default ProjectDetails;