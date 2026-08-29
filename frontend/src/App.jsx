import { useEffect, useState } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

import { getProfile } from "./services/userService";

import CreateProject from "./pages/CreateProject";
import ProjectDetails from "./pages/ProjectDetails";
import ProjectBoard from "./pages/ProjectBoard";
import TaskCreate from "./pages/TaskCreate";
import MyTasks from "./pages/MyTasks";
import Profile from "./pages/Profile";


function Home() {

    const [user, setUser] = useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    // ========================================
    // Fetch Current User Profile
    // ========================================

    useEffect(() => {

        const fetchProfile = async () => {

            try {

                setLoading(true);
                setError("");

                const data =
                    await getProfile();

                setUser(
                    data.user
                );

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


    // ========================================
    // Logout
    // ========================================

    const handleLogout = () => {

        localStorage.removeItem(
            "token"
        );

        window.location.href =
            "/login";

    };


    // ========================================
    // Loading
    // ========================================

    if (loading) {

        return (

            <div
                className="min-h-screen flex items-center justify-center"
                style={{
                    backgroundColor:
                        "#F4F7FB",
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


    // ========================================
    // Error
    // ========================================

    if (error) {

        return (

            <div
                className="min-h-screen flex flex-col items-center justify-center px-4"
                style={{
                    backgroundColor:
                        "#F4F7FB",
                }}
            >

                <div
                    className="w-full max-w-md rounded-2xl border p-6 text-center"
                    style={{
                        backgroundColor:
                            "#FFFFFF",
                        borderColor:
                            "#E2E8F0",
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
                            backgroundColor:
                                "#2563EB",
                        }}
                    >
                        Go to Login
                    </button>

                </div>

            </div>

        );

    }


    // ========================================
    // Profile
    // ========================================

    return (

        <div
            className="min-h-screen"
            style={{
                backgroundColor:
                    "#F4F7FB",
            }}
        >

            {/* ========================================
                Header
            ======================================== */}

            <header
                className="border-b"
                style={{
                    backgroundColor:
                        "#FFFFFF",
                    borderColor:
                        "#E2E8F0",
                }}
            >

                <div className="max-w-6xl mx-auto px-6 py-5">

                    <h1
                        className="text-2xl font-bold"
                        style={{
                            color: "#172033",
                        }}
                    >
                        Profile
                    </h1>

                    <p
                        className="mt-1 text-sm"
                        style={{
                            color: "#64748B",
                        }}
                    >
                        Manage your account information.
                    </p>

                </div>

            </header>


            {/* ========================================
                Main
            ======================================== */}

            <main className="max-w-4xl mx-auto px-6 py-10">

                <div
                    className="rounded-2xl border shadow-sm overflow-hidden"
                    style={{
                        backgroundColor:
                            "#FFFFFF",
                        borderColor:
                            "#E2E8F0",
                    }}
                >

                    {/* ========================================
                        Profile Header
                    ======================================== */}

                    <div
                        className="px-6 py-8 border-b"
                        style={{
                            borderColor:
                                "#E2E8F0",
                        }}
                    >

                        <div className="flex items-center gap-5">

                            {/* Avatar */}

                            <div
                                className="h-16 w-16 rounded-full flex items-center justify-center text-xl font-bold"
                                style={{
                                    backgroundColor:
                                        "#DBEAFE",
                                    color:
                                        "#1D4ED8",
                                }}
                            >
                                {user?.name
                                    ?.charAt(0)
                                    ?.toUpperCase() ||
                                    "U"}
                            </div>


                            <div>

                                <h2
                                    className="text-2xl font-bold"
                                    style={{
                                        color:
                                            "#172033",
                                    }}
                                >
                                    {user?.name ||
                                        "User"}
                                </h2>

                                <p
                                    className="mt-1 text-sm"
                                    style={{
                                        color:
                                            "#64748B",
                                    }}
                                >
                                    {user?.email ||
                                        "No email available"}
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* ========================================
                        Account Information
                    ======================================== */}

                    <div className="px-6 py-8">

                        <h3
                            className="text-lg font-semibold"
                            style={{
                                color:
                                    "#172033",
                            }}
                        >
                            Account Information
                        </h3>


                        <div className="mt-5 grid gap-5 md:grid-cols-2">

                            {/* Name */}

                            <div
                                className="rounded-xl border p-4"
                                style={{
                                    backgroundColor:
                                        "#F8FAFC",
                                    borderColor:
                                        "#E2E8F0",
                                }}
                            >

                                <p
                                    className="text-xs font-semibold uppercase tracking-wide"
                                    style={{
                                        color:
                                            "#94A3B8",
                                    }}
                                >
                                    Full Name
                                </p>

                                <p
                                    className="mt-2 text-sm font-medium"
                                    style={{
                                        color:
                                            "#172033",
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
                                    backgroundColor:
                                        "#F8FAFC",
                                    borderColor:
                                        "#E2E8F0",
                                }}
                            >

                                <p
                                    className="text-xs font-semibold uppercase tracking-wide"
                                    style={{
                                        color:
                                            "#94A3B8",
                                    }}
                                >
                                    Email Address
                                </p>

                                <p
                                    className="mt-2 text-sm font-medium break-all"
                                    style={{
                                        color:
                                            "#172033",
                                    }}
                                >
                                    {user?.email ||
                                        "Not available"}
                                </p>

                            </div>

                        </div>


                        {/* ========================================
                            Logout
                        ======================================== */}

                        <div
                            className="mt-8 flex justify-end border-t pt-6"
                            style={{
                                borderColor:
                                    "#E2E8F0",
                            }}
                        >

                            <button
                                type="button"
                                onClick={
                                    handleLogout
                        
                                }
                                className="rounded-lg px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                                style={{
                                    backgroundColor:
                                        "#DC2626",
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
// ==================================================
// App
// ==================================================

function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* ========================================
                    Public Routes
                ======================================== */}

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />


                {/* ========================================
                    Protected Routes
                ======================================== */}

                <Route
                    element={<ProtectedRoute />}
                >

                    {/* Profile/Home */}

                  <Route
    path="/home"
    element={
        <Profile />
    }
/>

                    {/* Dashboard */}

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />


                    {/* My Tasks */}
<Route
    path="/my-tasks"
    element={<MyTasks />}
/>


                    {/* Create Project */}

                    <Route
                        path="/projects/create"
                        element={<CreateProject />}
                    />



    {/*  Project board */}

<Route
    path="/project-board"
    element={<ProjectBoard />}
/>
                    {/* Project Details */}

                    <Route
                        path="/projects/:id"
                        element={
                            <ProjectDetails />
                        }
                    />


                    {/* Create Task */}

                    <Route
                        path="/projects/:id/tasks/create"
                        element={
                            <TaskCreate />
                        }
                    />

                </Route>

            </Routes>

        </BrowserRouter>
    );
}


export default App;