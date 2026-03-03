import { useState } from "react";
import { RefreshCw, FileDown, Plus } from "lucide-react"; 
import TableTabs from "./TableTabs";
import OrdersTableRow from "./OrdersTableRow";
import BulkActionBar from "./BulkActionBar";
import Pagination from "./Pagination";
import StatsCards from "./StatsCards";

const TABS = ["All", "Incomplete", "Overdue", "Ongoing", "Finished"];
const DATA = [
  { id: 1, order: "ORD1001", customer: "Esther Kiehn", date: "17 Dec 2024", status: "Pending", amount: "10.50", payment: "Unpaid" },
  { id: 2, order: "ORD1002", customer: "Clint Hoppe", date: "16 Dec 2024", status: "Completed", amount: "60.56", payment: "Paid" },
  { id: 3, order: "ORD1003", customer: "Jane Doe", date: "15 Dec 2024", status: "Refunded", amount: "45.00", payment: "Paid" },
  { id: 4, order: "ORD1004", customer: "John Smith", date: "14 Dec 2024", status: "Pending", amount: "32.25", payment: "Unpaid" },
  { id: 5, order: "ORD1005", customer: "Alice Johnson", date: "13 Dec 2024", status: "Completed", amount: "20.00", payment: "Paid" },
  { id: 6, order: "ORD1006", customer: "Bob Brown", date: "12 Dec 2024", status: "Pending", amount: "15.75", payment: "Unpaid" },
  { id: 7, order: "ORD1007", customer: "Mary Lee", date: "11 Dec 2024", status: "Completed", amount: "80.50", payment: "Paid" },
  { id: 8, order: "ORD1008", customer: "Tom Hanks", date: "10 Dec 2024", status: "Refunded", amount: "12.30", payment: "Paid" },
  { id: 9, order: "ORD1009", customer: "Emma Watson", date: "09 Dec 2024", status: "Pending", amount: "22.40", payment: "Unpaid" },
  { id: 10, order: "ORD1010", customer: "Chris Evans", date: "08 Dec 2024", status: "Completed", amount: "55.00", payment: "Paid" },
  { id: 11, order: "ORD1011", customer: "Yomie", date: "08 Jan 2024", status: "Pending", amount: "99.00", payment: "Unpaid" },
  { id: 12, order: "ORD1012", customer: "Steve", date: "08 Feb 2024", status: "Refunded", amount: "52.00", payment: "Paid" },
  { id: 13, order: "ORD1013", customer: "Gautam", date: "08 Mar 2024", status: "Completed", amount: "83.00", payment: "Unpaid" },
];

const ITEMS_PER_PAGE = 10;

export default function OrdersTable() {
  const [activeTab, setActiveTab] = useState("All");
  const [selected, setSelected] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const toggleRow = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const filteredData = DATA.filter(row => {
    if (activeTab === "All") return true;
    if (activeTab === "Incomplete") return row.status !== "Completed";
    return row.status === activeTab;
  });

  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const toggleAll = () => {
    const currentPageIds = paginatedData.map(row => row.id);
    const allSelected = currentPageIds.every(id => selected.includes(id));
    if (allSelected) {
      setSelected(prev => prev.filter(id => !currentPageIds.includes(id)));
    } else {
      setSelected(prev => [...new Set([...prev, ...currentPageIds])]);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
          <h2 className="text-lg font-semibold text-gray-800">All Orders</h2>
          
       <div className="flex items-center gap-2">
  <button className="flex items-center justify-center gap-1.5 px-2 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
    <RefreshCw size={16} />
    <span>Bulk Update Status</span>
  </button>
  <button className="flex items-center justify-center gap-1.5 px-2 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
    <FileDown size={16} />
    <span>Export Orders</span>
  </button>
  <button className="inline-flex items-center justify-center gap-1.5 px-2 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors whitespace-nowrap">
    <Plus size={16} strokeWidth={3} /> {/* Added strokeWidth for better visual balance */}
    <span>Add Order</span>
  </button>
</div>
        </div>
<StatsCards data={filteredData} />
       
        <TableTabs
          tabs={TABS}
          active={activeTab}
          onChange={tab => {
            setActiveTab(tab);
            setCurrentPage(1);
          }}
        />

       
        <BulkActionBar
          count={selected.length}
          onSelectAll={toggleAll}
          totalOnPage={paginatedData.length}
          selectedOnPage={paginatedData.filter(row => selected.includes(row.id)).length}
        />

        {/* Table */}
        <div className="overflow-x-auto mt-4">
          <table className="w-full border-collapse">
            <thead className="text-left text-sm text-gray-500">
              <tr>
                <th className="px-4 py-3">
                  <input
                    type="checkbox"
                    onChange={toggleAll}
                    checked={paginatedData.length > 0 && paginatedData.every(row => selected.includes(row.id))}
                  />
                </th>
                <th className="px-4 py-3">Order Number</th>
                <th className="px-4 py-3">Customer Name</th>
                <th className="px-4 py-3">Order Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Total Amount</th>
                <th className="px-4 py-3">Payment Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map(row => (
                <OrdersTableRow
                  key={row.id}
                  row={row}
                  selected={selected.includes(row.id)}
                  onToggle={toggleRow}
                />
              ))}
            </tbody>
          </table>
        </div>

       
        <Pagination
          totalItems={totalItems}
          itemsPerPage={ITEMS_PER_PAGE}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}