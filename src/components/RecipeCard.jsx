// src/components/RecipeCard.jsx
import useStore from '../store/recipeStore';

export default function RecipeCard({ recipe }) {
  const { toggleFavorite, favorites, getRecipeById } = useStore();
  
  const isFavorite = favorites.some(fav => fav.idMeal === recipe.idMeal);
  
  const handleCardClick = () => {
    getRecipeById(recipe.idMeal);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavorite(recipe);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-200 hover:border-blue-300 cursor-pointer"
    >
      <div className="relative overflow-hidden">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        
        {/* Heart Icon */}
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-4 right-4 p-3 rounded-full transition-all duration-300 z-10 ${
            isFavorite 
              ? 'bg-red-500 text-white shadow-lg scale-110' 
              : 'bg-white text-gray-600 hover:bg-gray-100 hover:scale-110 shadow-md'
          }`}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
        
        {/* Category Badge */}
        {recipe.strCategory && (
          <div className="absolute top-4 left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
            {recipe.strCategory}
          </div>
        )}
      </div>
      
      <div className="p-6">
        {/* Recipe Title */}
        <h3 className="text-xl font-bold text-gray-800 mb-4 line-clamp-1 group-hover:text-blue-600 transition-colors duration-300">
          {recipe.strMeal}
        </h3>
        
        {/* Area Tag */}
        {recipe.strArea && (
          <div className="mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 border border-green-200">
              🌍 {recipe.strArea}
            </span>
          </div>
        )}
        
        {/* Description */}
        <p className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed">
          {recipe.strInstructions ? 
            recipe.strInstructions.substring(0, 120) + '...' : 
            'A delicious recipe that will satisfy your taste buds and impress your guests with its amazing flavors and perfect presentation.'
          }
        </p>
        
        {/* See Full Details Button */}
        <button
          onClick={handleCardClick}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg shadow-md"
        >
          See Full Details
        </button>
      </div>
    </div>
  );
}
