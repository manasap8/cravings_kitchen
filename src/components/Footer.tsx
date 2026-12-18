import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shuffle, Heart, UtensilsCrossed } from 'lucide-react';
import { CUISINE_LIST } from '../data/cuisines';
import { getRandomRecipe } from '../data/recipes';
import { WavyDivider } from './WavyDivider';

/**
 * Playful Footer rendered on every page.
 */
export const Footer: React.FC = () => {
  const navigate = useNavigate();

  const handleSurprise = () => {
    const pick = getRandomRecipe();
    navigate(`/recipe/${pick.id}`);
  };

  return (
    <footer className="mt-16 bg-slate-900 text-slate-200 relative">
      <div className="-mt-8 sm:-mt-12">
        <WavyDivider fill="#0F172A" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand Column */}
        <div className="space-y-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-display text-2xl font-bold text-white"
          >
            <span className="w-8 h-8 rounded-xl bg-[#FF4D4D] text-white inline-flex items-center justify-center">
              <UtensilsCrossed className="w-4 h-4" />
            </span>
            <span>Cravings Kitchen</span>
          </Link>
          <p className="font-script text-lg text-[#FFC300]">
            Made with love, spice and a pinch of salt 🧂
          </p>
          <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
            100 hand-picked, joyful recipes across North Indian, South Indian, Italian, and Chinese kitchens.
          </p>
        </div>

        {/* Cuisines Links */}
        <div className="space-y-3">
          <h3 className="font-display text-base font-semibold text-white">Explore Cuisines</h3>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {CUISINE_LIST.map((cuisine) => (
              <li key={cuisine.slug}>
                <Link
                  to={`/cuisine/${cuisine.slug}`}
                  className="text-slate-300 hover:text-[#FFC300] transition-colors"
                >
                  {cuisine.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h3 className="font-display text-base font-semibold text-white">Quick Cravings</h3>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleSurprise}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF6B2B] hover:bg-[#EA580C] text-white font-display font-semibold text-sm transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>Surprise Me!</span>
            </button>
            <Link
              to="/favourites"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-display font-semibold text-sm transition-colors"
            >
              <Heart className="w-4 h-4 text-[#EC4899] fill-[#EC4899]" />
              <span>Favourites</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 px-4 sm:px-6 text-center text-xs text-slate-400">
        Cravings Kitchen · 100 Recipes · North Indian, South Indian, Italian &amp; Chinese
      </div>
    </footer>
  );
};
