import { create } from 'zustand';

const useStore = create((set, get) => ({
  // State
  searchQuery: '',
  recipes: [],
  selectedRecipe: null,
  favorites: [],
  featuredRecipes: [],
  isLoading: false,
  error: null,

  // Actions
  setSearchQuery: (query) => set({ searchQuery: query }),
  setRecipes: (recipes) => set({ recipes: recipes || [], isLoading: false, error: null }),
  setSelectedRecipe: (recipe) => set({ selectedRecipe: recipe }),
  clearSelectedRecipe: () => set({ selectedRecipe: null }),
  
  // Favorites
  toggleFavorite: (recipe) => {
    const { favorites } = get();
    const isFavorite = favorites.some(fav => fav.idMeal === recipe.idMeal);
    
    if (isFavorite) {
      set({ favorites: favorites.filter(fav => fav.idMeal !== recipe.idMeal) });
    } else {
      set({ favorites: [...favorites, recipe] });
    }
  },

  // Loading states
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error, isLoading: false }),

  // Featured recipes
  fetchFeaturedRecipes: async () => {
    set({ isLoading: true, error: null });
    try {
      // Fetch some popular recipes by category
      const categories = ['Chicken', 'Beef', 'Seafood', 'Vegetarian'];
      const featuredRecipes = [];
      
      for (const category of categories) {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
        const data = await response.json();
        if (data.meals && data.meals.length > 0) {
          // Get the first recipe from each category
          const recipe = data.meals[0];
          // Fetch full recipe details
          const detailResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipe.idMeal}`);
          const detailData = await detailResponse.json();
          if (detailData.meals && detailData.meals[0]) {
            featuredRecipes.push(detailData.meals[0]);
          }
        }
      }
      
      set({ featuredRecipes, isLoading: false, error: null });
    } catch (error) {
      set({ error: 'Failed to fetch featured recipes', isLoading: false, featuredRecipes: [] });
    }
  },

  // Recipe actions
  getRecipeById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await response.json();
      if (data.meals && data.meals[0]) {
        set({ selectedRecipe: data.meals[0], isLoading: false, error: null });
      } else {
        set({ error: 'Recipe not found', isLoading: false, selectedRecipe: null });
      }
    } catch (error) {
      set({ error: 'Failed to fetch recipe details', isLoading: false, selectedRecipe: null });
    }
  },
}));

export default useStore;
