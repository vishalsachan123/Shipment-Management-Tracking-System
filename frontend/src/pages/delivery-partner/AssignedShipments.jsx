import { useEffect, useState } from "react";
import {
  getMyPartnerShipments,
  updatePartnerShipmentStatus,
} from "../../api/shipment.api";
import StatusBadge from "../../components/common/StatusBadge";

const nextStatuses = {
  placed: ["confirmed"],
  confirmed: ["picked_up"],
  picked_up: ["in_transit"],
  in_transit: ["out_for_delivery"],
  out_for_delivery: ["delivered"],
};

const AssignedShipments = () => {
  const [shipments, setShipments] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    const data = await getMyPartnerShipments();
    setShipments(data);
  };

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const updateStatus = async (id, status) => {
    setError("");

    try {
      await updatePartnerShipmentStatus(id, status);
      await load();
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to update status.");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Assigned Shipments</h1>

      {error && <p className="text-red-600">{error}</p>}

      <div className="grid md:grid-cols-2 gap-5">
        {shipments.map((shipment) => (
          <div key={shipment.id} className="bg-white border rounded-2xl p-6">
            <p className="font-bold">{shipment.tracking_number}</p>
            <p className="text-sm text-slate-500 mt-2">
              Destination: {shipment.destination}
            </p>

            <div className="mt-4">
              <StatusBadge status={shipment.status} />
            </div>

            <div className="mt-5">
              <label className="block text-sm font-semibold mb-2">
                Update Status
              </label>

              <select
                disabled={!nextStatuses[shipment.status]?.length}
                value=""
                onChange={(e) => updateStatus(shipment.id, e.target.value)}
                className="w-full border rounded-xl p-3"
              >
                <option value="">Select next status</option>

                {(nextStatuses[shipment.status] || []).map((status) => (
                  <option key={status} value={status}>
                    {status.replaceAll("_", " ")}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}

        {!shipments.length && (
          <p className="text-slate-500">No assigned shipments.</p>
        )}
      </div>
    </div>
  );
};

export default AssignedShipments;