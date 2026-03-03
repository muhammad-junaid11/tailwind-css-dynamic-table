import { Edit2, Trash2, MoreHorizontal } from "lucide-react";
import { STATUS_STYLES } from "./statusColors";

export default function OrdersTableRow({ row, selected, onToggle }) {
  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50">
      <td className="px-4 py-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onToggle(row.id)}
          className="accent-blue-600"
        />
      </td>

      <td className="px-4 py-3 text-sm text-gray-700">#{row.order}</td>

      <td className="px-4 py-3 text-sm">{row.customer}</td>

      <td className="px-4 py-3 text-sm text-gray-700">{row.date}</td>

      <td className="px-4 py-3">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${STATUS_STYLES[row.status]}`}
        >
          {row.status}
        </span>
      </td>

      <td className="px-4 py-3 text-sm">${row.amount}</td>

      <td className="px-4 py-3 text-sm">{row.payment}</td>

      {/* Action buttons */}
      <td className="px-4 py-3 text-right flex justify-start items-center gap-2">
        <button className="p-1 rounded hover:bg-gray-100">
          <Edit2 className="w-4 h-4 text-blue-500 hover:text-blue-700" />
        </button>

        <button className="p-1 rounded hover:bg-gray-100">
          <Trash2 className="w-4 h-4 text-red-500 hover:text-red-700" />
        </button>

        <button className="p-1 rounded hover:bg-gray-100">
          <MoreHorizontal className="w-4 h-4 text-gray-400 hover:text-gray-600" />
        </button>
      </td>
    </tr>
  );
}