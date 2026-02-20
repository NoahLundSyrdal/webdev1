import { render } from "@testing-library/react";
import Navbar from "../components/navbar";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";

describe("Navbar Component", () => {
  it("matches the snapshot", () => {
    const { asFragment } = render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    expect(asFragment()).toMatchSnapshot();
  });

  it("renders links correctly", () => {
    const { getByText } = render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    expect(getByText("Home")).toBeInTheDocument();
    expect(getByText("Favorites")).toBeInTheDocument();
    expect(getByText("About")).toBeInTheDocument();
  });
});
