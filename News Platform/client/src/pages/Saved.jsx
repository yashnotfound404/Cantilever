import { Link } from 'react-router-dom';
import { FaBookmark, FaSadTear, FaNewspaper } from 'react-icons/fa';

export default function Saved() {
  return (
    <div className="pb-10">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-2">
          <FaBookmark className="text-blue-600" />
          Saved Articles
        </h1>
        <p className="text-gray-600">
          Articles you've bookmarked for later reading
        </p>
      </div>
      
      {/* Empty state */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-12 text-center max-w-2xl mx-auto">
        <div className="flex justify-center mb-4">
          <div className="bg-gray-100 rounded-full p-5 w-20 h-20 flex items-center justify-center">
            <FaSadTear className="text-4xl text-gray-400" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">No saved articles yet</h3>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">
          When you find interesting articles, bookmark them to read later. They'll appear here for easy access.
        </p>
        <div>
          <Link 
            to="/" 
            className="inline-block px-6 py-2.5 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-all duration-200"
          >
            Browse Headlines
          </Link>
        </div>
      </div>
    </div>
  );
}
