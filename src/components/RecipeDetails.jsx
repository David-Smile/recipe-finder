// src/components/RecipeDetails.jsx
import { useEffect, useState } from 'react';
import useStore from "../store/recipeStore";

export default function RecipeDetails() {
  const selectedRecipe = useStore((state) => state.selectedRecipe);
  const clearSelectedRecipe = useStore((state) => state.clearSelectedRecipe);
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const favorites = useStore((state) => state.favorites);
  const [activeTab, setActiveTab] = useState('ingredients');

  const isFavorite = selectedRecipe ? favorites.some(fav => fav.idMeal === selectedRecipe.idMeal) : false;

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        clearSelectedRecipe();
      }
    };

    if (selectedRecipe) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [selectedRecipe, clearSelectedRecipe]);

  if (!selectedRecipe) return null;

  // Extract ingredients and measurements
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = selectedRecipe[`strIngredient${i}`];
    const measure = selectedRecipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({ ingredient: ingredient.trim(), measure: measure?.trim() || '' });
    }
  }

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      clearSelectedRecipe();
    }
  };

  const handleFavoriteClick = () => {
    toggleFavorite(selectedRecipe);
  };

  return (
    <div 
      className="fixed inset-0 bg-white z-50 overflow-y-auto"
      onClick={handleBackdropClick}
    >
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <button
                onClick={clearSelectedRecipe}
                className="mr-4 p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all duration-200"
              >
                ← Back
              </button>
              <span className="text-2xl font-black text-blue-600">TASTYFINDER</span>
            </div>
            
            <button
              onClick={handleFavoriteClick}
              className={`p-3 rounded-xl transition-all duration-300 shadow-md ${
                isFavorite 
                  ? 'bg-red-500 text-white hover:bg-red-600' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {isFavorite ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Upper Section - Image and Recipe Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Left - Image */}
          <div className="relative">
            <img
              src={selectedRecipe.strMealThumb}
              alt={selectedRecipe.strMeal}
              className="w-full h-96 lg:h-[500px] object-cover rounded-3xl shadow-lg"
            />
          </div>

          {/* Right - Recipe Info */}
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
              {selectedRecipe.strMeal}
            </h1>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              {selectedRecipe.strInstructions ? 
                selectedRecipe.strInstructions.substring(0, 300) + '...' : 
                'A delicious recipe that will satisfy your taste buds and impress your guests with its amazing flavors and perfect presentation.'
              }
            </p>

            {/* Recipe Tags */}
            <div className="flex flex-wrap gap-3">
              {selectedRecipe.strCategory && (
                <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {selectedRecipe.strCategory}
                </span>
              )}
              {selectedRecipe.strArea && (
                <span className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {selectedRecipe.strArea}
                </span>
              )}
            </div>

            {/* Source Link */}
            {selectedRecipe.strSource && (
              <div className="pt-4">
                <a
                  href={selectedRecipe.strSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 font-semibold underline hover:no-underline transition-all duration-300"
                >
                  View Original Recipe →
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Lower Section - Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel */}
          <div className="space-y-8">
            {/* Ingredients Tab */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Ingredients</h2>
              <div className="space-y-3">
                {ingredients.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="font-medium text-gray-800 flex-1">{item.ingredient}</span>
                    {item.measure && (
                      <span className="text-gray-600 text-sm bg-white px-3 py-1 rounded-full border border-gray-200">
                        {item.measure}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Cooking Instructions</h2>
            <div className="space-y-4">
              {selectedRecipe.strInstructions?.split('\n').map((instruction, index) => (
                instruction.trim() && (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 leading-relaxed flex-1">
                      {instruction.trim()}
                    </p>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>

        {/* Video Section */}
        {selectedRecipe.strYoutube && (
          <div className="mt-12 bg-white rounded-3xl shadow-lg p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Video Tutorial</h2>
            <div className="bg-red-50 rounded-2xl p-8 border border-red-200">
              <a
                href={selectedRecipe.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="text-2xl">▶️</span>
                Watch on YouTube
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
