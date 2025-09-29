interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  summary: string;
  content: string;
  image: string;
  featured: boolean;
}

interface NewsSectionProps {
  news: NewsItem[];
}

const NewsSection = ({ news }: NewsSectionProps) => {
  const featuredNews = news.filter((item) => item.featured);
  const regularNews = news.filter((item) => !item.featured);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Featured News & Articles
        </h2>
        <button className="text-blue-600 hover:text-blue-700 font-medium">
          VIEW MORE
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Featured News */}
        <div className="space-y-4">
          {featuredNews.map((item) => (
            <div key={item.id} className="border-l-4 border-blue-500 pl-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 cursor-pointer">
                  {item.title}
                </h3>
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                  {item.category}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-2">{item.summary}</p>
              <p className="text-gray-500 text-xs">
                {new Date(item.date).toLocaleDateString("bn-BD")}
              </p>
            </div>
          ))}
        </div>

        {/* Regular News */}
        <div className="space-y-3">
          {regularNews.slice(0, 6).map((item) => (
            <div
              key={item.id}
              className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                    />
                  </svg>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 hover:text-blue-600 cursor-pointer line-clamp-2">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(item.date).toLocaleDateString("bn-BD")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsSection;
