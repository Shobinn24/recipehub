import './App.css';
import React, { useState } from 'react';
import RecipeList from './components/RecipeList';
import Footer from './components/Footer';
import RecipeForm from './components/RecipeForm';

// Initial recipes data
const initialRecipes = [
  { id: 1, title: 'Spaghetti Bolognese', ingredients: ['Spaghetti', 'Beef', 'Tomato Sauce'], instructions: 'Cook pasta and mix with sauce.' },
  { id: 2, title: 'Chicken Curry', ingredients: ['Chicken', 'Curry Powder', 'Coconut Milk'], instructions: 'Cook chicken, add curry powder, and stir in coconut milk.' },
];

function App() {
  // Convert static recipes to state
  const [recipes, _setRecipes] = useState(initialRecipes);
  const [searchTerm, setSearchTerm] = useState('');

  // Function to update recipes if needed in the future
  const _addRecipe = (newRecipe) => {
    // Create recipe with unique ID
    const recipeWithId = {
      ...newRecipe,
      id: recipes.length + 1, // Simple ID generation
    };
    // Add new recipe to existing recipes
    _setRecipes([...recipes, recipeWithId]);
  };

  // Filter recipes based on some criteria if needed
  const filteredRecipes = recipes.filter((recipe) =>
    recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

return (
    <div>
      <h1>RecipeHub</h1>
      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search recipes by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Add Recipe Form */}
      <RecipeForm onAddRecipe={_addRecipe} />


      <RecipeList recipes={filteredRecipes} />
      <Footer />
    </div>
  );
}

export default App;