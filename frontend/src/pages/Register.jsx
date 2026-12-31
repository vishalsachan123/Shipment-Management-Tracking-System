import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Package, User, Mail, Lock } from "lucide-react";

const Register = () => {

    const { register } = useAuth();

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");
        setSubmitting(true);

        try {

            await register(name, email, password);

            setSuccess("Account created successfully!");

            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (err) {

            setError(
                err.response?.data?.detail || "Registration failed"
            );

        } finally {

            setSubmitting(false);

        }
    };


    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-950 p-5">

            <div className="w-full max-w-md bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-xl">

                <div className="flex justify-center mb-6">
                    <div className="bg-blue-600 p-3 rounded-xl text-white">
                        <Package size={30}/>
                    </div>
                </div>

                <h1 className="text-3xl text-white font-bold text-center">
                    Create account
                </h1>

                <p className="text-slate-400 text-center mt-2 mb-8">
                    Start managing your shipments today.
                </p>


                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="text-slate-300 text-sm block mb-2">
                            Full name
                        </label>

                        <div className="flex items-center gap-3 bg-slate-950 border border-slate-700 rounded-xl px-4">
                            <User size={18} className="text-slate-500"/>

                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your name"
                                required
                                minLength={2}
                                maxLength={100}
                                className="w-full bg-transparent py-3 outline-none text-white"
                            />
                        </div>
                    </div>


                    <div>
                        <label className="text-slate-300 text-sm block mb-2">
                            Email address
                        </label>

                        <div className="flex items-center gap-3 bg-slate-950 border border-slate-700 rounded-xl px-4">
                            <Mail size={18} className="text-slate-500"/>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                                className="w-full bg-transparent py-3 outline-none text-white"
                            />
                        </div>
                    </div>


                    <div>
                        <label className="text-slate-300 text-sm block mb-2">
                            Password
                        </label>

                        <div className="flex items-center gap-3 bg-slate-950 border border-slate-700 rounded-xl px-4">
                            <Lock size={18} className="text-slate-500"/>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Minimum 8 characters"
                                required
                                minLength={8}
                                maxLength={128}
                                className="w-full bg-transparent py-3 outline-none text-white"
                            />
                        </div>
                    </div>


                    {error && (
                        <p className="text-red-400 text-sm">{error}</p>
                    )}

                    {success && (
                        <p className="text-green-400 text-sm">{success}</p>
                    )}


                    <button
                        disabled={submitting}
                        className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition"
                    >
                        {submitting ? "Creating account..." : "Create account"}
                    </button>

                </form>


                <p className="text-slate-400 text-center mt-7">
                    Already have an account?

                    <Link
                        to="/login"
                        className="text-blue-400 font-semibold ml-2"
                    >
                        Sign in
                    </Link>
                </p>

            </div>

        </div>

    );

};

export default Register;