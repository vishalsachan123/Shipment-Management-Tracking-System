import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Package, Mail, Lock } from "lucide-react";

const Login = () => {

    const { login } = useAuth();

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSubmitting(true);

        try {

            await login(email, password);

            navigate("/dashboard", { replace: true });

        } catch (err) {

            setError(
                err.response?.data?.detail || "Login failed"
            );

        } finally {

            setSubmitting(false);

        }
    };


    return (

        <div className="min-h-screen flex bg-slate-950">

            {/* Left Section */}

            <div className="hidden lg:flex w-1/2 flex-col justify-between p-12 text-white bg-gradient-to-br from-blue-950 via-slate-900 to-slate-950">

                <div className="flex items-center gap-3">
                    <div className="bg-blue-600 p-2 rounded-xl">
                        <Package size={25} />
                    </div>

                    <h1 className="text-2xl font-bold">
                        ShipFlow
                    </h1>
                </div>

                <div>
                    <h2 className="text-5xl font-bold leading-tight">
                        Manage your shipments.
                        <span className="text-blue-400">
                            {" "}Move your business forward.
                        </span>
                    </h2>

                    <p className="text-slate-400 mt-6 text-lg">
                        A smarter way to manage, track and
                        organize your deliveries.
                    </p>
                </div>

                <p className="text-slate-500 text-sm">
                    © 2026 ShipFlow. All rights reserved.
                </p>

            </div>


            {/* Right Section */}

            <div className="flex-1 flex items-center justify-center p-6">

                <div className="w-full max-w-md">

                    <div className="lg:hidden flex items-center gap-2 text-white mb-10">
                        <Package className="text-blue-500" />
                        <h1 className="text-xl font-bold">ShipFlow</h1>
                    </div>

                    <h2 className="text-3xl font-bold text-white">
                        Welcome back
                    </h2>

                    <p className="text-slate-400 mt-2 mb-8">
                        Login to access your shipment dashboard.
                    </p>


                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block text-sm text-slate-300 mb-2">
                                Email address
                            </label>

                            <div className="flex items-center gap-3 border border-slate-700 rounded-xl px-4 bg-slate-900 focus-within:border-blue-500">
                                <Mail size={18} className="text-slate-500"/>

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    required
                                    className="w-full py-3 bg-transparent outline-none text-white placeholder:text-slate-600"
                                />
                            </div>
                        </div>


                        <div>
                            <label className="block text-sm text-slate-300 mb-2">
                                Password
                            </label>

                            <div className="flex items-center gap-3 border border-slate-700 rounded-xl px-4 bg-slate-900 focus-within:border-blue-500">
                                <Lock size={18} className="text-slate-500"/>

                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    className="w-full py-3 bg-transparent outline-none text-white placeholder:text-slate-600"
                                />
                            </div>
                        </div>


                        {error && (
                            <p className="text-red-400 text-sm">
                                {error}
                            </p>
                        )}


                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition"
                        >
                            {submitting ? "Signing in..." : "Sign in"}
                        </button>

                    </form>


                    <p className="text-slate-400 text-center mt-7">
                        Don't have an account?

                        <Link
                            to="/register"
                            className="text-blue-400 font-semibold ml-2 hover:text-blue-300"
                        >
                            Create account
                        </Link>
                    </p>

                </div>

            </div>

        </div>

    );

};

export default Login;