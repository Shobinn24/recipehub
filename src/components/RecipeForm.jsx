import React, { useState } from 'react';

function RecipeForm({ onAddRecipe }) {
  // State for form inputs
  const [title, setTitle] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    
    // Create new recipe object
    const newRecipe = {
      title: title,
      ingredients: ingredients.split(',').map(item => item.trim()), // Convert comma-separated string to array
      instructions: instructions,
    };
    
    // Call parent function to add recipe
    onAddRecipe(newRecipe);
    
    // Clear form after submission
    setTitle('');
    setIngredients('');
    setInstructions('');
  };

  return (
    <div className="recipe-form">
      <h2>Add New Recipe</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Recipe Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Chocolate Cake"
            required
          />
        </div>
        
        <div>
          <label>Ingredients (comma-separated):</label>
          <input
            type="text"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="e.g., Flour, Sugar, Eggs"
            required
          />
        </div>
        
        <div>
          <label>Instructions:</label>
          <textarea
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="How to make this recipe..."
            required
          />
        </div>
        
        <button type="submit">Add Recipe</button>
      </form>
    </div>
  );
}

export default RecipeForm;