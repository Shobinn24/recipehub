import React from 'react';
import RecipeCard from './RecipeCard';

// RecipeList component to display a list of recipes
function RecipeList({ recipes }) {
  // Error handling: Check if recipes prop exists
  if (!recipes) {
    return <p className="error">⚠️ Error: No recipes available</p>;
  }

  // Handle empty recipe list
  if (recipes.length === 0) {
    return <p className="no-results">No recipes found. Try a different search or add a new recipe!</p>;
  }
// Map through recipes and render RecipeCard for each
  return (
    <div>
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}

export default RecipeList;