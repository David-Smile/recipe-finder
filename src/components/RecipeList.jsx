// src/components/RecipeList.jsx
import RecipeCard from "./RecipeCard";
import useStore from "../store/recipeStore";
import { useEffect } from "react";

export default function RecipeList() {
  const recipes = useStore((state) => state.recipes);
  const searchQuery = useStore((state) => state.searchQuery);
  const isLoading = useStore((state) => state.isLoading);
  const error = useStore((state) => state.error);
  const featuredRecipes = useStore((state) => state.featuredRecipes);
  const fetchFeaturedRecipes = useStore((state) => state.fetchFeaturedRecipes);

  // Fetch featured recipes on component mount
  useEffect(() => {
    if (!searchQuery && featuredRecipes.length === 0) {
      fetchFeaturedRecipes();
    }
  }, [searchQuery, featuredRecipes.length, fetchFeaturedRecipes]);

  if (isLoading) {
    return (
      <section className="w-full max-w-6xl mx-auto px-4 mb-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-6">
            Popular{' '}
            <span className="text-blue-600">
              Recipes
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            From comfort food classics to exotic flavours, our featured recipes are sure to impress.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
              <div className="h-52 bg-gray-200"></div>
              <div className="p-6 space-y-4">
                <div className="h-6 bg-gray-200 rounded-full"></div>
                <div className="h-4 bg-gray-200 rounded-full w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded-full w-1/2"></div>
                <div className="h-12 bg-gray-200 rounded-xl"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="w-full max-w-4xl mx-auto px-4 mb-20 text-center">
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-12 shadow-xl">
          <div className="text-red-600 text-7xl mb-6">⚠️</div>
          <h3 className="text-2xl font-bold text-red-800 mb-4">Oops! Something went wrong</h3>
          <p className="text-red-600 text-lg">{error}</p>
        </div>
      </section>
    );
  }

  if (!searchQuery) {
    return (
      <section className="w-full max-w-6xl mx-auto px-4 mb-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-6">
            Featured{' '}
            <span className="text-blue-600">
              Recipes
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            From comfort food classics to exotic flavours, our featured recipes are sure to impress.
          </p>
        </div>
        
        {featuredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {featuredRecipes.map((recipe) => (
              <RecipeCard key={recipe.idMeal} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-12 shadow-xl text-center">
            <div className="text-blue-600 text-7xl mb-6">🔍</div>
            <h3 className="text-2xl font-bold text-blue-800 mb-4">Start Your Recipe Journey</h3>
            <p className="text-blue-600 text-lg">Search for your favorite recipes!</p>
          </div>
        )}
      </section>
    );
  }

  if (!recipes || recipes.length === 0) {
    return (
      <section className="w-full max-w-4xl mx-auto px-4 mb-20 text-center">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-6">
            Search{' '}
            <span className="text-blue-600">
              Results
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            Find your perfect recipe with our search feature.
          </p>
        </div>
        
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-12 shadow-xl">
          <div className="text-yellow-600 text-7xl mb-6">🍽️</div>
          <h3 className="text-2xl font-bold text-yellow-800 mb-4">No Recipes Found</h3>
          <p className="text-yellow-600 text-lg">
            We couldn't find any recipes for "{searchQuery}". Try a different search term!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full max-w-6xl mx-auto px-4 mb-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-6">
          Search Results for{' '}
          <span className="text-blue-600">
            "{searchQuery}"
          </span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
          Found {recipes.length} recipe{recipes.length !== 1 ? 's' : ''} to satisfy your cravings.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} />
        ))}
      </div>
    </section>
  );
}
