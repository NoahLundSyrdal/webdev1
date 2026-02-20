import React, { useState } from "react";
import Recipe from "../utils/recipe";
import { FaArrowLeft, FaArrowRight, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

type RecipeCarouselProps = {
  recipes: Recipe[];
  favorites: number[];
  onToggleFavorite: (recipe: Recipe) => void;
  hasSearched: boolean;
};

const RecipeCarousel: React.FC<RecipeCarouselProps> = ({
  recipes,
  favorites,
  onToggleFavorite,
  hasSearched,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const prevRecipe = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? recipes.length - 1 : prevIndex - 1
    );
  };

  const nextRecipe = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === recipes.length - 1 ? 0 : prevIndex + 1
    );
  };

  const isFavorite = favorites.includes(recipes[currentIndex]?.id);

  const handleFavorite = () => {
    if (recipes[currentIndex]) {
      onToggleFavorite(recipes[currentIndex]);
    }
  };

  const navigateToFullRecipe = () => {
    if (recipes[currentIndex]) {
      navigate(`/${recipes[currentIndex].id}`);
    }
  };

  return (
    <>
      {!hasSearched  ? (
        <div
          className="placeholder-text"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100%',
            textAlign: 'center',
            fontSize: '16px',
            padding: '20px',
          }}
        >
          Here you can add all ingredients for inspiration to your dinner. <br/> Example input; "Carrots, Meat, "
        </div>
      ) : (
        <div className="recipe-carousel-container">
          <div className="recipe-carousel-content">
            <h2 className="recipe-carousel-title">
              {recipes[currentIndex]?.title}
            </h2>
            <img
              src={recipes[currentIndex]?.imageUrl}
              alt={recipes[currentIndex]?.title}
              className="recipe-image"
            />
          </div>
          <div className="recipe-carousel-buttons">
            <button
              className="recipe-carousel-buttons-recipe button-recipe"
              onClick={navigateToFullRecipe}
            >
              <h2 className="full-recipe-title">Full recipe</h2>
            </button>
            <button
              className="button-recipe"
              onClick={handleFavorite}
              aria-label={isFavorite ? "Unfavorite" : "Favorite"}
            >
              <FaStar color={isFavorite ? "#ffcb0f" : "#333333"} />
            </button>
            <button
              className="button-recipe"
              onClick={prevRecipe}
              aria-label="Previous Recipe"
            >
              <FaArrowLeft />
            </button>
            <button
              className="button-recipe"
              onClick={nextRecipe}
              aria-label="Next Recipe"
            >
              <FaArrowRight />
            </button>
          </div>

          <div className="dots">
            {recipes.map((_, idx) => (
              <span
                key={idx}
                className={`dot ${idx === currentIndex ? "active" : ""}`}
                onClick={() => {
                  setCurrentIndex(idx);
                }}
              ></span>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default RecipeCarousel;