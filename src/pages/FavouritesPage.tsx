import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Shuffle, Trash2 } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { FoodDoodle } from '../components/FoodDoodles';
import { RecipeCard } from '../components/RecipeCard';
import { WavyDivider } from '../components/WavyDivider';
import { useFavourites } from '../context/FavouritesContext';
import { getRandomRecipe, getRecipeById } from '../data/recipes';
import type { Recipe } from '../data/recipeTypes';

/**
 * Saved Favourites Page backed by localStorage.
 */
export const FavouritesPage: React.FC = () => {
  const navigate = useNavigate();
  const { favouriteIds, clearFavourites } = useFavourites();
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');

  const savedRecipes = useMemo(() => {
    const list = favouriteIds
      .map((id) => getRecipeById(id))
      .filter((r): r is Recipe => Boolean(r));
    if (dietFilter === 'veg') return list.filter((r) => r.veg);
    if (dietFilter === 'non-veg') return list.filter((r) => !r.veg);
    return list;
  }, [favouriteIds, dietFilter]);

  const handleSurprise = () => {
    const pick = getRandomRecipe();
    navigate(`/recipe/${pick.id}`);
  };

  return (
    <div className="animate-page-enter">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Favourites' }]}
        backFallback="/"
      />

      {/* Favourites Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FDF2F8] via-[#FFF4ED] to-[#FFFBEB] pt-10 pb-14">
        <div className="hidden md:block absolute top-6 right-12 opacity-80 animate-wiggle pointer-events-none">
          <FoodDoodle kind="star" className="w-11 h-11" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <p className="font-script text-xl text-[#EC4899]">
              Your personal craving collection
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900">
              Saved Favourites ❤️
            </h1>
            <p className="text-sm sm:text-base text-slate-600 tabular-nums">
              {favouriteIds.length === 0
                ? 'No recipes saved yet—tap the heart on any dish to bookmark it here!'
                : `You have ${favouriteIds.length} saved ${favouriteIds.length === 1 ? 'recipe' : 'recipes'} ready to cook.`}
            </p>
          </div>

          {favouriteIds.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Filter saved recipes by diet"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-white shadow-sm border border-slate-200"
              >
                {(['all', 'veg', 'non-veg'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setDietFilter(mode)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      dietFilter === mode
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {mode === 'all' ? 'All' : mode === 'veg' ? 'Veg Only' : 'Non-Veg'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={clearFavourites}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-red-200 text-red-600 hover:bg-red-50 font-display font-semibold text-xs sm:text-sm cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All</span>
              </button>
            </div>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <WavyDivider fill="#FFFDF9" />
        </div>
      </section>

      {/* Saved Recipes Grid or Empty State */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {favouriteIds.length === 0 ? (
          <div className="max-w-xl mx-auto rounded-3xl bg-white border-2 border-[#FBCFE8] p-10 text-center shadow-sm space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#FDF2F8] text-[#EC4899] flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Your cookbook is waiting!
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Browse our 4 cuisines or let Cravings Kitchen surprise you with a delicious dish.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="px-5 py-2.5 rounded-xl bg-[#FF4D4D] hover:bg-[#E11D48] text-white font-display font-semibold text-sm"
              >
                Explore Cuisines
              </Link>
              <button
                type="button"
                onClick={handleSurprise}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFC300] hover:bg-[#F59E0B] text-slate-900 font-display font-semibold text-sm cursor-pointer"
              >
                <Shuffle className="w-4 h-4" />
                <span>Surprise Me!</span>
              </button>
            </div>
          </div>
        ) : savedRecipes.length === 0 ? (
          <div className="max-w-lg mx-auto rounded-3xl bg-[#FFFBEB] border border-[#FDE68A] p-8 text-center space-y-3">
            <p className="font-display text-xl font-bold text-slate-900">
              No saved recipes match this filter.
            </p>
            <button
              type="button"
              onClick={() => setDietFilter('all')}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white font-display font-semibold text-sm cursor-pointer"
            >
              Show All Saved
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {savedRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
