import { useEffect, useState } from "react";
import {
  Package,
  Users,
  Truck,
  CheckCircle,
} from "lucide-react";

import { getShipments } from "../../api/shipment.api";
import { getCustomers } from "../../api/customer.api";
import { getDeliveryPartners } from "../../api/deliveryPartner.api";

import StatCard from "../../components/common/StatCard";
import StatusBadge from "../../components/common/StatusBadge";

const SellerDashboard = () => {
  const [shipments, setShipments] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [shipmentData, customerData, partnerData] =
          await Promise.all([
            getShipments(),
            getCustomers(),
            getDeliveryPartners(),
          ]);

        setShipments(shipmentData);
        setCustomers(customerData);
        setPartners(partnerData);
      } catch (err) {
        setError("Unable to load dashboard information.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const delivered = shipments.filter(
    (s) => s.status === "delivered"
  ).length;

  const pending = shipments.filter(
    (s) => !["delivered", "cancelled"].includes(s.status)
  ).length;

  if (loading) {
    return <p className="text-slate-500">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard Overview
        </h1>
        <p className="text-slate-500 mt-1">
          Here's what's happening with your shipments today.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title="Total Shipments"
          value={shipments.length}
          icon={Package}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Total Customers"
          value={customers.length}
          icon={Users}
          color="bg-purple-100 text-purple-600"
        />

        <StatCard
          title="Delivery Partners"
          value={partners.length}
          icon={Truck}
          color="bg-amber-100 text-amber-600"
        />

        <StatCard
          title="Delivered"
          value={delivered}
          icon={CheckCircle}
          color="bg-emerald-100 text-emerald-600"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="font-bold text-lg text-slate-800">
                Recent Shipments
              </h2>
              <p className="text-sm text-slate-500">
                Your latest shipment activity
              </p>
            </div>

            <span className="text-sm text-blue-600 font-semibold">
              {shipments.length} total
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-slate-500 border-b">
                <tr>
                  <th className="py-3">Tracking ID</th>
                  <th>Destination</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {shipments.slice(0, 6).map((shipment) => (
                  <tr key={shipment.id} className="border-b last:border-0">
                    <td className="py-4 font-semibold text-slate-800">
                      {shipment.tracking_number}
                    </td>
                    <td className="text-slate-600">
                      {shipment.destination}
                    </td>
                    <td>
                      <StatusBadge status={shipment.status} />
                    </td>
                  </tr>
                ))}

                {shipments.length === 0 && (
                  <tr>
                    <td colSpan="3" className="py-8 text-center text-slate-500">
                      No shipments created yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-bold text-lg text-slate-800">
            Shipment Summary
          </h2>

          <div className="mt-6 space-y-5">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Pending</span>
                <span className="font-semibold">{pending}</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500"
                  style={{
                    width: `${shipments.length ? pending / shipments.length * 100 : 0}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Delivered</span>
                <span className="font-semibold">{delivered}</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500"
                  style={{
                    width: `${shipments.length ? delivered / shipments.length * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;