import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import Favorites from "./components/Favorites";
import RecipeList from "./components/RecipeList";
import RecipeDetails from "./components/RecipeDetails";
import Footer from "./components/Footer";
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pt-8">
        <SearchBar />
        <Favorites />
        <RecipeList />
        <RecipeDetails />
      </main>
      <Footer />
    </div>
  );
}

export default App;
