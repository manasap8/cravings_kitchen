import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { CuisineMeta } from '../data/cuisines';
import { FoodDoodle } from './FoodDoodles';

interface CuisineCardProps {
  cuisine: CuisineMeta;
}

/**
 * Large colourful cuisine card with photo, floating doodles, script tagline, and Explore button.
 */
export const CuisineCard: React.FC<CuisineCardProps> = ({ cuisine }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      to={`/cuisine/${cuisine.slug}`}
      className="group relative flex flex-col rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-1.5 border-2 focus-visible:outline-none focus-visible:ring-4"
      style={{ borderColor: cuisine.borderTint }}
    >
      {/* Top Food Photo */}
      <div
        className="relative aspect-[4/3] w-full overflow-hidden"
        style={{ backgroundColor: cuisine.softBg }}
      >
        {!imgError ? (
          <img
            src={cuisine.image}
            alt={`${cuisine.name} cuisine feast`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <FoodDoodle kind={cuisine.doodles[0]} className="w-20 h-20" />
          </div>
        )}

        {/* Measured bottom gradient scrim for crisp contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
          aria-hidden="true"
        />

        {/* Floating cuisine doodle sticker */}
        <div className="absolute top-3 right-3 w-11 h-11 rounded-2xl bg-white/95 shadow-md flex items-center justify-center animate-wiggle">
          <FoodDoodle kind={cuisine.doodles[0]} className="w-7 h-7" />
        </div>

        {/* Bottom title over scrim */}
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight drop-shadow">
            {cuisine.name}
          </h3>
          <span className="text-xs font-semibold tracking-wide opacity-95 whitespace-nowrap">
            25 Recipes
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div
        className="relative p-5 flex-1 flex flex-col justify-between gap-4"
        style={{ backgroundColor: cuisine.softBg }}
      >
        <div className="space-y-2">
          <p
            className="font-script text-lg leading-snug"
            style={{ color: cuisine.badgeText }}
          >
            {cuisine.tagline}
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            {cuisine.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1.5 opacity-80" aria-hidden="true">
            <FoodDoodle kind={cuisine.doodles[1]} className="w-6 h-6" />
            <FoodDoodle kind={cuisine.doodles[2]} className="w-6 h-6" />
          </div>

          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white font-display font-semibold text-sm shadow-sm transition-transform duration-150 group-hover:translate-x-0.5 whitespace-nowrap shrink-0"
            style={{ backgroundColor: cuisine.accentHex }}
          >
            <span>Explore</span>
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
};
