"use client";

import { useEffect, useState } from "react";
import LoadingSpinner from "../common/LoadingSpinner";
import MedicineCard from "./MedicineCard";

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

interface SearchResultsProps {
  medicines: Medicine[];
  searchTerm: string;
  selectedFilter: string;
}

const SearchResults = ({
  medicines,
  searchTerm,
  selectedFilter,
}: SearchResultsProps) => {
  const [filteredMedicines, setFilteredMedicines] =
    useState<Medicine[]>(medicines);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const medicinesPerPage = 12;

  // Filter and search medicines
  useEffect(() => {
    setIsLoading(true);

    // Simulate loading delay
    setTimeout(() => {
      let filtered = medicines;

      // Apply search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        filtered = filtered.filter(
          (medicine) =>
            medicine.brandName.toLowerCase().includes(searchLower) ||
            medicine.genericName.toLowerCase().includes(searchLower) ||
            medicine.name.toLowerCase().includes(searchLower) ||
            medicine.indication.toLowerCase().includes(searchLower) ||
            medicine.manufacturer.toLowerCase().includes(searchLower) ||
            medicine.drugClass.toLowerCase().includes(searchLower)
        );
      }

      // Apply category filter
      if (selectedFilter !== "All") {
        filtered = filtered.filter(
          (medicine) => medicine.drugClass === selectedFilter
        );
      }

      setFilteredMedicines(filtered);
      setCurrentPage(1); // Reset to first page when filtering
      setIsLoading(false);
    }, 300);
  }, [searchTerm, selectedFilter, medicines]);

  // Pagination logic
  const indexOfLastMedicine = currentPage * medicinesPerPage;
  const indexOfFirstMedicine = indexOfLastMedicine - medicinesPerPage;
  const currentMedicines = filteredMedicines.slice(
    indexOfFirstMedicine,
    indexOfLastMedicine
  );
  const totalPages = Math.ceil(filteredMedicines.length / medicinesPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mb-8">
      {/* Results Count */}
      <div className="mb-6">
        <div className="text-sm text-gray-600">
          Showing {indexOfFirstMedicine + 1}-
          {Math.min(indexOfLastMedicine, filteredMedicines.length)} of{" "}
          {filteredMedicines.length} medicines
        </div>
      </div>

      {/* Loading State */}
      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <LoadingSpinner size="lg" text="Searching medicines..." />
        </div>
      ) : (
        <>
          {/* Medicine Cards Grid */}
          {currentMedicines.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {currentMedicines.map((medicine) => (
                <MedicineCard key={medicine.id} medicine={medicine} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg
                  className="mx-auto h-12 w-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.709M15 6.291A7.962 7.962 0 0012 5c-2.34 0-4.29 1.009-5.824 2.709"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No medicines found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search terms or filter options.
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2">
              {/* Previous Button */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              {/* Page Numbers */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-3 py-2 text-sm font-medium rounded-md ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : "text-gray-700 bg-white border border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              {/* Next Button */}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SearchResults;
