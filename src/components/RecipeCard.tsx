import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Heart, ArrowRight } from 'lucide-react';
import type { Recipe } from '../data/recipeTypes';
import { CUISINES } from '../data/cuisines';
import { useFavourites } from '../context/FavouritesContext';
import { DishArtwork } from './DishArtwork';

interface RecipeCardProps {
  recipe: Recipe;
  preferPhoto?: boolean;
}

/**
 * Reusable RecipeCard showing dish visual, veg/non-veg indicator, time, difficulty, favourite heart, and View Recipe CTA.
 */
export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, preferPhoto = true }) => {
  const { isFavourite, toggleFavourite } = useFavourites();
  const fav = isFavourite(recipe.id);
  const cuisine = CUISINES[recipe.cuisine];

  return (
    <article className="group flex flex-col rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-1.5 border border-slate-200/80">
      {/* Top Dish Visual */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Link
          to={`/recipe/${recipe.id}`}
          className="block w-full h-full focus-visible:outline-none"
          aria-label={`View recipe for ${recipe.name}`}
        >
          <DishArtwork
            name={recipe.name}
            art={recipe.art}
            image={recipe.image}
            preferPhoto={preferPhoto}
            className="w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Save Heart Toggle */}
        <button
          type="button"
          onClick={() => toggleFavourite(recipe.id)}
          aria-label={fav ? `Remove ${recipe.name} from favourites` : `Save ${recipe.name} to favourites`}
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 shadow-md flex items-center justify-center transition-transform duration-150 hover:scale-110 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899]"
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              fav ? 'fill-[#EC4899] text-[#EC4899]' : 'text-slate-500 hover:text-[#EC4899]'
            }`}
          />
        </button>

        {/* Authentic Indian Veg / Non-Veg Square Mark with Text Label */}
        <div
          className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/95 shadow-sm text-xs font-semibold text-slate-800"
          title={recipe.veg ? 'Vegetarian' : 'Non-Vegetarian'}
        >
          <span
            className={`w-3.5 h-3.5 rounded-sm border-2 flex items-center justify-center shrink-0 ${
              recipe.veg ? 'border-emerald-600' : 'border-red-600'
            }`}
            aria-hidden="true"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                recipe.veg ? 'bg-emerald-600' : 'bg-red-600'
              }`}
            />
          </span>
          <span>{recipe.veg ? 'Veg' : 'Non-Veg'}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          {/* Quiet unboxed metadata line */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span style={{ color: cuisine.badgeText }}>{cuisine.name}</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{recipe.category}</span>
          </div>

          <Link
            to={`/recipe/${recipe.id}`}
            className="block focus-visible:outline-none focus-visible:underline"
          >
            <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-[#FF4D4D] transition-colors leading-snug">
              {recipe.name}
            </h3>
          </Link>

          <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {recipe.tagline}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          {/* Cook time & difficulty */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#FF6B2B]" aria-hidden="true" />
              {recipe.cookTime === '0 mins' ? recipe.prepTime : recipe.cookTime}
            </span>
            <span aria-hidden="true">·</span>
            <span>{recipe.difficulty}</span>
          </div>

          <Link
            to={`/recipe/${recipe.id}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FF4D4D] hover:bg-[#E11D48] text-white font-display font-semibold text-xs shadow-sm transition-transform duration-150 group-hover:translate-x-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D4D]"
          >
            <span>View Recipe</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};
