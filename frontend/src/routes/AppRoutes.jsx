import { Routes, Route, Navigate } from "react-router-dom";

import PublicRoute from "./PublicRoute";
import ProtectedRoute from "./ProtectedRoute";

import DashboardLayout from "../layouts/DashboardLayout";

import Login from "../pages/auth/Login";
import DashboardHome from "../pages/DashboardHome";
import TrackShipment from "../pages/tracking/TrackShipment";

import Customers from "../pages/seller/Customers";
import CreateCustomer from "../pages/seller/CreateCustomer";

import Shipments from "../pages/seller/Shipments";
import CreateShipment from "../pages/seller/CreateShipment";

import DeliveryPartners from "../pages/seller/DeliveryPartners";
import CreateDeliveryPartner from "../pages/seller/CreateDeliveryPartner";

import MyShipments from "../pages/customer/MyShipments";
import AssignedShipments from "../pages/delivery-partner/AssignedShipments";

import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Public routes */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
      </Route>

      <Route path="/track" element={<TrackShipment />} />
      <Route path="/track/:trackingNumber" element={<TrackShipment />} />

      {/* All authenticated roles */}
      <Route
        element={
          <ProtectedRoute
            allowedRoles={["seller", "customer", "delivery_partner"]}
          />
        }
      >
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardHome />} />
        </Route>
      </Route>

      {/* Seller routes */}
      <Route
        element={<ProtectedRoute allowedRoles={["seller"]} />}
      >
        <Route element={<DashboardLayout />}>
          <Route path="/customers" element={<Customers />} />
          <Route path="/customers/create" element={<CreateCustomer />} />

          <Route path="/shipments" element={<Shipments />} />
          <Route path="/shipments/create" element={<CreateShipment />} />

          <Route path="/delivery-partners" element={<DeliveryPartners />} />
          <Route
            path="/delivery-partners/create"
            element={<CreateDeliveryPartner />}
          />
        </Route>
      </Route>

      {/* Customer routes */}
      <Route
        element={<ProtectedRoute allowedRoles={["customer"]} />}
      >
        <Route element={<DashboardLayout />}>
          <Route path="/my-shipments" element={<MyShipments />} />
        </Route>
      </Route>

      {/* Delivery partner routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={["delivery_partner"]} />
        }
      >
        <Route element={<DashboardLayout />}>
          <Route
            path="/assigned-shipments"
            element={<AssignedShipments />}
          />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
};

export default AppRoutes;