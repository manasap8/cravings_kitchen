import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { CategoryMeta, CuisineMeta } from '../data/cuisines';
import type { Recipe } from '../data/recipeTypes';
import { DishArtwork } from './DishArtwork';

interface CategoryCardProps {
  cuisine: CuisineMeta;
  category: CategoryMeta;
  leadRecipe: Recipe;
  recipeCount: number;
}

/**
 * Big clickable Meal Category card displayed on the Cuisine Page.
 */
export const CategoryCard: React.FC<CategoryCardProps> = ({
  cuisine,
  category,
  leadRecipe,
  recipeCount,
}) => {
  return (
    <Link
      to={`/cuisine/${cuisine.slug}/${category.slug}`}
      className="group flex flex-col rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-1.5 border border-slate-200/80 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC300]"
    >
      {/* Category Visual Header */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <DishArtwork
          name={`${cuisine.name} ${category.name}`}
          art={leadRecipe.art}
          image={leadRecipe.image}
          preferPhoto
          className="w-full h-full transition-transform duration-300 group-hover:scale-105"
        />
        <div
          className="absolute top-3 left-3 w-11 h-11 rounded-2xl bg-white/95 shadow-sm flex items-center justify-center text-2xl"
          aria-hidden="true"
        >
          {category.emoji}
        </div>
      </div>

      {/* Category Info */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              {category.name}
            </h3>
            <span className="text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap">
              {recipeCount} Recipes
            </span>
          </div>
          <p className="font-script text-base" style={{ color: category.color }}>
            {category.tagline}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <span className="text-xs text-slate-500 font-medium truncate">
            Featuring {leadRecipe.name}
          </span>
          <span
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-white font-display font-semibold text-xs shadow-sm transition-transform duration-150 group-hover:translate-x-0.5 whitespace-nowrap shrink-0"
            style={{ backgroundColor: category.color }}
          >
            <span>Open</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
};
