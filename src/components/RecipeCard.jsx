import React from "react";

const RecipeCard = ({ meal }) => {
  return (
    <div className="recipe-card">
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>{meal.strMeal}</h3>
      <a
        href={`https://www.themealdb.com/meal/${meal.idMeal}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        View Recipe
      </a>
    </div>
  );
};

export default RecipeCard;
