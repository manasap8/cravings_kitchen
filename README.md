# Cravings Kitchen

A colourful, multi-page recipe discovery web application built with React, React Router, TypeScript, and Tailwind CSS. Browse 100 recipes across 4 cuisines and 5 meal categories, complete with individual dish photography, illustrated ingredients, step-by-step instructions, Veg / Non-Veg filtering, live recipe search, and saved favourites.

## Features

- **Multi-Page Navigation**: Dedicated URLs with browser back-button support, sticky navbar, breadcrumb trail, and a Back button on every page (`Home → Cuisine → Meal Category → Recipe Detail`).
- **100 Curated Recipes**: 4 cuisines × 5 meal categories × 5 dishes each:
  - **North Indian** (`north-indian`)
  - **South Indian** (`south-indian`)
  - **Italian** (`italian`)
  - **Chinese** (`chinese`)
- **Meal Categories**: Breakfast, Lunch, Dinner, Snacks, and Desserts for every cuisine.
- **Individual Dish Photography**: Each of the 100 recipes features its own dish photograph under `src/assets/images/dishes/`.
- **Smart Search & Autocomplete**: Live dropdown suggestions and priority-ranked search results with Veg / Non-Veg filtering.
- **Surprise Me!**: Jump straight to a random recipe from the hero section or popular dishes strip.
- **Saved Favourites**: Save and manage favourite recipes locally via browser `localStorage`.
- **Playful, Food-Themed UI**: Cuisine-specific colour themes, custom Google Fonts (`Fredoka`, `Pacifico`, `Poppins`), animated food doodles, wavy section dividers, and illustrated ingredient cards.

## Routes

| Route | Description |
| --- | --- |
| `/` | Home page with hero, rotating taglines, search, Surprise Me!, 4 cuisine cards, popular dishes, and desserts showcase |
| `/cuisine/:cuisineSlug` | Cuisine overview page displaying its 5 meal categories |
| `/cuisine/:cuisineSlug/:categorySlug` | Meal category page listing 5 recipes with Veg / Non-Veg filtering |
| `/recipe/:id` | Full recipe detail page with dish photo, metadata, illustrated ingredients, cooking steps, and related dishes |
| `/favourites` | Saved favourite recipes page |

## Tech Stack

- **Frontend**: React 19, TypeScript, React Router DOM 7
- **Styling**: Tailwind CSS 4 (`@tailwindcss/vite`), Lucide React icons
- **Build Tooling**: Vite 8

## Getting Started

### Prerequisites

- Node.js 18+ (or Bun)
- npm

### Installation & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server on port `3000`:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000` in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite dev server on port `3000` |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Removes build output directories |

## Project Structure

```text
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── assets/
    │   └── images/        # Hero, category spreads, and 100 individual dish photos
    ├── components/        # Navbar, Breadcrumb, cards, doodles, WavyDivider, Footer
    ├── context/           # FavouritesContext (localStorage persistence)
    ├── data/              # Cuisines, ingredient visuals, and 100 recipe datasets
    └── pages/             # HomePage, CuisinePage, CategoryPage, RecipeDetailPage, FavouritesPage
```
