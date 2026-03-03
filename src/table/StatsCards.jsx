import { Circle } from "lucide-react";

export default function StatsCards({ data }) {
  const totalOrders = data.length;
  const pendingOrders = data.filter(d => d.status === "Pending").length;
  const completedOrders = data.filter(d => d.status === "Completed").length;
  const refundedOrders = data.filter(d => d.status === "Refunded").length;

  const STATS = [
    { label: "Total Orders", value: totalOrders, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "Pending Orders", value: pendingOrders, color: "text-orange-500", bg: "bg-orange-50" },
    { label: "Shipped Orders", value: completedOrders, color: "text-green-600", bg: "bg-green-50" },
    { label: "Refunded Orders", value: refundedOrders, color: "text-red-500", bg: "bg-red-50" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {STATS.map((stat, index) => (
        <div key={index} className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Circle size={8} className={`fill-current ${stat.color}`} />
            <span className="text-sm text-gray-500 font-medium">{stat.label}</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
        </div>
      ))}
    </div>
  );
}