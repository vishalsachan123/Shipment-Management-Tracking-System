import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Package, Mail, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(form);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.detail || "Invalid email or password"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-5">
      <div className="w-full max-w-5xl grid md:grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-2xl">

        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-blue-700 to-indigo-950 p-12 text-white">
          <div className="flex items-center gap-3">
            <Package size={32} />
            <span className="text-2xl font-bold">ShipFlow</span>
          </div>

          <div>
            <h1 className="text-4xl font-bold leading-tight">
              Manage shipments.
              <br />
              Deliver with confidence.
            </h1>

            <p className="mt-5 text-blue-100 leading-relaxed">
              One platform to manage customers, delivery partners
              and shipments from a single place.
            </p>
          </div>

          <p className="text-sm text-blue-200">
            Shipment Management Platform
          </p>
        </div>

        <div className="p-8 md:p-12">
          <div className="flex items-center gap-2 text-blue-700 md:hidden mb-10">
            <Package size={28} />
            <span className="text-xl font-bold">ShipFlow</span>
          </div>

          <h2 className="text-3xl font-bold text-slate-900">
            Welcome back
          </h2>

          <p className="text-slate-500 mt-2">
            Enter your credentials to access your account.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <div>
              <label className="text-sm font-semibold text-slate-700">
                Email address
              </label>

              <div className="mt-2 flex items-center border rounded-xl px-4 focus-within:ring-2 focus-within:ring-blue-500">
                <Mail size={18} className="text-slate-400" />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full p-3 outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">
                Password
              </label>

              <div className="mt-2 flex items-center border rounded-xl px-4 focus-within:ring-2 focus-within:ring-blue-500">
                <Lock size={18} className="text-slate-400" />

                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  className="w-full p-3 outline-none"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                {error}
              </p>
            )}

            <button
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-3 rounded-xl font-semibold transition"
            >
              {submitting ? "Signing in..." : "Sign in"}
              {!submitting && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-7">
            Want to track a shipment?{" "}
            <Link to="/track" className="text-blue-600 font-semibold">
              Track here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;