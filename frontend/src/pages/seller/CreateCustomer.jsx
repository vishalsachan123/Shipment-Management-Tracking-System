import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCustomer } from "../../api/customer.api";

const CreateCustomer = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postal_code: "",
    country: "India",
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
      await createCustomer(form);
      navigate("/customers");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to create customer.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    ["name", "Full Name"],
    ["email", "Email"],
    ["phone", "Phone"],
    ["address", "Address"],
    ["city", "City"],
    ["state", "State"],
    ["postal_code", "Postal Code"],
    ["country", "Country"],
    ["password", "Login Password"],
  ];

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold">Add Customer</h1>
      <p className="text-slate-500 mt-1 mb-7">
        Create a customer account and save their address.
      </p>

      <form onSubmit={handleSubmit} className="bg-white border rounded-2xl p-6">
        <div className="grid sm:grid-cols-2 gap-5">
          {fields.map(([name, label]) => (
            <div key={name}>
              <label className="text-sm font-semibold block mb-2">
                {label}
              </label>

              <input
                type={name === "password" ? "password" : name === "email" ? "email" : "text"}
                name={name}
                value={form[name]}
                onChange={handleChange}
                required={name !== "email"}
                className="w-full border rounded-xl p-3"
              />
            </div>
          ))}
        </div>

        {error && <p className="text-red-600 mt-4">{error}</p>}

        <button
          disabled={loading}
          className="mt-6 bg-blue-600 text-white rounded-xl px-6 py-3"
        >
          {loading ? "Creating..." : "Create Customer"}
        </button>
      </form>
    </div>
  );
};

export default CreateCustomer;