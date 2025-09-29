import { notFound } from "next/navigation";
import demoData from "../../../data/demo-data.json";

interface MedicineDetailsPageProps {
  params: {
    id: string;
  };
}

export default function MedicineDetailsPage({
  params,
}: MedicineDetailsPageProps) {
  const medicine = demoData.medicines.find(
    (med) => med.id === parseInt(params.id)
  );

  if (!medicine) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Medicine Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {medicine.name}
              </h1>
              <button className="text-blue-600 hover:text-blue-700 font-medium mb-4">
                Innovator&apos;s Monograph
              </button>
            </div>

            <div className="w-full lg:w-auto">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Available Brand Names
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <button className="text-blue-600 hover:text-blue-700 font-medium">
                  View All
                </button>
                <select className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>FILTER BY COMPANY</option>
                  <option>{medicine.manufacturer}</option>
                </select>
              </div>

              {/* Brand Information */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-900">
                    {medicine.brandName}
                  </h3>
                  <span className="text-sm text-gray-600">
                    {medicine.strength}
                  </span>
                </div>
                <p className="text-gray-600 mb-2">{medicine.manufacturer}</p>
                <p className="text-lg font-bold text-green-600">
                  {medicine.dosageForm} - ৳ {medicine.price}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Medicine Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Main Information */}
          <div className="space-y-6">
            {/* Indications */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Indications
              </h3>
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-700 leading-relaxed">
                  <strong>Treatment of:</strong> {medicine.indication}
                </p>
                <p className="text-gray-600 text-sm mt-3">
                  For more detailed information, please contact: +880-XXX-XXXXXX
                </p>
              </div>
            </div>

            {/* Pharmacology */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Pharmacology
              </h3>
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-700 leading-relaxed">
                  {medicine.description}. The mechanism of action involves
                  interaction with specific receptors and biochemical pathways
                  that contribute to its therapeutic effects. This medicine
                  works by targeting key physiological processes to achieve the
                  desired clinical outcomes.
                </p>
              </div>
            </div>

            {/* Dosage & Administration */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Dosage & Administration
              </h3>
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>General Guidelines:</strong> This medicine should be
                  used under proper medical supervision.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Recommended Dosage:</strong> {medicine.strength}{" "}
                  {medicine.dosageForm.toLowerCase()} as prescribed by your
                  healthcare provider.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Administration:</strong> Follow the specific
                  instructions provided by your physician or pharmacist.
                </p>
                <p className="text-gray-600 text-sm mt-3">
                  For detailed dosage information, contact: +880-XXX-XXXXXX
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Additional Information */}
          <div className="space-y-6">
            {/* Drug Interactions */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Interactions
              </h3>
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-700 leading-relaxed">
                  This medicine may interact with other medications. Common
                  interactions include cytochrome P450 enzyme inhibitors or
                  inducers. Always inform your healthcare provider about all
                  medications you are taking, including prescription,
                  over-the-counter, and herbal products.
                </p>
                <p className="text-gray-600 text-sm mt-3">
                  <strong>Important:</strong> Consult your doctor before taking
                  with other medicines.
                </p>
              </div>
            </div>

            {/* Contraindications */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Contraindications
              </h3>
              <div className="prose prose-sm max-w-none">
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>
                    Known hypersensitivity to the active ingredient or any
                    excipients
                  </li>
                  <li>Severe liver or kidney impairment</li>
                  <li>
                    Pregnancy and lactation (unless specifically prescribed)
                  </li>
                  <li>Children under 12 years of age</li>
                  <li>Certain cardiovascular conditions</li>
                </ul>
              </div>
            </div>

            {/* Pregnancy & Lactation */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Pregnancy & Lactation
              </h3>
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-700 leading-relaxed">
                  <strong>Pregnancy:</strong> This medicine should be used
                  during pregnancy only if clearly needed and under strict
                  medical supervision.
                </p>
                <p className="text-gray-700 leading-relaxed mt-3">
                  <strong>Lactation:</strong> Small amounts may pass into breast
                  milk. Consider the benefits versus potential risks when
                  deciding whether to use this medicine while breastfeeding.
                </p>
              </div>
            </div>

            {/* Important Notice */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <div className="flex items-start">
                <svg
                  className="w-6 h-6 text-yellow-600 mt-0.5 mr-3 flex-shrink-0"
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
                  <h4 className="font-semibold text-yellow-800 mb-2">
                    Important Notice
                  </h4>
                  <p className="text-yellow-700 text-sm">
                    This information is for educational purposes only and should
                    not replace professional medical advice. Always consult with
                    a qualified healthcare provider before starting, stopping,
                    or changing any medication.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons - Secondary Options */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition duration-200 font-medium">
              Find Nearby Pharmacies
            </button>
            <button className="bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition duration-200 font-medium">
              Check Availability
            </button>
            <button className="bg-gray-100 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-200 transition duration-200 font-medium">
              Share Information
            </button>
            <button className="bg-orange-500 text-white py-3 px-6 rounded-lg hover:bg-orange-600 transition duration-200 font-medium">
              Compare Prices
            </button>
          </div>
          <p className="text-center text-gray-500 text-sm mt-4">
            Need to purchase? Use these options to find the best deals and
            availability
          </p>
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return demoData.medicines.map((medicine) => ({
    id: medicine.id.toString(),
  }));
}
