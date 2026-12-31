import { useEffect, useState } from "react";
import { getMyCustomerShipments } from "../../api/shipment.api";
import StatusBadge from "../../components/common/StatusBadge";

const MyShipments = () => {
  const [shipments, setShipments] = useState([]);

  useEffect(() => {
    getMyCustomerShipments().then(setShipments).catch(console.error);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Shipments</h1>

      <div className="bg-white border rounded-2xl p-5 space-y-4">
        {shipments.map((shipment) => (
          <div key={shipment.id} className="flex flex-wrap justify-between gap-3 border-b last:border-0 pb-4">
            <div>
              <p className="font-semibold">{shipment.tracking_number}</p>
              <p className="text-sm text-slate-500">{shipment.destination}</p>
            </div>
            <StatusBadge status={shipment.status} />
          </div>
        ))}

        {!shipments.length && <p className="text-slate-500">No shipments found.</p>}
      </div>
    </div>
  );
};

export default MyShipments;