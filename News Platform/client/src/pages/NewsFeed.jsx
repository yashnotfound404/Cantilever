import { useEffect, useState } from 'react';
import SearchFilter from '../components/SearchFilter.jsx';
import NewsCard from '../components/NewsCard.jsx';
import { fetchNews } from '../lib/api.js';
import { FaNewspaper, FaExclamationCircle, FaSpinner } from 'react-icons/fa';

export default function NewsFeed() {
  const [params, setParams] = useState({ category: 'general', search: '' });
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async (p = params) => {
    setLoading(true); 
    setError('');
    try {
      const data = await fetchNews(p);
      setArticles(data.articles || []);
    } catch (e) {
      setError('Failed to load news');
    } finally { 
      setLoading(false); 
    }
  };

  useEffect(() => { load(); }, []);

  const onChange = (p) => { setParams(p); load(p); };

  return (
    <div className="pb-10">
      
      {/* Search and filters */}
      <SearchFilter initialCategory={params.category} onChange={onChange} />
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-2">
          <FaNewspaper className="text-blue-600" />
          Top Headlines
          {params.search && <span className="text-gray-500 font-normal text-lg ml-1">• {params.search}</span>}
        </h1>
        <p className="text-gray-600">
          Browse the latest news {params.category !== 'general' ? `in ${params.category}` : ''} 
        </p>
      </div>
      
      {/* Loading state */}
      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="flex flex-col items-center">
            <FaSpinner className="text-blue-600 text-3xl animate-spin mb-3" />
            <p className="text-gray-600">Loading the latest news...</p>
          </div>
        </div>
      )}
      
      {/* Error state */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4 mb-6 flex items-center gap-3">
          <FaExclamationCircle className="text-red-500" />
          <span>{error}</span>
        </div>
      )}
      
      {/* Empty state */}
      {!loading && articles.length === 0 && !error && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
          <FaNewspaper className="text-gray-400 text-4xl mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-700 mb-1">No articles found</h3>
          <p className="text-gray-500">Try changing your search or category filters</p>
        </div>
      )}
      
      {/* News grid with animation for each card */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {!loading && articles.map((a, idx) => (
          <div 
            key={idx} 
            className="opacity-0 animate-fadeIn"
            style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'forwards' }}
          >
            <NewsCard article={a} />
          </div>
        ))}
      </div>
    </div>
  );
}
