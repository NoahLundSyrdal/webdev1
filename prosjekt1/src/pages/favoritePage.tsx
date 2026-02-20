import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const FavoritePage = () => {
  const [_, setFavoriteRecipeIds] = useState<number[]>([]);
  const [displayTitles, setDisplayTitles] = useState<{ id: number; title: string }[]>([]);
  const [favorites, setFavorites] = useState<number[]>(
    localStorage.getItem("favoriteRecipes")
      ? JSON.parse(localStorage.getItem("favoriteRecipes")!)
      : []
  );
  const [error, setError] = useState<string | null>(null);
  const [hasLoadedFavorites, setHasLoadedFavorites] = useState(false);

  const { mutate } = useMutation({
    mutationFn: (id: number) =>
      fetch(
        `https://api.spoonacular.com/recipes/${id}/information?includeNutrition=false&apiKey=${import.meta.env.VITE_API_KEY}`
      ).then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      }),
    onSuccess: (data: any) => {
      setDisplayTitles((prevTitles) => {
        if (!prevTitles.some((title) => title.id === data.id)) {
          return [...prevTitles, { id: data.id, title: data.title }];
        }
        return prevTitles;
      });
      setError(null);
      setHasLoadedFavorites(true);
    },
    onError: (error) => {
      console.error("Failed to fetch recipes: ", error);
      setError(
        "You have reached the daily limit of API calls. Please try again tomorrow."
      );
      setHasLoadedFavorites(true);
    },
  });

  useEffect(() => {
    const storedFavorites = localStorage.getItem("favoriteRecipes");
    if (storedFavorites) {
      const parsedFavorites = JSON.parse(storedFavorites);
      setFavoriteRecipeIds(parsedFavorites);

      if (parsedFavorites.length === 0) {
        setHasLoadedFavorites(true);
      } else {
        parsedFavorites.forEach((id: any) => {
          mutate(id);
        });
      }
    } else {
      setHasLoadedFavorites(true);
    }
  }, [mutate]);

  const toggleFavorite = (id: number) => {
    const isFavorite = favorites.includes(id);
    let updatedFavorites;

    if (isFavorite) {
      updatedFavorites = favorites.filter((fav) => fav !== id);
      setDisplayTitles((prevTitles) => prevTitles.filter((title) => title.id !== id));
    } else {
      updatedFavorites = [...favorites, id];
    }

    setFavorites(updatedFavorites);
    localStorage.setItem("favoriteRecipes", JSON.stringify(updatedFavorites));
  };

  return (
    <div className="favoritepage">
      {error ? (
        <div
          className="error-message"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            textAlign: "center",
            fontSize: "18px",
          }}
        >
          {error}
        </div>
      ) : (
        <>
          <h1 className="favorites-title">Your Favorites</h1>
          {hasLoadedFavorites && displayTitles.length === 0 && (
            <p style={{ textAlign: "center" }}>No favorites added yet.</p>
          )}
          <div className="favorites-container">
            {displayTitles.map(({ id, title }) => (
              <div className="favorites-card" key={id}>
                <Link className="titles" to={`/${id}`}>
                  {title}
                </Link>
                <button
                  className="button-recipe"
                  onClick={() => toggleFavorite(id)}
                >
                  <FaStar
                    color={favorites.includes(id) ? "#ffcb0f" : "#333333"}
                  />
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default FavoritePage;