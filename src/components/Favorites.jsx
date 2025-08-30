import { useState } from 'react';
import useStore from '../store/recipeStore';
import RecipeCard from './RecipeCard';

const Favorites = () => {
  const [isOpen, setIsOpen] = useState(false);
  const favorites = useStore((state) => state.favorites);

  if (favorites.length === 0) return null;

  return (
    <section className="w-full max-w-6xl mx-auto px-4 mb-20">
      <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-200">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full text-left group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-red-500 p-3 rounded-2xl shadow-lg">
              <span className="text-3xl">❤️</span>
            </div>
            <h2 className="text-3xl font-black text-gray-800">
              Your{' '}
              <span className="text-red-500">
                Favorites
              </span>{' '}
              ({favorites.length})
            </h2>
          </div>
          <span className={`text-3xl transition-all duration-500 group-hover:scale-110 ${isOpen ? 'rotate-180' : ''}`}>
            ▼
          </span>
        </button>

        {isOpen && (
          <div className="mt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {favorites.map((recipe) => (
                <RecipeCard key={recipe.idMeal} recipe={recipe} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Favorites; 