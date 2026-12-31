import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

import { getShipments } from "../../api/shipment.api";
import StatusBadge from "../../components/common/StatusBadge";

const Shipments = () => {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getShipments()
      .then(setShipments)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Shipments</h1>
          <p className="text-slate-500 mt-1">
            Manage all your shipments.
          </p>
        </div>

        <Link
          to="/shipments/create"
          className="bg-blue-600 text-white px-4 py-3 rounded-xl flex items-center gap-2"
        >
          <Plus size={18} />
          Create Shipment
        </Link>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 overflow-x-auto">
        {loading ? (
          <p>Loading shipments...</p>
        ) : (
          <table className="w-full text-sm text-left min-w-[600px]">
            <thead className="text-slate-500 border-b">
              <tr>
                <th className="py-4">Tracking Number</th>
                <th>Content</th>
                <th>Destination</th>
                <th>Weight</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {shipments.map((item) => (
                <tr key={item.id} className="border-b last:border-0">
                  <td className="py-4 font-semibold">
                    {item.tracking_number}
                  </td>
                  <td>{item.content}</td>
                  <td>{item.destination}</td>
                  <td>{item.weight} kg</td>
                  <td><StatusBadge status={item.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!loading && shipments.length === 0 && (
          <p className="text-center text-slate-500 py-8">
            No shipments found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Shipments;