import { render, fireEvent } from "@testing-library/react";
import RecipeCarousel from "../components/recipeCarousel";
import { MemoryRouter } from "react-router-dom"; 
import { vi } from "vitest"; 

const mockRecipes = [
  { id: 1, title: "Recipe 1", imageUrl: "recipe1.jpg" },
  { id: 2, title: "Recipe 2", imageUrl: "recipe2.jpg" },
];

const mockToggleFavorite = vi.fn(); 

describe("RecipeCarousel Component", () => {
  it("matches the snapshot", () => {
    const { asFragment } = render(
      <MemoryRouter>
        <RecipeCarousel
          recipes={mockRecipes}
          favorites={[]}
          onToggleFavorite={mockToggleFavorite}
          hasSearched={true}
        />
      </MemoryRouter>
    );
    expect(asFragment()).toMatchSnapshot(); 
  });

  it("displays the first recipe initially", () => {
    const { getByText } = render(
      <MemoryRouter>
        <RecipeCarousel
          recipes={mockRecipes}
          favorites={[]}
          onToggleFavorite={mockToggleFavorite}
          hasSearched={true}
        />
      </MemoryRouter>
    );

    expect(getByText("Recipe 1")).toBeInTheDocument(); 
  });

  it("handles next and previous buttons", () => {
    const { getAllByRole, getByText } = render(
      <MemoryRouter>
        <RecipeCarousel
          recipes={mockRecipes}
          favorites={[]}
          onToggleFavorite={mockToggleFavorite}
          hasSearched={true}
        />
      </MemoryRouter>
    );

    const buttons = getAllByRole("button");
    const nextButton = buttons[2]; 
    fireEvent.click(nextButton);
    expect(getByText("Recipe 2")).toBeInTheDocument(); 

    const prevButton = buttons[3]; 
    fireEvent.click(prevButton);
    expect(getByText("Recipe 1")).toBeInTheDocument(); 
  });

  it("toggles favorite correctly", () => {
    const { getByLabelText } = render(
      <MemoryRouter>
        <RecipeCarousel
          recipes={mockRecipes}
          favorites={[]}
          onToggleFavorite={mockToggleFavorite}
          hasSearched={true}
        />
      </MemoryRouter>
    );

    const favoriteButton = getByLabelText("Favorite");
    fireEvent.click(favoriteButton);
    expect(mockToggleFavorite).toHaveBeenCalledWith(mockRecipes[0]);
  });
});
