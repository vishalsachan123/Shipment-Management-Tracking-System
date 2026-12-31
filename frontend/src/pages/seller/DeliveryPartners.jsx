import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getDeliveryPartners,
  deleteDeliveryPartner,
} from "../../api/deliveryPartner.api";

const DeliveryPartners = () => {
  const [partners, setPartners] = useState([]);

  const load = async () => {
    const data = await getDeliveryPartners();
    setPartners(data);
  };

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const remove = async (id) => {
    if (!window.confirm("Deactivate this delivery partner?")) return;

    try {
      await deleteDeliveryPartner(id);
      await load();
    } catch (err) {
      alert(err.response?.data?.detail || "Unable to deactivate partner.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Delivery Partners</h1>
          <p className="text-slate-500 mt-1">
            Manage your delivery team.
          </p>
        </div>

        <Link
          to="/delivery-partners/create"
          className="bg-blue-600 text-white px-4 py-3 rounded-xl"
        >
          Add Partner
        </Link>
      </div>

      <div className="bg-white rounded-2xl border p-5 overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[500px]">
          <thead className="text-slate-500 border-b">
            <tr>
              <th className="py-4">Partner ID</th>
              <th>Phone</th>
              <th>Vehicle Number</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {partners.map((partner) => (
              <tr key={partner.id} className="border-b last:border-0">
                <td className="py-4 font-semibold">#{partner.id}</td>
                <td>{partner.phone}</td>
                <td>{partner.vehicle_number}</td>
                <td>
                  <button
                    onClick={() => remove(partner.id)}
                    className="text-red-600 font-semibold"
                  >
                    Deactivate
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!partners.length && (
          <p className="text-center py-8 text-slate-500">
            No delivery partners found.
          </p>
        )}
      </div>
    </div>
  );
};

export default DeliveryPartners;