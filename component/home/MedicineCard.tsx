"use client";

import Link from "next/link";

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

interface MedicineCardProps {
  medicine: Medicine;
}

const MedicineCard = ({ medicine }: MedicineCardProps) => {
  return (
    <Link href={`/medicine/${medicine.id}`} className="block group">
      <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 cursor-pointer h-full transform hover:-translate-y-1">
        <div className="p-6 h-full flex flex-col">
          {/* Header with brand name and price */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors duration-200">
                {medicine.brandName}
              </h3>
              <p className="text-gray-500 text-sm font-medium">
                {medicine.genericName}
              </p>
            </div>
            <div className="text-right ml-4">
              <div className="bg-green-600/30 text-black px-3 py-1 rounded-lg text-sm">
                ৳{medicine.price}
              </div>
            </div>
          </div>

          {/* Medicine details - Clean minimal style */}
          <div className="flex-1 mb-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mr-3"></div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    Strength
                  </p>
                </div>
                <p className="text-gray-900 font-semibold text-sm">
                  {medicine.strength}
                </p>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mr-3"></div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    Form
                  </p>
                </div>
                <p className="text-gray-900 font-semibold text-sm">
                  {medicine.dosageForm}
                </p>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mr-3"></div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    Class
                  </p>
                </div>
                <p className="text-gray-900 font-semibold text-sm">
                  {medicine.drugClass}
                </p>
              </div>
            </div>
          </div>

          {/* Action section */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <div className="text-xs text-gray-400">
              <span className="font-medium">By:</span>{" "}
              {medicine.manufacturer.split(" ")[0]}
            </div>
            <div className="bg-blue-600 text-white py-2 px-6 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all duration-200">
              View Details →
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MedicineCard;
