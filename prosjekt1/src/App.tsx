import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";

import Recipe from "./utils/recipe";
import RecipeCarousel from "./components/recipeCarousel";
import { FaSearch } from "react-icons/fa";

function App() {
  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [favorites, setFavorites] = useState<number[]>(
    localStorage.getItem("favoriteRecipes")
      ? JSON.parse(localStorage.getItem("favoriteRecipes")!)
      : []
  );
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const { mutate } = useMutation({
    mutationFn: () =>
      fetch(
        `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&apiKey=${import.meta.env.VITE_API_KEY}`
      ).then((res) => res.json()),
    onSuccess: (data) => {
      setRecipes([]);
      data.map((e: any) =>
        setRecipes((prevRecipes) => [
          ...prevRecipes,
          new Recipe(e.id, e.title, e.image),
        ])
      );
      setError(null); // Clear any previous error
      setHasSearched(true); // Set hasSearched to true
    },
    onError: (error) => {
      console.error("Failed to fetch recipes: ", error);
      setError(
        "You have reached the daily limit of 150 API calls. Please try again tomorrow."
      );
      setHasSearched(true); // Set hasSearched to true
    },
  });

  useEffect(() => {
    const storedRecipes = localStorage.getItem("searchedRecipes");
    if (storedRecipes) {
      setRecipes(JSON.parse(storedRecipes));
    }
  }, []);

  const getRecipesByIngredients = () => {
    mutate();
  };

  const toggleFavorite = (recipe: Recipe) => {
    const isFavorite = favorites.includes(recipe.id);
    let updatedFavorites;

    isFavorite
      ? (updatedFavorites = favorites.filter((fav) => fav !== recipe.id))
      : (updatedFavorites = [...favorites, recipe.id]);

    setFavorites(updatedFavorites);
    localStorage.setItem("favoriteRecipes", JSON.stringify(updatedFavorites));
  };

  return (
    <>
      {error ? (
        <div
          className="error-message"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "10vh",
            textAlign: "center",
            fontSize: "18px",
          }}
        >
          {error}
        </div>
      ) : (
        <>
          <h1 className="title-card">Find a dish for your leftovers!</h1>
          <div className="search-card">
            <input
              className="ingredients-input"
              type="text"
              placeholder="Insert ingredients"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
            <button
              className="ingredients-search"
              onClick={getRecipesByIngredients}
            >
              <FaSearch />
            </button>
          </div>
          <div>
            <RecipeCarousel
              recipes={recipes}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              hasSearched={hasSearched}
            />
          </div>
        </>
      )}
    </>
  );
}

export default App;