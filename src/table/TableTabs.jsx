export default function TableTabs({ tabs, active, onChange }) {
  return (
    <div className="flex gap-6 border-b border-gray-200 mb-4">
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`pb-3 text-sm font-medium relative
            ${active === tab
              ? "text-blue-600 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-blue-600"
              : "text-gray-500 hover:text-gray-700"
            }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}