import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { FavouritesProvider } from './context/FavouritesContext';
import { CategoryPage } from './pages/CategoryPage';
import { CuisinePage } from './pages/CuisinePage';
import { FavouritesPage } from './pages/FavouritesPage';
import { HomePage } from './pages/HomePage';
import { RecipeDetailPage } from './pages/RecipeDetailPage';

/**
 * Scrolls viewport cleanly to top whenever the route changes.
 */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <FavouritesProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-slate-900">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/cuisine/:cuisineSlug" element={<CuisinePage />} />
              <Route path="/cuisine/:cuisineSlug/:categorySlug" element={<CategoryPage />} />
              <Route path="/recipe/:id" element={<RecipeDetailPage />} />
              <Route path="/favourites" element={<FavouritesPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </FavouritesProvider>
  );
}
