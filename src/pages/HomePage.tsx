import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Shuffle, X, Sparkles } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { CuisineCard } from '../components/CuisineCard';
import { RecipeCard } from '../components/RecipeCard';
import { FoodDoodle } from '../components/FoodDoodles';
import { WavyDivider } from '../components/WavyDivider';
import {
  CUISINES,
  CUISINE_LIST,
  DESSERTS_FEAST_IMAGE,
  HERO_TABLE_IMAGE,
} from '../data/cuisines';
import { getRandomRecipe, getRecipeById, searchRecipes } from '../data/recipes';
import type { Recipe } from '../data/recipeTypes';

const TAGLINES = [
  'Spice up your life!',
  "Hungry? Let's cook something magical!",
  "From tadka to tiramisu, we've got it all!",
  'Good food, good mood!',
  'Your next favourite meal is one click away!',
];

const POPULAR_IDS = ['butter-chicken', 'masala-dosa', 'margherita-pizza', 'momos'];
const SWEET_TOOTH_IDS = ['gulab-jamun', 'payasam', 'tiramisu', 'mango-pomelo-sago'];

/**
 * Cravings Kitchen Home Page:
 * Hero with rotating taglines, global search, Surprise Me!, 4 Cuisine cards,
 * Today's Popular Dishes, and Sweet Tooth dessert showcase.
 */
export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchVegOnly, setSearchVegOnly] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [dessertImgFailed, setDessertImgFailed] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % TAGLINES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const matches = searchRecipes(searchQuery);
    if (searchVegOnly === 'veg') return matches.filter((r) => r.veg);
    if (searchVegOnly === 'non-veg') return matches.filter((r) => !r.veg);
    return matches;
  }, [searchQuery, searchVegOnly]);

  const popularRecipes = useMemo(
    () =>
      POPULAR_IDS.map((id) => getRecipeById(id)).filter((r): r is Recipe => Boolean(r)),
    []
  );

  const sweetRecipes = useMemo(
    () =>
      SWEET_TOOTH_IDS.map((id) => getRecipeById(id)).filter((r): r is Recipe => Boolean(r)),
    []
  );

  const handleSurpriseMe = () => {
    const random = getRandomRecipe();
    navigate(`/recipe/${random.id}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    const el = document.getElementById('search-results-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="animate-page-enter">
      <Breadcrumb items={[{ label: 'Home' }]} showBack />

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#FFFBEB] via-[#FFF4ED] to-[#FDF2F8] pt-8 sm:pt-12 pb-16 sm:pb-20">
        {/* Floating hand-drawn food doodles */}
        <div className="hidden md:block absolute top-8 left-8 opacity-85 animate-float pointer-events-none">
          <FoodDoodle kind="chilli" className="w-12 h-12" />
        </div>
        <div className="hidden md:block absolute bottom-14 left-12 opacity-80 animate-float-delayed pointer-events-none">
          <FoodDoodle kind="garlic" className="w-11 h-11" />
        </div>
        <div className="hidden md:block absolute top-10 right-12 opacity-85 animate-wiggle pointer-events-none">
          <FoodDoodle kind="pizza" className="w-12 h-12" />
        </div>
        <div className="hidden lg:block absolute bottom-16 right-10 opacity-80 animate-float pointer-events-none">
          <FoodDoodle kind="lemon" className="w-11 h-11" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-20">
          {/* Left Hero Copy & Search */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="font-script text-xl sm:text-2xl text-[#FF6B2B] min-h-[2rem] transition-opacity duration-300">
                {TAGLINES[taglineIndex]}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight text-balance">
                What are you craving today? 😋
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Dive into 100 colourful, step-by-step recipes across North Indian, South Indian,
                Italian, and Chinese kitchens—complete with illustrated ingredients.
              </p>
            </div>

            {/* Search Bar + Instant Dropdown + Surprise Me CTA */}
            <form
              onSubmit={handleSearchSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-2xl relative"
            >
              <div className="relative flex-1">
                <Search
                  className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search for dosa, pasta, momos..."
                  aria-label="Search recipes"
                  className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-white border-2 border-[#FFC300] text-slate-900 placeholder:text-slate-400 text-sm sm:text-base shadow-sm focus:outline-none focus:border-[#FF4D4D]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-slate-100 text-slate-500 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                {/* Instant Autocomplete Suggestions */}
                {searchFocused && searchQuery.trim().length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden z-50">
                    {searchResults.length > 0 ? (
                      <ul className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                        {searchResults.slice(0, 6).map((item) => (
                          <li key={item.id}>
                            <Link
                              to={`/recipe/${item.id}`}
                              className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#FFF4ED] transition-colors"
                            >
                              <img
                                src={item.image}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="w-11 h-11 rounded-xl object-cover shrink-0 border border-slate-200"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="font-display font-semibold text-sm text-slate-900 truncate">
                                  {item.name}
                                </p>
                                <p className="text-xs text-slate-500 truncate">
                                  {CUISINES[item.cuisine].name} · {item.category}
                                </p>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="px-4 py-3 text-sm text-slate-500">
                        No dishes found for &ldquo;{searchQuery.trim()}&rdquo;
                      </p>
                    )}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#FFC300] hover:bg-[#F59E0B] text-slate-900 font-display font-bold text-base shadow-sm transition-transform duration-150 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>

              <button
                type="button"
                onClick={handleSurpriseMe}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#FF4D4D] hover:bg-[#E11D48] text-white font-display font-bold text-base shadow-md transition-transform duration-150 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF4D4D]/40"
              >
                <Shuffle className="w-5 h-5" />
                <span>Surprise Me!</span>
              </button>
            </form>
          </div>

          {/* Right Hero Photography */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[16/11] bg-[#FFF4ED]">
              {!heroImgFailed ? (
                <img
                  src={HERO_TABLE_IMAGE}
                  alt="Vibrant Cravings Kitchen spread featuring butter chicken, masala dosa, margherita pizza, and steaming dumplings"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center gap-4">
                  <FoodDoodle kind="dosa" className="w-16 h-16" />
                  <FoodDoodle kind="pizza" className="w-16 h-16" />
                  <FoodDoodle kind="noodles" className="w-16 h-16" />
                </div>
              )}
              <div
                className="absolute bottom-3 left-3 right-3 px-4 py-2 rounded-2xl bg-white/95 backdrop-blur-sm shadow-sm flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-slate-800"
              >
                <span>4 Cuisines · 20 Meal Categories</span>
                <span className="text-[#FF4D4D] tabular-nums">100 Recipes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Wavy Bottom Transition */}
        <div className="absolute bottom-0 left-0 right-0">
          <WavyDivider fill="#FFFDF9" />
        </div>
      </section>

      {/* LIVE SEARCH RESULTS PANEL (shown when user searches) */}
      {searchQuery.trim().length > 0 && (
        <section
          id="search-results-section"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-10 border-b border-slate-200/70"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Search Results for &ldquo;{searchQuery.trim()}&rdquo;
              </h2>
              <p className="text-sm text-slate-500 mt-0.5 tabular-nums">
                Found {searchResults.length} delicious {searchResults.length === 1 ? 'match' : 'matches'}
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100">
              {(['all', 'veg', 'non-veg'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSearchVegOnly(mode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    searchVegOnly === mode
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode === 'all' ? 'All' : mode === 'veg' ? 'Veg Only' : 'Non-Veg Only'}
                </button>
              ))}
            </div>
          </div>

          {searchResults.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchResults.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-[#FFFBEB] border border-[#FDE68A] p-8 text-center space-y-3">
              <p className="font-display text-xl font-bold text-slate-900">
                No recipes matched &ldquo;{searchQuery.trim()}&rdquo;
              </p>
              <p className="text-sm text-slate-600">
                Try searching for paneer, dosa, pizza, noodles, or click Surprise Me!
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSearchVegOnly('all');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FF4D4D] text-white font-display font-semibold text-sm cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          )}
        </section>
      )}

      {/* 4 COLOURFUL CUISINE CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <FoodDoodle kind="spoon" className="w-7 h-7" />
              <span className="font-script text-lg text-[#10B981]">Pick your passport</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
              Explore by Cuisine
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Each kitchen opens its own world of Breakfast, Lunch, Dinner, Snacks &amp; Desserts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {CUISINE_LIST.map((cuisine) => (
            <CuisineCard key={cuisine.slug} cuisine={cuisine} />
          ))}
        </div>
      </section>

      {/* TODAY'S POPULAR DISHES STRIP */}
      <section className="bg-[#F0F9FF] py-12 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#0EA5E9]" aria-hidden="true" />
                <span className="font-script text-lg text-[#0EA5E9]">Crowd favourites</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                Today&rsquo;s Popular Dishes
              </h2>
            </div>

            <button
              type="button"
              onClick={handleSurpriseMe}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-sky-200 text-slate-800 hover:bg-sky-50 font-display font-semibold text-sm shadow-sm cursor-pointer"
            >
              <Shuffle className="w-4 h-4 text-[#0EA5E9]" />
              <span>Pick Random Dish</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} preferPhoto />
            ))}
          </div>
        </div>
      </section>

      {/* SWEET TOOTH DESSERT HIGHLIGHT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-[#FDF2F8] via-[#FFFBEB] to-[#FFF4ED] border-2 border-[#FBCFE8] p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-6 space-y-3">
              <span className="font-script text-xl text-[#EC4899]">
                Save room for happiness!
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                Sweet Tooth? 🍰
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                From warm syrup-soaked Gulab Jamun and crackling Jalebi to velvety Tiramisu and
                chilled Mango Pomelo Sago—indulge in 20 unforgettable desserts across all 4 cuisines.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-md aspect-[16/9] bg-white">
                {!dessertImgFailed ? (
                  <img
                    src={DESSERTS_FEAST_IMAGE}
                    alt="Assorted desserts including gulab jamun, tiramisu, mango pomelo sago, and crispy jalebi"
                    referrerPolicy="no-referrer"
                    onError={() => setDessertImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-5xl">
                    🍰🍮🍨
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sweetRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
