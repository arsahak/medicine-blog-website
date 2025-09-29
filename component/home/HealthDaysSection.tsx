interface HealthDay {
  id: number;
  name: string;
  date: string;
  description: string;
}

interface HealthDaysSectionProps {
  healthDays: HealthDay[];
}

const HealthDaysSection = ({ healthDays }: HealthDaysSectionProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">International Health Days</h2>
        <button className="text-blue-600 hover:text-blue-700 font-medium">VIEW MORE</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {healthDays.map((day) => (
          <div key={day.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{day.name}</h3>
                <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium mb-2 inline-block">
                  {day.date}
                </div>
                <p className="text-gray-600 text-sm">{day.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HealthDaysSection;
