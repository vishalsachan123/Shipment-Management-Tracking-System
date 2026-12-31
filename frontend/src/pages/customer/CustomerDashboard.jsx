import { useEffect, useState } from "react";
import { Package, CheckCircle, Truck } from "lucide-react";

import { getMyCustomerShipments } from "../../api/shipment.api";
import StatCard from "../../components/common/StatCard";
import StatusBadge from "../../components/common/StatusBadge";

const CustomerDashboard = () => {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyCustomerShipments()
      .then(setShipments)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading your shipments...</p>;

  const delivered = shipments.filter(
    (s) => s.status === "delivered"
  ).length;

  const inProgress = shipments.filter(
    (s) => !["delivered", "cancelled"].includes(s.status)
  ).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          My Dashboard
        </h1>
        <p className="text-slate-500 mt-1">
          Track and manage your deliveries.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        <StatCard title="My Shipments" value={shipments.length} icon={Package} color="bg-blue-100 text-blue-600" />
        <StatCard title="In Progress" value={inProgress} icon={Truck} color="bg-amber-100 text-amber-600" />
        <StatCard title="Delivered" value={delivered} icon={CheckCircle} color="bg-emerald-100 text-emerald-600" />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="font-bold text-lg mb-5">My Recent Shipments</h2>

        <div className="space-y-4">
          {shipments.map((shipment) => (
            <div
              key={shipment.id}
              className="flex flex-wrap justify-between gap-3 border-b last:border-0 pb-4"
            >
              <div>
                <p className="font-semibold text-slate-800">
                  {shipment.tracking_number}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {shipment.destination}
                </p>
              </div>

              <StatusBadge status={shipment.status} />
            </div>
          ))}

          {!shipments.length && (
            <p className="text-slate-500">No shipments found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;