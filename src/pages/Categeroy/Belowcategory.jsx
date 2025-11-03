import { useState } from "react";
import { SlidersHorizontal, Filter } from "lucide-react";

export default function Toolbar() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Latest");

  return (
    <div className="flex justify-between items-center px-6 py-4 mt-5 border-t border-gray-200">
      {/* Filter Button */}
      <button
        onClick={() => setIsFilterOpen(true)}
        className="flex items-center gap-2 text-gray-700 hover:text-black"
      >
        <Filter className="w-5 h-5" />
        <span className="font-medium">Filter</span>
      </button>

      {/* Sort By */}
      <div className="relative">
        <button
          onClick={() => setIsSortOpen((prev) => !prev)}
          className="flex items-center gap-2 text-gray-700 hover:text-black"
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span className="font-medium">Sort By</span>
        </button>

        {/* Dropdown (radio options) */}
        {isSortOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg animate-slideDown z-20">
            {["Latest", "Price Low To High", "Price High To Low", "Discount", "Rating"].map(
              (option) => (
                <label
                  key={option}
                  className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-gray-100"
                >
                  <input
                    type="radio"
                    name="sort"
                    value={option}
                    checked={selectedSort === option}
                    onChange={(e) => setSelectedSort(e.target.value)}
                    className="accent-black"
                  />
                  <span className="text-sm">{option}</span>
                </label>
              )
            )}
          </div>
        )}
      </div>

      {/* Filter Offcanvas */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-30 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setIsFilterOpen(false)}
          ></div>

          {/* Sidebar */}
          <div className="relative bg-white w-72 h-full shadow-lg animate-slideRight">
            <div className="flex justify-between items-center px-4 py-3 border-b">
              <h2 className="text-lg font-semibold">Filters</h2>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="text-gray-600 hover:text-black"
              >
                ✕
              </button>
            </div>

            <div className="p-4 space-y-4">
              {/* Example Filters */}
              <div>
                <h3 className="text-sm font-medium mb-2">Price</h3>
                <input type="range" min="0" max="3000" className="w-full" />
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">Polish</h3>
                {["Silver Polish", "Gold Polish", "Rose Gold Polish"].map((opt) => (
                  <label key={opt} className="flex items-center gap-2 mb-1">
                    <input type="checkbox" className="accent-black" />
                    <span className="text-sm">{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>
        {`
          .animate-slideRight {
            animation: slideRight 0.3s ease forwards;
          }
          @keyframes slideRight {
            from { transform: translateX(-100%); }
            to { transform: translateX(0); }
          }

          .animate-slideDown {
            animation: slideDown 0.3s ease forwards;
          }
          @keyframes slideDown {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}
