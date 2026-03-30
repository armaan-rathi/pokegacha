# PokéGacha

A Pokemon gacha (loot-pull) web app where you spend coins to open packs and collect all 1,025 Pokemon across every generation. Built with React, Vite, and Tailwind CSS.

## What is this?

PokéGacha is a browser-based collectible card game inspired by gacha mechanics. Pick a generation pack, spend coins, and pull random Pokemon with animated reveals. Each pull has a chance of landing common, uncommon, rare, epic, or legendary Pokemon — and if you're lucky, a shiny variant.

### Features

- **9 Generation Packs** — Pull from Kanto (Gen I) all the way through Paldea (Gen IX), covering every mainline Pokemon
- **1,025 Pokemon** — Full Pokedex with accurate types, evolution chains, and rarity tiers
- **Pull Animations** — Pokeball shake & reveal sequences with ball type based on the rarest pull (Poke Ball, Great Ball, Ultra Ball, Premier Ball, Master Ball)
- **Shiny Pokemon** — Small chance of pulling a shiny variant with rainbow-border cards and prismatic effects
- **Collection Tracker** — Browse your full Pokedex with filters for generation, rarity, type, shiny status, and more. Uncollected Pokemon show as silhouettes
- **Single & Multi-Pull** — Pull 1 for 10 coins or 10 for 100 coins, with a "Next" button and auto-advance during multi-pulls
- **Coin Shop** — Buy coins to keep pulling (free for now!)
- **Responsive Design** — Works on both desktop and mobile
- **Local Persistence** — Collection and coin balance saved to localStorage per user
- **Deployable to Vercel** — Includes SPA rewrite config for clean routing

### Rarity Rates

| Rarity    | Rate |
|-----------|------|
| Common    | 54%  |
| Uncommon  | 30%  |
| Rare      | 10%  |
| Epic      |  5%  |
| Legendary |  1%  |

Shiny chance: **1 in 200** per pull.

## Running Locally

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- npm (comes with Node.js)

### Setup

```bash
# Clone the repo
git clone https://github.com/your-username/poke-gacha.git
cd poke-gacha

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be running at [http://localhost:5173](http://localhost:5173).

### Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Deploying

The project includes a `vercel.json` with SPA rewrites pre-configured. To deploy:

1. Push your repo to GitHub
2. Import the project on [vercel.com](https://vercel.com)
3. Vercel auto-detects Vite — no extra config needed

## Tech Stack

- **React 19** — UI framework
- **Vite 8** — Dev server & bundler
- **Tailwind CSS 4** — Utility-first styling
- **React Router 7** — Client-side routing
- **PokeAPI Sprites** — Pokemon & type images via [PokeAPI/sprites](https://github.com/PokeAPI/sprites)

## Project Structure

```
src/
├── App.jsx                  # Root app with routing & auth
├── main.jsx                 # Entry point
├── index.css                # Global styles & animations
├── components/
│   ├── Layout.jsx           # Navbar, coin shop, page wrapper
│   ├── PokemonCard.jsx      # Pokemon card with sprite, types, rarity
│   ├── PokemonDetailModal.jsx # Detail view for a collected Pokemon
│   ├── PullAnimation.jsx    # Pokeball shake, reveal, & summary
│   ├── CoinDisplay.jsx      # Coin counter in navbar
│   ├── RarityBadge.jsx      # Colored rarity label
│   └── TypeIcon.jsx         # PokeAPI type sprite images
├── pages/
│   ├── PullPage.jsx         # Pack selection & pull buttons
│   ├── CollectionPage.jsx   # Filterable Pokedex grid
│   └── LoginPage.jsx        # Username entry screen
├── hooks/
│   ├── useAuth.js           # Login/logout with localStorage
│   ├── useCollection.js     # Collection state, coins, pull results
│   ├── useGacha.js          # Pull logic, rarity rolls, shiny rolls
│   └── useLocalStorage.js   # Generic localStorage hook
└── data/
    ├── pokemon.js           # All 1,025 Pokemon with types & evolutions
    ├── packs.js             # 9 generation pack definitions
    ├── rarities.js          # Rarity tiers, colors, and rates
    └── constants.js         # Sprite URLs and config
```

## Credits

- Pokemon sprites from [PokeAPI/sprites](https://github.com/PokeAPI/sprites)
- Pokemon is a trademark of Nintendo / Game Freak / The Pokemon Company. This is a fan project and is not affiliated with or endorsed by any of them.
