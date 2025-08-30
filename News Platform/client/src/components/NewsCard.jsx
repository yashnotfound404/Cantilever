import { FaClock, FaBookmark, FaShare } from 'react-icons/fa';

export default function NewsCard({ article }) {
  const { title, description, url, imageUrl, source, publishedAt } = article;
  
  // Format date to be more readable
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
    });
  };
  
  // Create a placeholder image if no image URL
  const placeholderImage = !imageUrl || imageUrl === '' ? 
    `https://via.placeholder.com/400x250?text=${encodeURIComponent(source || 'News')}` : 
    imageUrl;

  return (
    <article className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-md transform hover:-translate-y-1">
      <div className="relative">
        {/* Image with gradient overlay */}
        <div className="aspect-video bg-gray-100 overflow-hidden">
          <img 
            src={placeholderImage} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
            onError={(e) => {
              e.currentTarget.src = `https://via.placeholder.com/400x250?text=${encodeURIComponent(source || 'News')}`;
            }} 
          />
        </div>
        
        {/* Source badge */}
        <div className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-medium py-1 px-2 rounded">
          {source || 'News'}
        </div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-lg font-bold leading-tight line-clamp-2 mb-2">{title}</h3>
        
        {description ? (
          <p className="text-sm text-gray-600 line-clamp-3 mb-3">{description}</p>
        ) : null}
        
        <div className="mt-auto pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
            {publishedAt ? (
              <div className="flex items-center gap-1">
                <FaClock className="text-gray-400" />
                <span>{formatDate(publishedAt)}</span>
              </div>
            ) : null}
            
            <div className="flex items-center gap-3">
              <button className="text-gray-400 hover:text-blue-600 transition-colors duration-200">
                <FaBookmark />
              </button>
              <button className="text-gray-400 hover:text-blue-600 transition-colors duration-200">
                <FaShare />
              </button>
            </div>
          </div>
          
          <a 
            href={url} 
            target="_blank" 
            rel="noreferrer" 
            className="block w-full text-center py-2 bg-gray-100 text-blue-600 font-medium rounded hover:bg-blue-600 hover:text-white transition-colors duration-200"
          >
            Read Full Article
          </a>
        </div>
      </div>
    </article>
  );
}
