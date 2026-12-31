import { useState } from "react";
import { Search, Package, MapPin, Calendar } from "lucide-react";

import { trackShipment } from "../../api/tracking.api";
import StatusBadge from "../../components/common/StatusBadge";

const TrackShipment = () => {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [shipment, setShipment] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setShipment(null);

    try {
      const data = await trackShipment(trackingNumber.trim());
      setShipment(data);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Shipment not found."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-5 py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center text-white mb-10">
          <Package size={42} className="mx-auto text-blue-400 mb-4" />

          <h1 className="text-3xl md:text-4xl font-bold">
            Track Your Shipment
          </h1>

          <p className="text-slate-400 mt-3">
            Enter your tracking number to get the latest delivery updates.
          </p>
        </div>

        <form
          onSubmit={handleTrack}
          className="bg-white rounded-2xl p-3 flex gap-2 shadow-xl"
        >
          <input
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            placeholder="Enter tracking number"
            className="flex-1 min-w-0 p-3 outline-none"
            required
          />

          <button
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-xl flex items-center gap-2"
          >
            <Search size={18} />
            {loading ? "Searching..." : "Track"}
          </button>
        </form>

        {error && (
          <p className="text-red-300 text-center mt-5">{error}</p>
        )}

        {shipment && (
          <div className="mt-8 bg-white rounded-2xl p-6 md:p-8">
            <div className="flex flex-wrap justify-between gap-4 border-b pb-5">
              <div>
                <p className="text-sm text-slate-500">
                  Tracking Number
                </p>
                <h2 className="font-bold text-lg mt-1">
                  {shipment.tracking_number}
                </h2>
              </div>

              <StatusBadge status={shipment.status} />
            </div>

            <div className="grid sm:grid-cols-2 gap-5 py-6">
              <div className="flex gap-3">
                <MapPin className="text-blue-600" />
                <div>
                  <p className="text-sm text-slate-500">Destination</p>
                  <p className="font-semibold">{shipment.destination}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Calendar className="text-blue-600" />
                <div>
                  <p className="text-sm text-slate-500">
                    Estimated Delivery
                  </p>
                  <p className="font-semibold">
                    {shipment.estimated_delivery
                      ? new Date(shipment.estimated_delivery).toLocaleDateString()
                      : "Not available"}
                  </p>
                </div>
              </div>
            </div>

            <h3 className="font-bold text-lg mb-5">Tracking History</h3>

            <div className="space-y-5">
              {shipment.tracking_events?.map((event) => (
                <div key={event.id} className="flex gap-4">
                  <div className="h-3 w-3 mt-2 rounded-full bg-blue-600 shrink-0" />

                  <div>
                    <p className="font-semibold capitalize">
                      {event.status?.replaceAll("_", " ")}
                    </p>

                    <p className="text-sm text-slate-500">
                      {event.description || "Status updated"}
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      {new Date(event.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}

              {!shipment.tracking_events?.length && (
                <p className="text-slate-500">No tracking events available.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackShipment;