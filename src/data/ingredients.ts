/**
 * Reusable Ingredient Visual Library (75+ illustrated culinary ingredients)
 * Maps ingredient names to custom icon types, colour badges, and fallback emojis.
 */

export interface IngredientVisual {
  key: string;
  label: string;
  icon: string;
  svgKind:
    | 'salt'
    | 'sugar'
    | 'oil'
    | 'butter'
    | 'ghee'
    | 'milk'
    | 'curd'
    | 'onion'
    | 'garlic'
    | 'ginger'
    | 'tomato'
    | 'potato'
    | 'green-chilli'
    | 'red-chilli'
    | 'turmeric'
    | 'cumin'
    | 'coriander'
    | 'garam-masala'
    | 'mustard'
    | 'curry-leaves'
    | 'rice'
    | 'wheat-flour'
    | 'maida'
    | 'paneer'
    | 'chicken'
    | 'cheese'
    | 'basil'
    | 'pasta'
    | 'soy-sauce'
    | 'vinegar'
    | 'cardamom'
    | 'saffron'
    | 'coconut'
    | 'jaggery'
    | 'chocolate'
    | 'egg'
    | 'lemon'
    | 'pepper'
    | 'sesame'
    | 'nuts'
    | 'cream'
    | 'spinach'
    | 'mushroom'
    | 'bell-pepper'
    | 'carrot'
    | 'bread'
    | 'honey'
    | 'coffee'
    | 'mango'
    | 'tofu'
    | 'beans'
    | 'lentils'
    | 'spice'
    | 'herb'
    | 'noodles'
    | 'corn'
    | 'tamarind'
    | 'eggplant'
    | 'water';
  bg: string;
  ring: string;
  keywords: string[];
}

export const INGREDIENT_LIBRARY: IngredientVisual[] = [
  {
    key: 'salt',
    label: 'Salt',
    icon: '🧂',
    svgKind: 'salt',
    bg: '#F1F5F9',
    ring: '#CBD5E1',
    keywords: ['salt', 'sea salt', 'rock salt', 'kala namak'],
  },
  {
    key: 'sugar',
    label: 'Sugar',
    icon: '🍬',
    svgKind: 'sugar',
    bg: '#FDF2F8',
    ring: '#FBCFE8',
    keywords: ['sugar', 'powdered sugar', 'icing sugar', 'caster sugar', 'brown sugar'],
  },
  {
    key: 'oil',
    label: 'Cooking Oil',
    icon: '🫗',
    svgKind: 'oil',
    bg: '#FEF9C3',
    ring: '#FDE047',
    keywords: ['oil', 'olive oil', 'sesame oil', 'vegetable oil', 'mustard oil', 'cooking oil'],
  },
  {
    key: 'butter',
    label: 'Butter',
    icon: '🧈',
    svgKind: 'butter',
    bg: '#FEF3C7',
    ring: '#FCD34D',
    keywords: ['butter', 'salted butter', 'unsalted butter'],
  },
  {
    key: 'ghee',
    label: 'Ghee',
    icon: '🫕',
    svgKind: 'ghee',
    bg: '#FFEDD5',
    ring: '#FDBA74',
    keywords: ['ghee', 'clarified butter'],
  },
  {
    key: 'milk',
    label: 'Milk',
    icon: '🥛',
    svgKind: 'milk',
    bg: '#EFF6FF',
    ring: '#BFDBFE',
    keywords: ['milk', 'whole milk', 'soy milk', 'coconut milk', 'evaporated milk'],
  },
  {
    key: 'curd',
    label: 'Curd / Yogurt',
    icon: '🥣',
    svgKind: 'curd',
    bg: '#F0F9FF',
    ring: '#BAE6FD',
    keywords: ['curd', 'yogurt', 'dahi', 'greek yogurt'],
  },
  {
    key: 'cream',
    label: 'Fresh Cream',
    icon: '🍦',
    svgKind: 'cream',
    bg: '#FFFBEB',
    ring: '#FDE68A',
    keywords: ['cream', 'heavy cream', 'fresh cream', 'whipping cream', 'mascarpone', 'ricotta'],
  },
  {
    key: 'onion',
    label: 'Onion',
    icon: '🧅',
    svgKind: 'onion',
    bg: '#FAF5FF',
    ring: '#E9D5FF',
    keywords: ['onion', 'onions', 'shallot', 'spring onion', 'scallion'],
  },
  {
    key: 'garlic',
    label: 'Garlic',
    icon: '🧄',
    svgKind: 'garlic',
    bg: '#F8FAFC',
    ring: '#E2E8F0',
    keywords: ['garlic', 'garlic cloves', 'garlic paste'],
  },
  {
    key: 'ginger',
    label: 'Ginger',
    icon: '🫚',
    svgKind: 'ginger',
    bg: '#FEF3C7',
    ring: '#FBBF24',
    keywords: ['ginger', 'ginger paste', 'ginger-garlic'],
  },
  {
    key: 'tomato',
    label: 'Tomato',
    icon: '🍅',
    svgKind: 'tomato',
    bg: '#FEF2F2',
    ring: '#FECACA',
    keywords: ['tomato', 'tomatoes', 'cherry tomato', 'tomato puree', 'passata', 'marinara'],
  },
  {
    key: 'potato',
    label: 'Potato',
    icon: '🥔',
    svgKind: 'potato',
    bg: '#FEF3C7',
    ring: '#FDE68A',
    keywords: ['potato', 'potatoes', 'aloo', 'baby potato'],
  },
  {
    key: 'green-chilli',
    label: 'Green Chilli',
    icon: '🌶️',
    svgKind: 'green-chilli',
    bg: '#ECFDF5',
    ring: '#A7F3D0',
    keywords: ['green chilli', 'green chillies', 'jalapeno', 'serrano'],
  },
  {
    key: 'red-chilli',
    label: 'Red Chilli',
    icon: '🌶️',
    svgKind: 'red-chilli',
    bg: '#FEF2F2',
    ring: '#FCA5A5',
    keywords: ['red chilli', 'chilli powder', 'chilli flakes', 'cayenne', 'paprika', 'dried red chilli', 'schezwan'],
  },
  {
    key: 'turmeric',
    label: 'Turmeric',
    icon: '🟡',
    svgKind: 'turmeric',
    bg: '#FEF9C3',
    ring: '#FACC15',
    keywords: ['turmeric', 'haldi'],
  },
  {
    key: 'cumin',
    label: 'Cumin',
    icon: '🌿',
    svgKind: 'cumin',
    bg: '#FFF7ED',
    ring: '#FED7AA',
    keywords: ['cumin', 'jeera', 'cumin seeds', 'cumin powder'],
  },
  {
    key: 'coriander',
    label: 'Coriander',
    icon: '🌿',
    svgKind: 'coriander',
    bg: '#ECFDF5',
    ring: '#6EE7B7',
    keywords: ['coriander', 'cilantro', 'dhania', 'parsley'],
  },
  {
    key: 'garam-masala',
    label: 'Garam Masala',
    icon: '🫙',
    svgKind: 'garam-masala',
    bg: '#FFF1F2',
    ring: '#FECDD3',
    keywords: ['garam masala', 'chaat masala', 'chole masala', 'pav bhaji masala', 'sambar powder', 'chettinad', 'bisi bele'],
  },
  {
    key: 'mustard',
    label: 'Mustard Seeds',
    icon: '🟡',
    svgKind: 'mustard',
    bg: '#FEFCE8',
    ring: '#FDE047',
    keywords: ['mustard seeds', 'rai', 'mustard'],
  },
  {
    key: 'curry-leaves',
    label: 'Curry Leaves',
    icon: '🍃',
    svgKind: 'curry-leaves',
    bg: '#DCFCE7',
    ring: '#86EFAC',
    keywords: ['curry leaves', 'kadi patta', 'bay leaf'],
  },
  {
    key: 'rice',
    label: 'Rice',
    icon: '🍚',
    svgKind: 'rice',
    bg: '#F8FAFC',
    ring: '#CBD5E1',
    keywords: ['rice', 'basmati', 'arborio', 'sona masoori', 'idli rice', 'jasmine rice', 'poha'],
  },
  {
    key: 'wheat-flour',
    label: 'Wheat Flour',
    icon: '🌾',
    svgKind: 'wheat-flour',
    bg: '#FEF3C7',
    ring: '#FCD34D',
    keywords: ['wheat flour', 'atta', 'whole wheat', 'besan', 'gram flour', 'rava', 'semolina', 'rice flour'],
  },
  {
    key: 'maida',
    label: 'All-Purpose Flour',
    icon: '🥣',
    svgKind: 'maida',
    bg: '#F8FAFC',
    ring: '#E2E8F0',
    keywords: ['maida', 'all-purpose flour', 'flour', 'cornflour', 'cornstarch', 'pastry'],
  },
  {
    key: 'paneer',
    label: 'Paneer',
    icon: '🧀',
    svgKind: 'paneer',
    bg: '#FFFBEB',
    ring: '#FDE68A',
    keywords: ['paneer', 'cottage cheese', 'khoya', 'mawa'],
  },
  {
    key: 'chicken',
    label: 'Chicken',
    icon: '🍗',
    svgKind: 'chicken',
    bg: '#FFF1F2',
    ring: '#FDA4AF',
    keywords: ['chicken', 'pancetta', 'bacon'],
  },
  {
    key: 'cheese',
    label: 'Cheese',
    icon: '🧀',
    svgKind: 'cheese',
    bg: '#FEF9C3',
    ring: '#FDE047',
    keywords: ['cheese', 'mozzarella', 'parmesan', 'cheddar', 'pecorino'],
  },
  {
    key: 'basil',
    label: 'Fresh Basil',
    icon: '🌿',
    svgKind: 'basil',
    bg: '#ECFDF5',
    ring: '#6EE7B7',
    keywords: ['basil', 'oregano', 'thyme', 'rosemary', 'mint'],
  },
  {
    key: 'pasta',
    label: 'Pasta',
    icon: '🍝',
    svgKind: 'pasta',
    bg: '#FEF3C7',
    ring: '#FCD34D',
    keywords: ['pasta', 'spaghetti', 'penne', 'fettuccine', 'lasagna', 'gnocchi'],
  },
  {
    key: 'noodles',
    label: 'Noodles',
    icon: '🍜',
    svgKind: 'noodles',
    bg: '#FFF7ED',
    ring: '#FDBA74',
    keywords: ['noodles', 'hakka noodles', 'wonton wrappers', 'spring roll'],
  },
  {
    key: 'soy-sauce',
    label: 'Soy Sauce',
    icon: '🥢',
    svgKind: 'soy-sauce',
    bg: '#FEF2F2',
    ring: '#FCA5A5',
    keywords: ['soy sauce', 'black bean sauce', 'hoisin', 'chilli sauce', 'oyster sauce'],
  },
  {
    key: 'vinegar',
    label: 'Vinegar',
    icon: '🍶',
    svgKind: 'vinegar',
    bg: '#F0F9FF',
    ring: '#BAE6FD',
    keywords: ['vinegar', 'balsamic', 'rice vinegar'],
  },
  {
    key: 'cardamom',
    label: 'Cardamom',
    icon: '🫛',
    svgKind: 'cardamom',
    bg: '#ECFDF5',
    ring: '#A7F3D0',
    keywords: ['cardamom', 'elaichi', 'cinnamon', 'cloves', 'star anise', 'fennel', 'fenugreek', 'kasuri methi'],
  },
  {
    key: 'saffron',
    label: 'Saffron',
    icon: '🧡',
    svgKind: 'saffron',
    bg: '#FFF7ED',
    ring: '#FB923C',
    keywords: ['saffron', 'kesar', 'rose water', 'kewra'],
  },
  {
    key: 'coconut',
    label: 'Coconut',
    icon: '🥥',
    svgKind: 'coconut',
    bg: '#F8FAFC',
    ring: '#CBD5E1',
    keywords: ['coconut', 'desiccated coconut'],
  },
  {
    key: 'jaggery',
    label: 'Jaggery',
    icon: '🍯',
    svgKind: 'jaggery',
    bg: '#FEF3C7',
    ring: '#F59E0B',
    keywords: ['jaggery', 'gur'],
  },
  {
    key: 'chocolate',
    label: 'Chocolate / Cocoa',
    icon: '🍫',
    svgKind: 'chocolate',
    bg: '#F5EFE6',
    ring: '#D6B89C',
    keywords: ['chocolate', 'cocoa', 'cocoa powder'],
  },
  {
    key: 'egg',
    label: 'Eggs',
    icon: '🥚',
    svgKind: 'egg',
    bg: '#FFFBEB',
    ring: '#FDE68A',
    keywords: ['egg', 'eggs', 'egg yolk'],
  },
  {
    key: 'lemon',
    label: 'Lemon / Lime',
    icon: '🍋',
    svgKind: 'lemon',
    bg: '#FEFCE8',
    ring: '#FDE047',
    keywords: ['lemon', 'lime', 'lemon juice', 'pomelo'],
  },
  {
    key: 'pepper',
    label: 'Black Pepper',
    icon: '⚫',
    svgKind: 'pepper',
    bg: '#F1F5F9',
    ring: '#94A3B8',
    keywords: ['pepper', 'black pepper', 'sichuan pepper', 'peppercorns'],
  },
  {
    key: 'sesame',
    label: 'Sesame Seeds',
    icon: '✨',
    svgKind: 'sesame',
    bg: '#FFFBEB',
    ring: '#FDE68A',
    keywords: ['sesame', 'sesame seeds', 'white sesame'],
  },
  {
    key: 'nuts',
    label: 'Nuts & Dry Fruits',
    icon: '🥜',
    svgKind: 'nuts',
    bg: '#FFF7ED',
    ring: '#FDBA74',
    keywords: ['cashew', 'cashews', 'almond', 'almonds', 'pistachio', 'pistachios', 'peanut', 'peanuts', 'raisins', 'walnuts', 'pine nuts'],
  },
  {
    key: 'spinach',
    label: 'Spinach / Greens',
    icon: '🥬',
    svgKind: 'spinach',
    bg: '#ECFDF5',
    ring: '#6EE7B7',
    keywords: ['spinach', 'palak', 'cabbage', 'lettuce', 'bok choy', 'peas', 'green peas', 'beans', 'french beans'],
  },
  {
    key: 'mushroom',
    label: 'Mushrooms',
    icon: '🍄',
    svgKind: 'mushroom',
    bg: '#F8FAFC',
    ring: '#CBD5E1',
    keywords: ['mushroom', 'mushrooms', 'shiitake'],
  },
  {
    key: 'bell-pepper',
    label: 'Bell Pepper',
    icon: '🫑',
    svgKind: 'bell-pepper',
    bg: '#ECFDF5',
    ring: '#6EE7B7',
    keywords: ['bell pepper', 'capsicum'],
  },
  {
    key: 'carrot',
    label: 'Carrot',
    icon: '🥕',
    svgKind: 'carrot',
    bg: '#FFF7ED',
    ring: '#FB923C',
    keywords: ['carrot', 'carrots', 'gajar'],
  },
  {
    key: 'eggplant',
    label: 'Eggplant / Veggies',
    icon: '🍆',
    svgKind: 'eggplant',
    bg: '#FAF5FF',
    ring: '#D8B4FE',
    keywords: ['eggplant', 'brinjal', 'baingan', 'zucchini', 'cauliflower', 'drumstick', 'celery'],
  },
  {
    key: 'bread',
    label: 'Bread / Buns',
    icon: '🥖',
    svgKind: 'bread',
    bg: '#FEF3C7',
    ring: '#FCD34D',
    keywords: ['bread', 'baguette', 'ciabatta', 'pav', 'kulcha', 'buns', 'roti', 'naan', 'parotta', 'ladyfinger', 'biscuits', 'cannoli'],
  },
  {
    key: 'honey',
    label: 'Honey / Syrup',
    icon: '🍯',
    svgKind: 'honey',
    bg: '#FEF9C3',
    ring: '#FACC15',
    keywords: ['honey', 'maple syrup', 'syrup'],
  },
  {
    key: 'coffee',
    label: 'Espresso / Tea',
    icon: '☕',
    svgKind: 'coffee',
    bg: '#F5EFE6',
    ring: '#C7A987',
    keywords: ['espresso', 'coffee', 'vanilla', 'baking powder', 'yeast', 'baking soda'],
  },
  {
    key: 'mango',
    label: 'Fresh Fruit',
    icon: '🥭',
    svgKind: 'mango',
    bg: '#FEF3C7',
    ring: '#FBBF24',
    keywords: ['mango', 'dates', 'banana', 'berry', 'berries', 'strawberry', 'ice cream'],
  },
  {
    key: 'tofu',
    label: 'Tofu',
    icon: '⬜',
    svgKind: 'tofu',
    bg: '#F8FAFC',
    ring: '#E2E8F0',
    keywords: ['tofu', 'silken tofu', 'firm tofu'],
  },
  {
    key: 'beans',
    label: 'Beans & Chickpeas',
    icon: '🫘',
    svgKind: 'beans',
    bg: '#FEF2F2',
    ring: '#FCA5A5',
    keywords: ['rajma', 'kidney beans', 'chickpeas', 'chole', 'chana', 'cannellini', 'black beans'],
  },
  {
    key: 'lentils',
    label: 'Lentils / Dal',
    icon: '🥣',
    svgKind: 'lentils',
    bg: '#FFFBEB',
    ring: '#FCD34D',
    keywords: ['dal', 'urad', 'toor', 'moong', 'lentils', 'chana dal', 'black urad'],
  },
  {
    key: 'corn',
    label: 'Sweet Corn / Sago',
    icon: '🌽',
    svgKind: 'corn',
    bg: '#FEF9C3',
    ring: '#FDE047',
    keywords: ['corn', 'sweet corn', 'sago', 'tapioca', 'vermicelli', 'oats'],
  },
  {
    key: 'tamarind',
    label: 'Tamarind / Chutney',
    icon: '🟤',
    svgKind: 'tamarind',
    bg: '#FFF7ED',
    ring: '#FDBA74',
    keywords: ['tamarind', 'imli', 'amchur', 'red bean paste', 'pesto'],
  },
  {
    key: 'water',
    label: 'Water / Broth',
    icon: '💧',
    svgKind: 'water',
    bg: '#EFF6FF',
    ring: '#BFDBFE',
    keywords: ['water', 'broth', 'stock', 'warm water'],
  },
];

const DEFAULT_INGREDIENT: IngredientVisual = {
  key: 'spice',
  label: 'Pantry Staple',
  icon: '✨',
  svgKind: 'spice',
  bg: '#FFF7ED',
  ring: '#FED7AA',
  keywords: [],
};

/**
 * Matches any ingredient string from a recipe to its closest illustrated badge.
 */
export function getIngredientVisual(ingredientName: string): IngredientVisual {
  const normalized = ingredientName.toLowerCase();

  // Prioritize longer keyword phrases first so "green chilli" beats "chilli"
  let bestMatch: IngredientVisual | null = null;
  let longestKeyword = 0;

  for (const item of INGREDIENT_LIBRARY) {
    for (const kw of item.keywords) {
      if (normalized.includes(kw) && kw.length > longestKeyword) {
        bestMatch = item;
        longestKeyword = kw.length;
      }
    }
  }

  return bestMatch ?? DEFAULT_INGREDIENT;
}
