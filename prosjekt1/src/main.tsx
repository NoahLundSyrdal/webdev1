import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import App from "./App.tsx";
import Navbar from "./components/navbar";
import AboutPage from "./pages/aboutPage.tsx";
import FavoritePage from "./pages/favoritePage.tsx";
import FullRecipePage from "./pages/fullRecipePage.tsx";

const queryClient = new QueryClient({});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/project1" element={<App />} />
          <Route path="/project1/favorites" element={<FavoritePage />} />
          <Route path="/project1/about" element={<AboutPage />} />
          <Route path="/project1/:id" element={<FullRecipePage />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  </StrictMode>
);
