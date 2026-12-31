import { Menu, Bell, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ setOpen }) => {
  const { user } = useAuth();

  return (
    <header className="h-20 bg-white border-b border-slate-200 px-5 md:px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setOpen(true)}
          className="lg:hidden text-slate-600"
        >
          <Menu size={24} />
        </button>

        <div className="hidden sm:flex items-center gap-2 bg-slate-100 px-4 py-2.5 rounded-xl">
          <Search size={18} className="text-slate-400" />
          <input
            placeholder="Search shipments..."
            className="bg-transparent outline-none text-sm w-48"
          />
        </div>
      </div>

      <div className="flex items-center gap-5">
        <button className="relative text-slate-500">
          <Bell size={21} />
        </button>

        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              {user?.name}
            </p>
            <p className="text-xs text-slate-500 capitalize">
              {user?.role?.replaceAll("_", " ")}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;