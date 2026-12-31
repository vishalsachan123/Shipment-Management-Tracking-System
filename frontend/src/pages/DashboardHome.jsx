import { useAuth } from "../context/AuthContext";

import SellerDashboard from "./seller/SellerDashboard";
import CustomerDashboard from "./customer/CustomerDashboard";
import PartnerDashboard from "./delivery-partner/PartnerDashboard";

const DashboardHome = () => {
  const { user } = useAuth();

  switch (user?.role) {
    case "seller":
      return <SellerDashboard />;

    case "customer":
      return <CustomerDashboard />;

    case "delivery_partner":
      return <PartnerDashboard />;

    default:
      return <p>Unknown user role.</p>;
  }
};

export default DashboardHome;