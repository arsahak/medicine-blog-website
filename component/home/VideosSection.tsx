interface Video {
  id: number;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  uploadDate: string;
}

interface VideosSectionProps {
  videos: Video[];
}

const VideosSection = ({ videos }: VideosSectionProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Featured Videos</h2>
        <button className="text-blue-600 hover:text-blue-700 font-medium">VIEW MORE</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {videos.map((video) => (
          <div key={video.id} className="group cursor-pointer">
            <div className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden mb-3">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 rounded-full p-4 group-hover:bg-white transition-colors">
                  <svg className="w-8 h-8 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
              <div className="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-sm">
                {video.duration}
              </div>
            </div>
            
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                  {video.title}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>{video.views} views</span>
                  <span>{new Date(video.uploadDate).toLocaleDateString('bn-BD')}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideosSection;
