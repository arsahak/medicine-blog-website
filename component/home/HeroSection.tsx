import { useState } from "react";

interface Medicine {
  id: number;
  name: string;
  brandName: string;
  genericName: string;
  manufacturer: string;
  dosageForm: string;
  strength: string;
  indication: string;
  drugClass: string;
  price: string;
  image: string;
  description: string;
}

interface HeroSectionProps {
  medicines: Medicine[];
  onSearchChange: (searchTerm: string, selectedFilter: string) => void;
}

const HeroSection = ({ medicines, onSearchChange }: HeroSectionProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filters = [
    "All",
    "Analgesic",
    "Antibiotic",
    "Antihypertensive",
    "Antidiabetic",
    "Proton Pump Inhibitor",
    "Statin",
    "Calcium Channel Blocker",
    "Biguanide",
    "Angiotensin II Receptor Blocker",
    "Macrolide Antibiotic",
    "Fluoroquinolone Antibiotic",
    "Leukotriene Receptor Antagonist",
    "Antihistamine",
    "Dopamine Antagonist",
    "H2 Receptor Antagonist",
    "NSAID",
    "Loop Diuretic",
    "Thiazide Diuretic",
    "Opioid Analgesic",
    "Anticonvulsant",
  ];

  // Handle search and filter changes
  const handleSearchChange = (newSearchTerm: string) => {
    setSearchTerm(newSearchTerm);
    onSearchChange(newSearchTerm, selectedFilter);
  };

  const handleFilterChange = (newFilter: string) => {
    setSelectedFilter(newFilter);
    setIsFilterOpen(false);
    onSearchChange(searchTerm, newFilter);
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Simple Hero Content */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to <span className="text-yellow-300">MedEx</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8">
            Find medicine information, pricing, and details
          </p>
        </div>

        {/* Combined Search Input with Filter */}
        <div className="max-w-2xl mx-auto">
          <div className="relative bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
            {/* Filter Button Inside Input - Left Side */}
            <div className="absolute left-0 top-0 bottom-0 flex items-center pl-3 z-10">
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsFilterOpen(!isFilterOpen);
                  }}
                  className="flex items-center px-3 py-2 bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 text-sm font-medium border border-blue-200 cursor-pointer"
                >
                  <span className="mr-2">{selectedFilter}</span>
                  <svg
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isFilterOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {isFilterOpen && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl z-30 border border-gray-200 max-h-60 overflow-y-auto">
                    <div className="p-2">
                      {filters.map((filter) => (
                        <button
                          key={filter}
                          onClick={() => handleFilterChange(filter)}
                          className={`w-full text-left px-4 py-2 text-sm rounded-md hover:bg-gray-50 transition-colors duration-150 ${
                            selectedFilter === filter
                              ? "bg-blue-50 text-blue-600 font-medium"
                              : "text-gray-700"
                          }`}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Search Input Field */}
            <input
              type="text"
              placeholder="Search medicines by name, brand, or indication..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full px-6 py-4 pl-32 pr-14 text-gray-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg border-0"
              onFocus={() => setIsFilterOpen(false)}
            />

            {/* Search Icon - Right Side */}
            <div className="absolute inset-y-0 right-0 pr-6 flex items-center pointer-events-none">
              <svg
                className="h-6 w-6 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
