export type CuisineSlug = 'north-indian' | 'south-indian' | 'italian' | 'chinese';
export type CategorySlug = 'breakfast' | 'lunch' | 'dinner' | 'snacks' | 'desserts';

export interface CuisineMeta {
  slug: CuisineSlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  accentHex: string;
  secondaryHex: string;
  softBg: string;
  borderTint: string;
  badgeText: string;
  doodles: ('chilli' | 'chapati' | 'garlic' | 'spoon' | 'dosa' | 'curry-leaf' | 'lemon' | 'pizza' | 'tomato' | 'whisk' | 'noodles' | 'chopsticks' | 'onion')[];
}

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  emoji: string;
  tagline: string;
  color: string;
  softBg: string;
}

export const HERO_TABLE_IMAGE = '/src/assets/images/cravings_hero_table_1797606713841.jpg';
export const DESSERTS_FEAST_IMAGE = '/src/assets/images/desserts_feast_1797606715874.jpg';

export const CUISINES: Record<CuisineSlug, CuisineMeta> = {
  'north-indian': {
    slug: 'north-indian',
    name: 'North Indian',
    tagline: 'Rich, creamy and full of masala magic!',
    description:
      'Slow-simmered gravies, smoky tandoor breads, crunchy street chaats, and syrup-soaked festive sweets.',
    image: '/src/assets/images/north_indian_feast_1797606714066.jpg',
    accentHex: '#FF5722',
    secondaryHex: '#E11D48',
    softBg: '#FFF4ED',
    borderTint: '#FED7AA',
    badgeText: '#C2410C',
    doodles: ['chilli', 'chapati', 'garlic', 'spoon'],
  },
  'south-indian': {
    slug: 'south-indian',
    name: 'South Indian',
    tagline: 'Crispy dosas, fragrant curry leaves & coastal warmth!',
    description:
      'Golden fermented crepes, pillowy idlis, tangy tamarind rice, fiery Chettinad spices, and coconut sweets.',
    image: '/src/assets/images/south_indian_feast_1797606713589.jpg',
    accentHex: '#059669',
    secondaryHex: '#EAB308',
    softBg: '#ECFDF5',
    borderTint: '#A7F3D0',
    badgeText: '#047857',
    doodles: ['dosa', 'curry-leaf', 'lemon', 'chilli'],
  },
  italian: {
    slug: 'italian',
    name: 'Italian',
    tagline: 'Sun-ripened tomatoes, stretchy cheese & pure comfort!',
    description:
      'Wood-fired pizzas, silky hand-tossed pastas, crisp garlic bruschetta, and espresso-kissed dolci.',
    image: '/src/assets/images/italian_feast_1797606713746.jpg',
    accentHex: '#DC2626',
    secondaryHex: '#16A34A',
    softBg: '#FEF2F2',
    borderTint: '#FECACA',
    badgeText: '#B91C1C',
    doodles: ['pizza', 'tomato', 'garlic', 'whisk'],
  },
  chinese: {
    slug: 'chinese',
    name: 'Chinese',
    tagline: 'Wok-tossed sizzle, steaming dumplings & bold sauces!',
    description:
      'Pillow-soft bao, crispy spring rolls, smoky Hakka noodles, spicy Schezwan bowls, and joyful treats.',
    image: '/src/assets/images/chinese_feast_1797606715275.jpg',
    accentHex: '#E11D48',
    secondaryHex: '#D97706',
    softBg: '#FFFBEB',
    borderTint: '#FDE68A',
    badgeText: '#B45309',
    doodles: ['noodles', 'chopsticks', 'onion', 'chilli'],
  },
};

export const CUISINE_LIST: CuisineMeta[] = [
  CUISINES['north-indian'],
  CUISINES['south-indian'],
  CUISINES.italian,
  CUISINES.chinese,
];

export const CATEGORIES: Record<CategorySlug, CategoryMeta> = {
  breakfast: {
    slug: 'breakfast',
    name: 'Breakfast',
    emoji: '🌅',
    tagline: 'Bright, delicious ways to wake up your taste buds!',
    color: '#F59E0B',
    softBg: '#FFFBEB',
  },
  lunch: {
    slug: 'lunch',
    name: 'Lunch',
    emoji: '☀️',
    tagline: 'Hearty midday plates packed with comfort and flavour!',
    color: '#FF6B2B',
    softBg: '#FFF7ED',
  },
  dinner: {
    slug: 'dinner',
    name: 'Dinner',
    emoji: '🌙',
    tagline: 'Cozy evening feasts made for second helpings!',
    color: '#0EA5E9',
    softBg: '#F0F9FF',
  },
  snacks: {
    slug: 'snacks',
    name: 'Snacks',
    emoji: '🍿',
    tagline: 'Crispy, spicy, shareable bites for tea-time cravings!',
    color: '#10B981',
    softBg: '#ECFDF5',
  },
  desserts: {
    slug: 'desserts',
    name: 'Desserts',
    emoji: '🍰',
    tagline: 'Sweet, dreamy finales worth saving room for!',
    color: '#EC4899',
    softBg: '#FDF2F8',
  },
};

export const CATEGORY_LIST: CategoryMeta[] = [
  CATEGORIES.breakfast,
  CATEGORIES.lunch,
  CATEGORIES.dinner,
  CATEGORIES.snacks,
  CATEGORIES.desserts,
];
