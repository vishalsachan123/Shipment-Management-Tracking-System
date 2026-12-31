import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { Package, User, Mail, Calendar } from "lucide-react";

const Dashboard = () => {

    const { user } = useAuth();


    return (

        <div className="min-h-screen bg-slate-950">

            <Navbar />


            <main className="max-w-7xl mx-auto p-6 md:p-10">

                <div className="mb-10">

                    <p className="text-blue-400 font-medium mb-2">
                        SELLER DASHBOARD
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold text-white">
                        Welcome, {user?.name}!
                    </h1>

                    <p className="text-slate-400 mt-3">
                        Here's your account overview.
                    </p>

                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">


                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

                        <div className="bg-blue-500/10 text-blue-400 w-fit p-3 rounded-xl mb-5">
                            <User size={25}/>
                        </div>

                        <p className="text-slate-400 text-sm">
                            Seller Name
                        </p>

                        <h2 className="text-white text-xl font-semibold mt-2">
                            {user?.name}
                        </h2>

                    </div>


                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

                        <div className="bg-purple-500/10 text-purple-400 w-fit p-3 rounded-xl mb-5">
                            <Mail size={25}/>
                        </div>

                        <p className="text-slate-400 text-sm">
                            Email Address
                        </p>

                        <h2 className="text-white text-lg font-semibold mt-2 break-all">
                            {user?.email}
                        </h2>

                    </div>


                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

                        <div className="bg-green-500/10 text-green-400 w-fit p-3 rounded-xl mb-5">
                            <Package size={25}/>
                        </div>

                        <p className="text-slate-400 text-sm">
                            Seller ID
                        </p>

                        <h2 className="text-white text-xl font-semibold mt-2">
                            #{user?.id}
                        </h2>

                    </div>

                </div>


                <div className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6">

                    <div className="flex items-center gap-3 mb-5">
                        <Calendar className="text-blue-400"/>

                        <h2 className="text-white text-xl font-semibold">
                            Account Information
                        </h2>
                    </div>


                    <div className="space-y-4">

                        <div className="flex justify-between border-b border-slate-800 pb-4">
                            <span className="text-slate-400">Account ID</span>
                            <span className="text-white">{user?.id}</span>
                        </div>

                        <div className="flex justify-between border-b border-slate-800 pb-4">
                            <span className="text-slate-400">Account Status</span>

                            <span className={user?.is_active ? "text-green-400" : "text-red-400"}>
                                {user?.is_active ? "Active" : "Inactive"}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-slate-400">Joined On</span>

                            <span className="text-white">
                                {user?.created_at
                                    ? new Date(user.created_at).toLocaleDateString()
                                    : "-"
                                }
                            </span>
                        </div>

                    </div>

                </div>

            </main>

        </div>

    );

};

export default Dashboard;