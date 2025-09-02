import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import RecipeCard from "./components/RecipeCard";
import "./index.css";

const App = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastSearch, setLastSearch] = useState("");

  const fetchMeals = async (ingredient) => {
    setLoading(true);
    setLastSearch(ingredient);
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      const data = await res.json();
      setMeals(data.meals || []);
    } catch (err) {
      console.error("Error fetching meals:", err);
      setMeals([]);
    }
    setLoading(false);
  };

  return (
    <div className="app-container">
      <h1>🍳 Taylor’s Smart Kitchen</h1>

      <SearchBar onSearch={fetchMeals} />
      <Filters />

      {loading && <p className="message">Loading recipes...</p>}

      {!loading && meals.length === 0 && lastSearch && (
        <p className="message">
          ❌ No meals found for <strong>"{lastSearch}"</strong>. Try another ingredient.
        </p>
      )}

      <div className="meals-grid">
        {meals.map((meal) => (
          <RecipeCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
};

export default App;
