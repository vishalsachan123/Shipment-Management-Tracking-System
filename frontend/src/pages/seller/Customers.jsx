import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCustomers, deleteCustomer } from "../../api/customer.api";

const Customers = () => {
  const [customers, setCustomers] = useState([]);

  const load = async () => {
    const data = await getCustomers();
    setCustomers(data);
  };

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const remove = async (id) => {
    if (!window.confirm("Delete this customer?")) return;

    try {
      await deleteCustomer(id);
      await load();
    } catch (err) {
      alert(err.response?.data?.detail || "Unable to delete customer.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Customers</h1>
          <p className="text-slate-500 mt-1">Manage your customers.</p>
        </div>

        <Link
          to="/customers/create"
          className="bg-blue-600 text-white px-4 py-3 rounded-xl"
        >
          Add Customer
        </Link>
      </div>

      <div className="bg-white rounded-2xl border p-5 overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[550px]">
          <thead className="text-slate-500 border-b">
            <tr>
              <th className="py-4">Name</th>
              <th>Phone</th>
              <th>City</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className="border-b last:border-0">
                <td className="py-4 font-semibold">
                  {customer.name || `Customer ${customer.id}`}
                </td>
                <td>{customer.phone}</td>
                <td>{customer.city}</td>
                <td>
                  <button
                    onClick={() => remove(customer.id)}
                    className="text-red-600 font-semibold"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!customers.length && (
          <p className="text-center py-8 text-slate-500">
            No customers found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Customers;