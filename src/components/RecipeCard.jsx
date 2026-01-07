import React from 'react';

function RecipeCard({ recipe }) {
  // Error handling: Check if recipe exists
  if (!recipe) {
    return (
      <div className="recipe-card error">
        <p>⚠️ Error: Recipe data is missing</p>
      </div>
    );
  }

  // Error handling: Check if required fields exist
  if (!recipe.title || !recipe.ingredients || !recipe.instructions) {
    return (
      <div className="recipe-card error">
        <p>⚠️ Error: Incomplete recipe data</p>
      </div>
    );
  }
// Render recipe details
  return (
    <div className="recipe-card">
      <h2>{recipe.title}</h2>
      <h3>Ingredients:</h3>
      <ul>
        {/* Map through ingredients and render each as a list item */}
        {recipe.ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>
      <p><strong>Instructions:</strong> {recipe.instructions}</p>
    </div>
  );
}

export default RecipeCard;