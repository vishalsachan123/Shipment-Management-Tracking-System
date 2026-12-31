import { useEffect, useState } from "react";
import { Package, CheckCircle, Truck } from "lucide-react";

import { getMyPartnerShipments } from "../../api/shipment.api";
import StatCard from "../../components/common/StatCard";
import StatusBadge from "../../components/common/StatusBadge";

const PartnerDashboard = () => {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyPartnerShipments()
      .then(setShipments)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading assigned shipments...</p>;

  const delivered = shipments.filter(
    (s) => s.status === "delivered"
  ).length;

  const active = shipments.filter(
    (s) => !["delivered", "cancelled"].includes(s.status)
  ).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Delivery Dashboard
        </h1>
        <p className="text-slate-500 mt-1">
          Manage your assigned deliveries.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        <StatCard title="Assigned Shipments" value={shipments.length} icon={Package} color="bg-blue-100 text-blue-600" />
        <StatCard title="Active Deliveries" value={active} icon={Truck} color="bg-amber-100 text-amber-600" />
        <StatCard title="Completed" value={delivered} icon={CheckCircle} color="bg-emerald-100 text-emerald-600" />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="font-bold text-lg mb-5">Assigned Shipments</h2>

        {shipments.map((shipment) => (
          <div
            key={shipment.id}
            className="flex flex-wrap justify-between gap-3 border-b last:border-0 py-4"
          >
            <div>
              <p className="font-semibold">{shipment.tracking_number}</p>
              <p className="text-sm text-slate-500 mt-1">
                {shipment.destination}
              </p>
            </div>

            <StatusBadge status={shipment.status} />
          </div>
        ))}

        {!shipments.length && (
          <p className="text-slate-500">No assigned shipments yet.</p>
        )}
      </div>
    </div>
  );
};

export default PartnerDashboard;