import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Package, LogOut, LayoutDashboard } from "lucide-react";

const Navbar = () => {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {

        logout();

        navigate("/login", { replace: true });

    };


    return (

        <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4">

            <div className="max-w-7xl mx-auto flex justify-between items-center">

                <Link to="/dashboard" className="flex items-center gap-3">

                    <div className="bg-blue-600 p-2 rounded-lg text-white">
                        <Package size={22}/>
                    </div>

                    <span className="text-xl font-bold text-white">
                        ShipFlow
                    </span>

                </Link>


                <div className="flex items-center gap-6">

                    <Link
                        to="/dashboard"
                        className="flex items-center gap-2 text-slate-300 hover:text-white"
                    >
                        <LayoutDashboard size={18}/>
                        Dashboard
                    </Link>


                    <div className="hidden sm:block text-right">
                        <p className="text-white text-sm font-semibold">
                            {user?.name}
                        </p>

                        <p className="text-slate-400 text-xs">
                            {user?.email}
                        </p>
                    </div>


                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white px-4 py-2 rounded-lg transition"
                    >
                        <LogOut size={17}/>
                        Logout
                    </button>

                </div>

            </div>

        </nav>

    );

};

export default Navbar;xx