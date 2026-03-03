import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Pagination({ totalItems, itemsPerPage, currentPage, onPageChange }) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const start = (currentPage - 1) * itemsPerPage + 1;
  const end = Math.min(currentPage * itemsPerPage, totalItems);

  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    if (
      totalPages <= 5 ||
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - 1 && i <= currentPage + 1)
    ) {
      pageNumbers.push(i);
    } else if (pageNumbers[pageNumbers.length - 1] !== "...") {
      pageNumbers.push("...");
    }
  }


  const prevBold = currentPage > 1;
  const nextBold = currentPage < totalPages;

  return (
    <div className="flex justify-between items-center py-4 font-sans"> {/* font for pagination */}
      <p className="text-sm text-gray-700">
        Showing <span className="font-bold text-black">{start}–</span><span className="font-bold text-black">{end}</span> of <span className="font-bold text-black">{totalItems}</span> entries
      </p>

      <div className="flex gap-2">
        {/* Previous Button */}
        <button
          onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
          className={`flex items-center gap-1 px-3 py-1 text-sm rounded hover:bg-gray-100 ${
            prevBold ? "font-bold text-gray-700" : "font-normal text-gray-500"
          }`}
          disabled={currentPage === 1}
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </button>

        {/* Page Numbers */}
        {pageNumbers.map((num, idx) =>
          num === "..." ? (
            <span key={idx} className="px-2">…</span>
          ) : (
            <button
              key={idx}
              onClick={() => onPageChange(num)}
              className={`px-3 py-1 rounded-md text-sm ${
                num === currentPage
                  ? "bg-blue-600 text-white font-bold"
                  : "text-gray-700 hover:bg-gray-100 font-normal"
              }`}
            >
              {num}
            </button>
          )
        )}

        {/* Next Button */}
        <button
          onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
          className={`flex items-center gap-1 px-3 py-1 text-sm rounded hover:bg-gray-100 ${
            nextBold ? "font-bold text-gray-700" : "font-normal text-gray-500"
          }`}
          disabled={currentPage === totalPages}
        >
          Next
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}