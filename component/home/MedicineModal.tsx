"use client";

import { useEffect, useState } from "react";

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

interface MedicineModalProps {
  medicine: Medicine | null;
  isOpen: boolean;
  onClose: () => void;
}

const MedicineModal = ({ medicine, isOpen, onClose }: MedicineModalProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = "hidden";
    } else {
      setIsVisible(false);
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !medicine) return null;

  return (
    <div
      className={`fixed inset-0 z-50 ${
        isVisible ? "opacity-100" : "opacity-0"
      } transition-opacity duration-300`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative max-w-4xl mx-auto mt-8 bg-white rounded-lg shadow-xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">{medicine.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Basic Info */}
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Brand Name
                </h3>
                <p className="text-blue-600 font-medium text-xl">
                  {medicine.brandName}
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Generic Name
                </h3>
                <p className="text-gray-700">{medicine.genericName}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Price
                </h3>
                <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg text-2xl font-bold">
                  ৳{medicine.price}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Manufacturer
                  </h4>
                  <p className="text-gray-600">{medicine.manufacturer}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Dosage Form
                  </h4>
                  <p className="text-gray-600">{medicine.dosageForm}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Strength</h4>
                  <p className="text-gray-600">{medicine.strength}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Drug Class
                  </h4>
                  <p className="text-gray-600">{medicine.drugClass}</p>
                </div>
              </div>
            </div>

            {/* Right Column - Description & Indication */}
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Indication
                </h3>
                <p className="text-gray-700">{medicine.indication}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Description
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {medicine.description}
                </p>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <div className="flex items-start">
                  <svg
                    className="w-5 h-5 text-yellow-600 mt-0.5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                    />
                  </svg>
                  <div>
                    <h4 className="font-semibold text-yellow-800">
                      Important Notice
                    </h4>
                    <p className="text-yellow-700 text-sm mt-1">
                      Please consult with a healthcare professional before using
                      any medication. This information is for educational
                      purposes only.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 border-t">
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <button className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition duration-200 font-medium">
                Find Nearby Pharmacies
              </button>
              <button className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition duration-200 font-medium">
                Check Availability
              </button>
              <button className="bg-gray-100 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-200 transition duration-200 font-medium">
                Share Information
              </button>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-orange-500 text-white py-3 px-6 rounded-lg hover:bg-orange-600 transition duration-200 font-medium">
                Compare Prices
              </button>
              <button className="bg-purple-500 text-white py-3 px-6 rounded-lg hover:bg-purple-600 transition duration-200 font-medium">
                View All Brands
              </button>
              <button className="bg-gray-100 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-200 transition duration-200 font-medium">
                Download Info
              </button>
            </div>
            <p className="text-center text-gray-500 text-sm mt-4">
              Need to purchase? Use these options to find the best deals and
              availability
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicineModal;
