import { useState } from 'react';
import { FaSearch, FaFilter, FaAngleDown } from 'react-icons/fa';

const categories = [
  'general', 'technology', 'business', 'entertainment', 'health', 'science', 'sports'
];

const categoryColors = {
  general: 'bg-gray-600',
  technology: 'bg-blue-600',
  business: 'bg-green-600',
  entertainment: 'bg-purple-600',
  health: 'bg-red-600',
  science: 'bg-indigo-600',
  sports: 'bg-yellow-600'
};

export default function SearchFilter({ initialCategory='general', onChange }) {
  const [term, setTerm] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [expanded, setExpanded] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    onChange({ search: term, category });
  };

  const handleCategoryClick = (cat) => {
    setCategory(cat);
    setExpanded(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 mb-6">
      <form onSubmit={submit} className="flex flex-col md:flex-row gap-4 md:items-center">
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FaSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search news..."
            value={term}
            onChange={e=>setTerm(e.target.value)}
            className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
        </div>
        
        <div className="relative">
          <div className="hidden md:block">
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors duration-200"
            >
              <FaFilter className="text-gray-500" />
              <span className="capitalize">{category}</span>
              <FaAngleDown className={`text-gray-500 transform transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
            </button>
            
            {expanded && (
              <div className="absolute mt-1 w-48 bg-white rounded-md shadow-lg z-10 py-1 border border-gray-100 right-0">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 transition-colors duration-150"
                  >
                    <span className={`w-2 h-2 rounded-full ${categoryColors[cat]}`}></span>
                    <span className="capitalize">{cat}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <select 
            value={category} 
            onChange={e=>setCategory(e.target.value)} 
            className="md:hidden w-full px-3 py-2.5 border border-gray-200 rounded-lg bg-white appearance-none"
          >
            {categories.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
          </select>
        </div>
        
        <button 
          type="submit" 
          className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
        >
          Search
        </button>
      </form>
    </div>
  );
}
