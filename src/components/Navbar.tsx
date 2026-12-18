import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, X, UtensilsCrossed } from 'lucide-react';
import { useFavourites } from '../context/FavouritesContext';

/**
 * Sticky colourful 3-zone Navigation Bar for Cravings Kitchen.
 */
export const Navbar: React.FC = () => {
  const { favouriteIds } = useFavourites();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home', end: true },
    { to: '/cuisine/north-indian', label: 'North Indian' },
    { to: '/cuisine/south-indian', label: 'South Indian' },
    { to: '/cuisine/italian', label: 'Italian' },
    { to: '/cuisine/chinese', label: 'Chinese' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b-2 border-[#FFC300]/50 shadow-sm">
      {/* Subtle colourful top rainbow trim */}
      <div
        className="h-1 w-full bg-gradient-to-r from-[#FF4D4D] via-[#FFC300] via-[#10B981] to-[#0EA5E9]"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D4D] rounded-lg"
        >
          <span className="w-8 h-8 rounded-xl bg-[#FF4D4D] text-white inline-flex items-center justify-center shadow-sm">
            <UtensilsCrossed className="w-4 h-4" />
          </span>
          <span>Cravings Kitchen</span>
        </Link>

        {/* Zone 2: Concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D4D] rounded ${
                  isActive
                    ? 'text-[#FF4D4D] font-semibold underline decoration-2 underline-offset-8 decoration-[#FFC300]'
                    : 'hover:text-[#FF4D4D] hover:underline decoration-2 underline-offset-8 decoration-[#FFC300]/70'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/favourites"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-[#EC4899] hover:bg-[#DB2777] text-white text-xs sm:text-sm font-semibold shadow-sm transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899] focus-visible:ring-offset-2"
          >
            <Heart className="w-4 h-4 fill-white" />
            <span>Favourites</span>
            <span className="tabular-nums font-bold">({favouriteIds.length})</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D4D]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-slate-100 bg-white px-4 py-3 flex flex-col gap-1 shadow-md"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#FFF4ED] text-[#FF4D4D] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};
