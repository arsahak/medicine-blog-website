'use client';

import { useState } from 'react';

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
  description: string;
}

interface MedicineComparisonProps {
  medicines: Medicine[];
}

const MedicineComparison = ({ medicines }: MedicineComparisonProps) => {
  const [selectedMedicines, setSelectedMedicines] = useState<Medicine[]>([]);

  const addToComparison = (medicine: Medicine) => {
    if (selectedMedicines.length < 3 && !selectedMedicines.find(m => m.id === medicine.id)) {
      setSelectedMedicines([...selectedMedicines, medicine]);
    }
  };

  const removeFromComparison = (medicineId: number) => {
    setSelectedMedicines(selectedMedicines.filter(m => m.id !== medicineId));
  };

  const clearComparison = () => {
    setSelectedMedicines([]);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Medicine Comparison Tool</h2>
        <div className="flex gap-2">
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            {selectedMedicines.length}/3 Selected
          </span>
          {selectedMedicines.length > 0 && (
            <button
              onClick={clearComparison}
              className="text-red-600 hover:text-red-700 font-medium text-sm"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {selectedMedicines.length === 0 ? (
        <div className="text-center py-8">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Compare Medicines Side by Side</h3>
          <p className="text-gray-600 mb-4">
            Select up to 3 medicines to compare their details, pricing, and specifications
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Property
                </th>
                {selectedMedicines.map((medicine) => (
                  <th key={medicine.id} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center justify-between">
                      <span>{medicine.brandName}</span>
                      <button
                        onClick={() => removeFromComparison(medicine.id)}
                        className="text-red-500 hover:text-red-700 ml-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Generic Name</td>
                {selectedMedicines.map((medicine) => (
                  <td key={medicine.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {medicine.genericName}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Manufacturer</td>
                {selectedMedicines.map((medicine) => (
                  <td key={medicine.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {medicine.manufacturer}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Dosage Form</td>
                {selectedMedicines.map((medicine) => (
                  <td key={medicine.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {medicine.dosageForm}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Strength</td>
                {selectedMedicines.map((medicine) => (
                  <td key={medicine.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {medicine.strength}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Drug Class</td>
                {selectedMedicines.map((medicine) => (
                  <td key={medicine.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {medicine.drugClass}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Price</td>
                {selectedMedicines.map((medicine) => (
                  <td key={medicine.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
                      ৳{medicine.price}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Indication</td>
                {selectedMedicines.map((medicine) => (
                  <td key={medicine.id} className="px-6 py-4 text-sm text-gray-500">
                    {medicine.indication}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Available Medicines to Add */}
      {selectedMedicines.length < 3 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Medicines to Compare</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {medicines
              .filter(med => !selectedMedicines.find(selected => selected.id === med.id))
              .slice(0, 6)
              .map((medicine) => (
                <div key={medicine.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{medicine.brandName}</h4>
                      <p className="text-sm text-gray-600">{medicine.genericName}</p>
                      <p className="text-sm text-blue-600">{medicine.manufacturer}</p>
                    </div>
                    <button
                      onClick={() => addToComparison(medicine)}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition duration-200"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">{medicine.dosageForm} {medicine.strength}</span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                      ৳{medicine.price}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicineComparison;
