// src/components/SearchBar.jsx
import { useState } from "react";
import useStore from "../store/recipeStore";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const setSearchQuery = useStore((state) => state.setSearchQuery);
  const setRecipes = useStore((state) => state.setRecipes);
  const setLoading = useStore((state) => state.setLoading);
  const setError = useStore((state) => state.setError);
  const isLoading = useStore((state) => state.isLoading);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    setSearchQuery(query);
    
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
      const data = await res.json();
      setRecipes(data.meals);
    } catch (error) {
      setError('Failed to fetch recipes');
    }
  };

  return (
    <section className="w-full max-w-6xl mx-auto px-4 mb-20">
      <div className="text-center">
        {/* Hero Heading */}
        <h1 className="text-5xl md:text-7xl font-black text-gray-800 mb-8 leading-tight">
          Explore{' '}
            Recipes
        </h1>
        
        {/* Tagline */}
        <p className="text-xl md:text-2xl text-gray-600 mb-16 max-w-4xl mx-auto leading-relaxed font-medium">
          With Our Easy and Tasty Recipes You can{' '}
          <span className="text-blue-600 font-semibold">Cook like a Pro</span>
        </p>
        
        {/* Search Form */}
        <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
          <div className="relative">
            <div className="relative">
              {/* Search Icon */}
              <div className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              
              {/* Search Input */}
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Recipe e.g Spaghetti"
                className="w-full pl-16 pr-6 py-5 text-xl border-2 border-gray-200 rounded-3xl focus:border-blue-500 focus:outline-none transition-all duration-500 bg-white"
                disabled={isLoading}
              />
              
              {/* Loading Spinner */}
              {isLoading && (
                <div className="absolute right-6 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-7 w-7 border-b-2 border-blue-500"></div>
                </div>
              )}
            </div>
            
            {/* Search Button */}
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="mt-6 w-full md:w-auto px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:-translate-y-1"
            >
              {isLoading ? 'Searching...' : 'Search Recipes'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
