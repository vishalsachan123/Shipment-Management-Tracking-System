const StatusBadge = ({ status }) => {
  const styles = {
    placed: "bg-slate-100 text-slate-700",
    confirmed: "bg-blue-100 text-blue-700",
    picked_up: "bg-indigo-100 text-indigo-700",
    in_transit: "bg-purple-100 text-purple-700",
    out_for_delivery: "bg-amber-100 text-amber-700",
    delivered: "bg-emerald-100 text-emerald-700",
    cancelled: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${
        styles[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status?.replaceAll("_", " ")}
    </span>
  );
};

export default StatusBadge;