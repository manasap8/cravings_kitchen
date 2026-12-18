import React, { useState } from 'react';
import type { DishArtConfig } from '../data/recipeTypes';

interface DishArtworkProps {
  name: string;
  art: DishArtConfig;
  image?: string;
  preferPhoto?: boolean;
  className?: string;
}

/**
 * Renders either a verified high-res food photograph (for featured/hero cards)
 * or a bespoke multi-layered custom SVG culinary illustration tailored to the dish.
 * Includes guaranteed fallback so zero broken images ever appear.
 */
export const DishArtwork: React.FC<DishArtworkProps> = ({
  name,
  art,
  image,
  preferPhoto = false,
  className = 'w-full h-full',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (preferPhoto && image && !imgFailed) {
    return (
      <img
        src={image}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${className} object-cover`}
      />
    );
  }

  return (
    <div
      className={`${className} relative flex items-center justify-center overflow-hidden select-none`}
      style={{
        background: `linear-gradient(135deg, ${art.bgFrom} 0%, ${art.bgTo} 100%)`,
      }}
      role="img"
      aria-label={name}
    >
      {/* Subtle decorative tablecloth polka pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none" aria-hidden="true">
        <defs>
          <pattern id={`dots-${art.template}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="1.5" fill={art.primary} opacity="0.35" />
            <circle cx="18" cy="18" r="1.5" fill={art.garnish} opacity="0.25" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#dots-${art.template})`} />
      </svg>

      {/* Main Dish Plate SVG */}
      <svg viewBox="0 0 240 180" className="w-[84%] h-[84%] drop-shadow-md relative z-10" aria-hidden="true">
        {/* Soft plate shadow */}
        <ellipse cx="120" cy="154" rx="74" ry="12" fill="#0F172A" opacity="0.09" />

        {renderTemplate(art)}

        {/* Steam wisps for warm savoury dishes */}
        {(art.template === 'curry-bowl' ||
          art.template === 'soup-bowl' ||
          art.template === 'noodles-bowl' ||
          art.template === 'dumpling-basket' ||
          art.template === 'rice-bowl') && (
          <g opacity="0.65">
            <path
              d="M95 36C91 28 99 22 95 14"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M120 32C116 24 124 18 120 10"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M145 36C141 28 149 22 145 14"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}
      </svg>

      {/* Small corner emoji accent */}
      <span
        className="absolute bottom-2.5 right-3 text-2xl drop-shadow-sm pointer-events-none"
        aria-hidden="true"
      >
        {art.emoji}
      </span>
    </div>
  );
};

function renderTemplate(art: DishArtConfig) {
  const { template, primary, secondary, garnish } = art;

  switch (template) {
    case 'curry-bowl':
      return (
        <g>
          {/* Bowl outer */}
          <path d="M46 86H194C190 132 160 150 120 150C80 150 50 132 46 86Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="3" />
          <ellipse cx="120" cy="86" rx="74" ry="22" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="3" />
          {/* Rich curry */}
          <ellipse cx="120" cy="88" rx="64" ry="17" fill={primary} />
          {/* Cream/oil swirl */}
          <path d="M88 87C102 79 132 79 148 88C136 96 106 96 96 89" stroke={secondary} strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.9" />
          {/* Chunks & garnish */}
          <circle cx="102" cy="86" r="6" fill={secondary} opacity="0.85" />
          <circle cx="136" cy="89" r="5.5" fill={secondary} opacity="0.85" />
          <ellipse cx="118" cy="83" rx="6" ry="3" fill={garnish} transform="rotate(-15 118 83)" />
          <ellipse cx="128" cy="86" rx="5" ry="2.5" fill={garnish} transform="rotate(20 128 86)" />
        </g>
      );

    case 'flatbread':
      return (
        <g>
          <ellipse cx="120" cy="100" rx="78" ry="44" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <ellipse cx="120" cy="98" rx="64" ry="34" fill={primary} stroke="#B45309" strokeWidth="2.5" />
          <ellipse cx="120" cy="98" rx="54" ry="27" fill={secondary} opacity="0.45" />
          {/* Blister spots & herbs */}
          <circle cx="94" cy="90" r="6" fill="#92400E" opacity="0.45" />
          <circle cx="142" cy="94" r="7" fill="#92400E" opacity="0.4" />
          <circle cx="116" cy="110" r="5" fill="#92400E" opacity="0.45" />
          <circle cx="120" cy="95" r="9" fill="#FDE047" opacity="0.9" />
          <circle cx="108" cy="88" r="3" fill={garnish} />
          <circle cx="133" cy="104" r="3" fill={garnish} />
          <circle cx="124" cy="84" r="2.5" fill={garnish} />
        </g>
      );

    case 'rice-bowl':
      return (
        <g>
          <path d="M50 92H190C186 134 158 150 120 150C82 150 54 134 50 92Z" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="3" />
          {/* Fluffy rice dome */}
          <path d="M58 92C64 56 176 56 182 92Z" fill={primary} stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="120" cy="92" rx="66" ry="14" fill={primary} />
          {/* Curry / toppings */}
          <ellipse cx="132" cy="88" rx="34" ry="10" fill={secondary} opacity="0.9" />
          <circle cx="92" cy="82" r="4" fill={garnish} />
          <circle cx="104" cy="76" r="4" fill={garnish} />
          <circle cx="144" cy="84" r="4" fill={garnish} />
          <circle cx="122" cy="72" r="3.5" fill="#EA580C" />
        </g>
      );

    case 'dosa-platter':
      return (
        <g>
          {/* Banana leaf */}
          <path d="M36 96C36 66 204 66 204 96C204 128 36 128 36 96Z" fill="#16A34A" stroke="#15803D" strokeWidth="3" />
          <path d="M44 96H196" stroke="#86EFAC" strokeWidth="2" opacity="0.6" />
          {/* Crispy cone / crepe */}
          <path d="M62 114L168 62C182 72 184 96 170 112C140 126 92 124 62 114Z" fill={primary} stroke="#92400E" strokeWidth="2.5" />
          <ellipse cx="166" cy="82" rx="10" ry="18" transform="rotate(-25 166 82)" fill={secondary} stroke="#92400E" strokeWidth="2" />
          {/* Chutney bowls */}
          <circle cx="72" cy="84" r="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="72" cy="84" r="10" fill={secondary} />
          <circle cx="176" cy="122" r="13" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="176" cy="122" r="9" fill={garnish} />
        </g>
      );

    case 'idli-vada':
      return (
        <g>
          <ellipse cx="120" cy="102" rx="80" ry="42" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
          {/* 3 fluffy idlis / puffs */}
          <ellipse cx="86" cy="92" rx="22" ry="14" fill={primary} stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="126" cy="84" rx="22" ry="14" fill={primary} stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="108" cy="112" rx="22" ry="14" fill={primary} stroke="#CBD5E1" strokeWidth="2" />
          {/* Sambar bowl */}
          <circle cx="164" cy="108" r="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="164" cy="108" r="15" fill={secondary} />
          <circle cx="160" cy="105" r="3" fill={garnish} />
          <circle cx="169" cy="111" r="2.5" fill={garnish} />
        </g>
      );

    case 'pizza':
      return (
        <g>
          {/* Wooden peel */}
          <circle cx="120" cy="96" r="64" fill="#D97706" stroke="#92400E" strokeWidth="3" />
          {/* Crust + Sauce */}
          <circle cx="120" cy="96" r="56" fill="#FDE68A" stroke="#B45309" strokeWidth="3" />
          <circle cx="120" cy="96" r="46" fill={primary} />
          {/* Mozzarella pools */}
          <circle cx="100" cy="82" r="11" fill={secondary} />
          <circle cx="138" cy="84" r="12" fill={secondary} />
          <circle cx="116" cy="114" r="12" fill={secondary} />
          <circle cx="142" cy="112" r="9" fill={secondary} />
          <circle cx="96" cy="108" r="9" fill={secondary} />
          {/* Basil leaves */}
          <ellipse cx="118" cy="92" rx="7" ry="4" fill={garnish} transform="rotate(-25 118 92)" />
          <ellipse cx="136" cy="102" rx="6" ry="3.5" fill={garnish} transform="rotate(30 136 102)" />
          <ellipse cx="102" cy="96" rx="6" ry="3.5" fill={garnish} transform="rotate(15 102 96)" />
        </g>
      );

    case 'pasta-bowl':
      return (
        <g>
          <ellipse cx="120" cy="98" rx="76" ry="44" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <ellipse cx="120" cy="98" rx="60" ry="32" fill="#FEF3C7" />
          {/* Twirled pasta ribbons */}
          <path d="M78 96C92 74 148 74 162 96" stroke={primary} strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M82 104C102 84 138 84 158 104" stroke={secondary} strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M90 112C108 98 132 98 150 112" stroke={primary} strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Herbs */}
          <circle cx="112" cy="86" r="4" fill={garnish} />
          <circle cx="128" cy="94" r="4" fill={garnish} />
          <circle cx="120" cy="104" r="3.5" fill={garnish} />
        </g>
      );

    case 'layered-bake':
      return (
        <g>
          {/* Ceramic dish */}
          <rect x="52" y="66" width="136" height="74" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          {/* Layered slice */}
          <rect x="66" y="76" width="108" height="16" rx="4" fill={primary} />
          <rect x="66" y="94" width="108" height="14" rx="4" fill={secondary} />
          <rect x="66" y="110" width="108" height="18" rx="4" fill={primary} opacity="0.85" />
          <ellipse cx="120" cy="78" rx="12" ry="5" fill={garnish} />
          <circle cx="94" cy="84" r="3" fill={garnish} />
          <circle cx="148" cy="84" r="3" fill={garnish} />
        </g>
      );

    case 'soup-bowl':
      return (
        <g>
          <path d="M52 88H188C184 132 156 148 120 148C84 148 56 132 52 88Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <ellipse cx="120" cy="88" rx="68" ry="20" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
          <ellipse cx="120" cy="90" rx="58" ry="15" fill={primary} />
          {/* Veggies & tofu floating */}
          <rect x="96" y="84" width="10" height="8" rx="2" fill={secondary} />
          <rect x="130" y="88" width="10" height="8" rx="2" fill={secondary} />
          <circle cx="116" cy="86" r="4" fill={garnish} />
          <circle cx="146" cy="85" r="3.5" fill={garnish} />
        </g>
      );

    case 'noodles-bowl':
      return (
        <g>
          <path d="M52 92H188C182 134 156 150 120 150C84 150 58 134 52 92Z" fill="#DC2626" stroke="#991B1B" strokeWidth="3" />
          <ellipse cx="120" cy="92" rx="68" ry="18" fill="#FEF3C7" stroke="#991B1B" strokeWidth="2.5" />
          <path d="M72 90C86 72 154 72 168 90" stroke={primary} strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M78 96C98 80 142 80 162 96" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M90 102C108 90 132 90 150 102" stroke={primary} strokeWidth="6" strokeLinecap="round" fill="none" />
          {/* Peppers & chopsticks */}
          <circle cx="100" cy="86" r="4" fill={secondary} />
          <circle cx="138" cy="88" r="4" fill={garnish} />
          <path d="M132 48L182 88M146 44L190 82" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'dumpling-basket':
      return (
        <g>
          {/* Bamboo steamer */}
          <ellipse cx="120" cy="106" rx="74" ry="38" fill="#D97706" stroke="#92400E" strokeWidth="3" />
          <ellipse cx="120" cy="98" rx="66" ry="32" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
          {/* 4 pleated dumplings */}
          <ellipse cx="96" cy="92" rx="18" ry="13" fill={primary} stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="142" cy="92" rx="18" ry="13" fill={primary} stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="118" cy="108" rx="18" ry="13" fill={primary} stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="120" cy="82" rx="15" ry="11" fill={secondary} stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="120" cy="82" r="3" fill={garnish} />
        </g>
      );

    case 'skewer-plate':
      return (
        <g>
          <rect x="44" y="56" width="152" height="84" rx="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          {/* 2 skewers */}
          <path d="M62 84H178" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M62 112H178" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="78" y="74" width="20" height="20" rx="5" fill={primary} />
          <rect x="108" y="74" width="20" height="20" rx="5" fill={garnish} />
          <rect x="138" y="74" width="20" height="20" rx="5" fill={secondary} />
          <rect x="78" y="102" width="20" height="20" rx="5" fill={secondary} />
          <rect x="108" y="102" width="20" height="20" rx="5" fill={primary} />
          <rect x="138" y="102" width="20" height="20" rx="5" fill={garnish} />
        </g>
      );

    case 'crispy-snacks':
      return (
        <g>
          <ellipse cx="120" cy="104" rx="76" ry="38" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          {/* Golden triangles / bites */}
          <path d="M74 114L96 70L118 114Z" fill={primary} stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M112 118L134 72L156 118Z" fill={secondary} stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="158" cy="96" r="14" fill={garnish} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="82" cy="96" r="11" fill={primary} opacity="0.9" />
        </g>
      );

    case 'sandwich':
      return (
        <g>
          <ellipse cx="120" cy="104" rx="78" ry="38" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <rect x="64" y="88" width="112" height="24" rx="8" fill={primary} stroke="#92400E" strokeWidth="2.5" />
          <rect x="68" y="80" width="104" height="12" rx="4" fill={garnish} />
          <rect x="64" y="68" width="112" height="18" rx="8" fill={secondary} stroke="#B45309" strokeWidth="2.5" />
          <path d="M84 72L100 84M120 72L136 84" stroke="#B45309" strokeWidth="2" opacity="0.4" />
        </g>
      );

    case 'pastry-bake':
      return (
        <g>
          <ellipse cx="120" cy="104" rx="74" ry="38" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <ellipse cx="120" cy="94" rx="48" ry="26" fill={primary} stroke="#92400E" strokeWidth="2.5" />
          <ellipse cx="120" cy="90" rx="34" ry="18" fill={secondary} />
          <path d="M98 86C112 78 128 78 142 86" stroke={garnish} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>
      );

    case 'syrup-sweets':
      return (
        <g>
          <path d="M56 92H184C178 132 152 146 120 146C88 146 62 132 56 92Z" fill="#FDF2F8" stroke="#FBCFE8" strokeWidth="3" />
          <ellipse cx="120" cy="92" rx="64" ry="18" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="96" cy="92" r="15" fill={primary} stroke="#92400E" strokeWidth="2" />
          <circle cx="142" cy="92" r="15" fill={primary} stroke="#92400E" strokeWidth="2" />
          <circle cx="119" cy="84" r="16" fill={secondary} stroke="#92400E" strokeWidth="2" />
          <circle cx="119" cy="74" r="3" fill={garnish} />
          <circle cx="96" cy="84" r="2.5" fill={garnish} />
          <circle cx="142" cy="84" r="2.5" fill={garnish} />
        </g>
      );

    case 'frozen-treat':
      return (
        <g>
          <path d="M76 94H164L146 138H94L76 94Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <rect x="112" y="138" width="16" height="10" fill="#CBD5E1" />
          <ellipse cx="120" cy="148" rx="28" ry="6" fill="#E2E8F0" />
          <circle cx="104" cy="86" r="20" fill={primary} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="136" cy="86" r="20" fill={secondary} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="120" cy="68" r="18" fill={primary} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="120" cy="49" r="6" fill={garnish} />
        </g>
      );

    case 'salad-plate':
    default:
      return (
        <g>
          <circle cx="120" cy="96" r="58" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="104" cy="90" r="16" fill={primary} />
          <circle cx="136" cy="90" r="16" fill={secondary} stroke="#E2E8F0" strokeWidth="2" />
          <circle cx="120" cy="112" r="16" fill={primary} />
          <ellipse cx="120" cy="92" rx="10" ry="6" fill={garnish} transform="rotate(-20 120 92)" />
          <ellipse cx="96" cy="108" rx="8" ry="5" fill={garnish} transform="rotate(30 96 108)" />
        </g>
      );
  }
}
