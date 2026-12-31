import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createDeliveryPartner } from "../../api/deliveryPartner.api";

const CreateDeliveryPartner = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle_number: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await createDeliveryPartner(form);
      navigate("/delivery-partners");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to create partner.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold">Add Delivery Partner</h1>
      <p className="text-slate-500 mt-1 mb-7">
        Create a login account for your delivery partner.
      </p>

      <form onSubmit={handleSubmit} className="bg-white border rounded-2xl p-6 space-y-5">
        {Object.entries(form).map(([name, value]) => (
          <div key={name}>
            <label className="block text-sm font-semibold mb-2 capitalize">
              {name.replaceAll("_", " ")}
            </label>

            <input
              type={name === "password" ? "password" : name === "email" ? "email" : "text"}
              name={name}
              value={value}
              onChange={handleChange}
              required
              className="w-full border rounded-xl p-3"
            />
          </div>
        ))}

        {error && <p className="text-red-600">{error}</p>}

        <button
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl"
        >
          {loading ? "Creating..." : "Create Partner"}
        </button>
      </form>
    </div>
  );
};

export default CreateDeliveryPartner;