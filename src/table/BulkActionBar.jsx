import { useState } from "react";
import { Copy, Printer, Trash2, X } from "lucide-react";

export default function BulkActionBar({ count }) {
  const [visible, setVisible] = useState(true);

  if (!count || !visible) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white shadow-lg border border-gray-200 rounded-xl px-6 py-3 flex items-center gap-6 z-50">
      <span className="text-sm text-gray-600">{count} Selected</span>

      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 text-sm text-gray-700 hover:text-black cursor-pointer">
          <Copy className="w-4 h-4" />
          Duplicate
        </button>

        <button className="flex items-center gap-2 text-sm text-gray-700 hover:text-black cursor-pointer">
          <Printer className="w-4 h-4" />
          Print
        </button>

        <button className="flex items-center gap-2 text-sm text-red-600 hover:text-red-900 cursor-pointer">
          <Trash2 className="w-4 h-4" />
          Delete
        </button>
      </div>
      <button
        onClick={() => setVisible(false)}
        className="ml-4 p-1 rounded-full hover:bg-gray-100"
      >
        <X className="w-4 h-4 text-gray-500 hover:text-gray-700 cursor-pointer" />
      </button>
    </div>
  );
}