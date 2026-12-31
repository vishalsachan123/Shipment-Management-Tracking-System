import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Package,
  Truck,
  PlusCircle,
  LogOut,
  X,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const menu = {
  seller: [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Customers", path: "/customers", icon: Users },
    { name: "Shipments", path: "/shipments", icon: Package },
    { name: "Create Shipment", path: "/shipments/create", icon: PlusCircle },
    { name: "Delivery Partners", path: "/delivery-partners", icon: Truck },
  ],

  customer: [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "My Shipments", path: "/my-shipments", icon: Package },
  ],

  delivery_partner: [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Assigned Shipments", path: "/assigned-shipments", icon: Truck },
  ],
};

const Sidebar = ({ open, setOpen }) => {
  const { user, logout } = useAuth();

  const items = menu[user?.role] || [];

  return (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed z-50 top-0 left-0 h-screen w-64 bg-slate-950 text-white flex flex-col transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        <div className="h-20 px-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <Package className="text-blue-400" size={28} />
            <span className="text-xl font-bold">ShipFlow</span>
          </div>

          <button className="lg:hidden" onClick={() => setOpen(false)}>
            <X />
          </button>
        </div>

        <div className="px-4 py-6">
          <p className="text-xs uppercase tracking-wider text-slate-500 px-3 mb-3">
            Workspace
          </p>

          <nav className="space-y-2">
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  end={item.path === "/dashboard"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-3 rounded-xl transition ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  <Icon size={19} />
                  <span className="text-sm font-medium">{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-slate-800">
          <div className="mb-4 px-3">
            <p className="font-semibold text-sm">{user?.name}</p>
            <p className="text-xs text-slate-400 capitalize mt-1">
              {user?.role?.replaceAll("_", " ")}
            </p>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-red-400 hover:bg-red-500/10"
          >
            <LogOut size={19} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;