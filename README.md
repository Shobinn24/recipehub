# RecipeHub 

RecipeHub is a React-based recipe management application that allows users to browse, search, and add their favorite recipes in one convenient place.

![RecipeHub Screenshot](./screenshot.png)

## Features

- **Browse Recipes** - View a collection of delicious recipes
- **Add New Recipes** - Create and save your own recipes with a simple form
- **Search Functionality** - Filter recipes by name in real-time
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Error Handling** - User-friendly error messages for missing or incomplete data
- **Dynamic Updates** - Recipes update instantly when added

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **JavaScript (ES6+)** - Programming language
- **CSS3** - Styling and responsive design

## Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- npm (comes with Node.js)

## Setup Instructions

### 1. Clone or download this repository
```bash
git clone <https://github.com/Shobinn24/recipehub.git>
cd recipehub
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

### 4. Open in browser

Navigate to `http://localhost:5173` (or the URL shown in your terminal)

## Project Structure
```
recipehub/
├── src/
│   ├── components/
│   │   ├── RecipeList.jsx      # Displays list of recipes
│   │   ├── RecipeCard.jsx      # Individual recipe card
│   │   ├── RecipeForm.jsx      # Form to add new recipes
│   │   └── Footer.jsx          # App footer
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # Styling
│   └── main.jsx                # App entry point
├── package.json
└── README.md
```

## Component Architecture

### Component Tree
```
App (Parent - manages state)
├── RecipeForm (Child - receives addRecipe function)
├── RecipeList (Child - receives recipes array)
│   └── RecipeCard (Child - receives individual recipe)
└── Footer (Sibling component)
```

### Data Flow
- **Parent → Child (Props):** App passes recipe data down to RecipeList, which passes individual recipes to RecipeCard
- **Child → Parent (Callbacks):** RecipeForm calls the onAddRecipe function to update App's state
- **Sibling Communication:** Siblings (RecipeForm and RecipeList) don't communicate directly - they share data through their parent (App)

## Key Concepts Demonstrated

### 1. Props Usage
- **RecipeList** receives `recipes` array from App
- **RecipeCard** receives individual `recipe` object from RecipeList
- **RecipeForm** receives `onAddRecipe` callback function from App

### 2. State Management
- App component manages all state (recipes, search term)
- Child components receive data via props
- Form data is managed locally in RecipeForm

### 3. Dynamic Data Handling
- Recipes are stored in React state
- New recipes update state immediately
- Search filter creates a new filtered array without mutating original data

### 4. Error Handling
- RecipeCard validates recipe data before rendering
- RecipeList handles empty search results
- Form includes required field validation

## Features Breakdown

### Search Functionality
```javascript
const filteredRecipes = recipes.filter((recipe) =>
  recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
);
```
- Case-insensitive search
- Real-time filtering as user types
- Shows "no results" message when no matches found

### Add Recipe Form
```javascript
const addRecipe = (newRecipe) => {
  const recipeWithId = { ...newRecipe, id: recipes.length + 1 };
  setRecipes([...recipes, recipeWithId]);
};
```
- Creates new recipe with unique ID
- Updates state without mutating original array
- Form clears after submission

### Error Handling
- Validates props exist before rendering
- Checks for required fields (title, ingredients, instructions)
- Displays user-friendly error messages
- Handles empty search results gracefully

## Responsive Design

The app is fully responsive with breakpoints for:
- **Desktop** (>768px) - Full layout with hover effects
- **Tablet/Mobile** (<768px) - Optimized layout with adjusted padding and font sizes

## Future Enhancements

Potential features to add:
- Edit existing recipes
- Delete recipes
- Categories/tags for recipes
- Recipe ratings
- Save to local storage
- Recipe images
- Print-friendly view
- Share recipes

## Author

Shobinn Clark
- GitHub: @shobinn24(https://github.com/Shobinn24/recipehub.git)

## Acknowledgments

- Built as part of Full-Stack Software Engineering bootcamp at Flatiron School
- React documentation: https://react.dev
- Vite documentation: https://vitejs.dev