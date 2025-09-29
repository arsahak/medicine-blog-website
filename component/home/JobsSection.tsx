interface Job {
  id: number;
  company: string;
  position: string;
  deadline: string;
  location: string;
  experience: string;
  education: string;
  description: string;
  requirements: string[];
  salary: string;
  type: string;
}

interface JobsSectionProps {
  jobs: Job[];
}

const JobsSection = ({ jobs }: JobsSectionProps) => {
  const formatDeadline = (deadline: string) => {
    const date = new Date(deadline);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays > 0) {
      return `${diffDays} days left`;
    } else if (diffDays === 0) {
      return 'Today';
    } else {
      return 'Expired';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Health & Pharma Jobs</h2>
        <button className="text-blue-600 hover:text-blue-700 font-medium">VIEW MORE</button>
      </div>

      <div className="space-y-4">
        {jobs.map((job) => (
          <div key={job.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium">
                    {job.company}
                  </div>
                  <div className="text-gray-500 text-sm">{job.location}</div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{job.position}</h3>
                <p className="text-gray-600 text-sm mb-3">{job.description}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Experience:</span>
                    <p className="text-gray-600">{job.experience}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Education:</span>
                    <p className="text-gray-600">{job.education}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Salary:</span>
                    <p className="text-gray-600">{job.salary}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Type:</span>
                    <p className="text-gray-600">{job.type}</p>
                  </div>
                </div>

                {job.requirements.length > 0 && (
                  <div className="mt-3">
                    <span className="font-medium text-gray-700 text-sm">Requirements:</span>
                    <ul className="text-gray-600 text-sm mt-1">
                      {job.requirements.slice(0, 3).map((req, index) => (
                        <li key={index} className="flex items-center">
                          <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                          {req}
                        </li>
                      ))}
                      {job.requirements.length > 3 && (
                        <li className="text-blue-600 text-sm">+{job.requirements.length - 3} more...</li>
                      )}
                    </ul>
                  </div>
                )}
              </div>
              
              <div className="text-right ml-4">
                <div className="bg-red-100 text-red-800 px-3 py-1 rounded text-sm font-medium mb-2">
                  Deadline: {formatDeadline(job.deadline)}
                </div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200 text-sm font-medium">
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobsSection;
