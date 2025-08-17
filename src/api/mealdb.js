// src/api/mealdb.js
import axios from "axios";

const API_URL = "https://www.themealdb.com/api/json/v1/1";

// Search by recipe name
export const searchMeals = async (query) => {
  const response = await axios.get(`${API_URL}/search.php?s=${query}`);
  return response.data.meals;
};

// Get a single meal by ID
export const getMealById = async (id) => {
  const response = await axios.get(`${API_URL}/lookup.php?i=${id}`);
  return response.data.meals[0];
};

// Get random meal (optional for feature)
export const getRandomMeal = async () => {
  const response = await axios.get(`${API_URL}/random.php`);
  return response.data.meals[0];
};
