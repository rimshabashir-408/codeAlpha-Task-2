
import { useNavigate } from "react-router-dom";

import { useState } from "react";
import { loginUser } from "../services/authService.js";

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));

        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        // Validate required fields
        if (!formData.email || !formData.password) {
            setError("Please fill in all fields.");
            return;
        }

        try {
            setLoading(true);

            // Send login request to backend
            const data = await loginUser(formData);

            // Store JWT token
            localStorage.setItem("token", data.token);

            console.log("Login successful:", data);
    // Redirect to protected Home page
    navigate("/dashboard")
            // Clear form
            setFormData({
                email: "",
                password: "",
            });

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center px-4 py-8">

            <div className="w-full max-w-md">

                {/* Header */}
                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-slate-900">
                        Project Management Tool
                    </h1>

                    <p className="mt-2 text-slate-600">
                        Welcome back! Please login to your account.
                    </p>

                </div>

                {/* Login Card */}
                <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">

                    <h2 className="text-2xl font-semibold text-slate-900 mb-6">
                        Login
                    </h2>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        {/* Email */}
                        <div>

                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-slate-700 mb-2"
                            >
                                Email Address
                            </label>

                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                        {/* Password */}
                        <div>

                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-slate-700 mb-2"
                            >
                                Password
                            </label>

                            <input
                                id="password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default Login;