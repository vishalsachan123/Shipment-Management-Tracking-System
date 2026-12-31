import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getCustomers } from "../../api/customer.api";
import { createShipment } from "../../api/shipment.api";

const CreateShipment = () => {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    customer_id: "",
    content: "",
    weight: "",
    destination: "",
    estimated_delivery: "",
  });

  useEffect(() => {
    getCustomers()
      .then(setCustomers)
      .catch(() => setError("Unable to load customers."));
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await createShipment({
        ...form,
        customer_id: Number(form.customer_id),
        weight: Number(form.weight),
        estimated_delivery: form.estimated_delivery
          ? new Date(form.estimated_delivery).toISOString()
          : null,
      });

      navigate("/shipments");
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to create shipment."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold">Create Shipment</h1>
      <p className="text-slate-500 mt-1 mb-7">
        Enter the shipment information below.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-2xl p-6 space-y-5"
      >
        <div>
          <label className="block text-sm font-semibold mb-2">
            Customer
          </label>

          <select
            name="customer_id"
            value={form.customer_id}
            onChange={handleChange}
            required
            className="w-full border rounded-xl p-3"
          >
            <option value="">Select customer</option>

            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name || `Customer #${customer.id}`}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Shipment Content
          </label>

          <input
            name="content"
            value={form.content}
            onChange={handleChange}
            required
            maxLength={200}
            className="w-full border rounded-xl p-3"
            placeholder="e.g. Electronics"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold mb-2">
              Weight (kg)
            </label>

            <input
              type="number"
              step="0.1"
              min="0.1"
              max="25"
              name="weight"
              value={form.weight}
              onChange={handleChange}
              required
              className="w-full border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Destination
            </label>

            <input
              name="destination"
              value={form.destination}
              onChange={handleChange}
              required
              className="w-full border rounded-xl p-3"
              placeholder="City / Address"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Estimated Delivery
          </label>

          <input
            type="datetime-local"
            name="estimated_delivery"
            value={form.estimated_delivery}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-60"
        >
          {loading ? "Creating..." : "Create Shipment"}
        </button>
      </form>
    </div>
  );
};

export default CreateShipment;