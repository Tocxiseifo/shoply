# Shoply — E-Commerce Storefront

A responsive demo storefront built with React 19, TypeScript, Vite, Tailwind CSS, and Material UI. Product data comes from the public [Fake Store API](https://fakestoreapi.com/); cart, favorites, and demo login state are stored in the browser with `localStorage`. There is no custom backend, payment processing, or real authentication.

**Live Demo:** [e-commerce-sigma-snowy.vercel.app](https://e-commerce-sigma-snowy.vercel.app/)

## Screenshots

![Shoply storefront home page](docs/screenshots/shoply-home.webp)

## Features

- Home page with hero, featured products, promotional banner, benefits section, and footer
- Product catalog fetched with Axios from Fake Store API
- "Most Popular" row showing the first four products returned by the API (a static slice, not sales-ranked)
- New Arrival page showing products 6–20 from the API response
- Product details page with image, category, description, rating, review count, price, favorite toggle, and add/remove cart action
- Favorites page backed by React Context and `localStorage`
- Cart page with quantity increase/decrease, item removal, per-item quantity, subtotal, zero-shipping display, and calculated total
- Demo checkout that navigates to an order-success page and clears the cart when continuing shopping
- Simulated login form with basic email/password validation; no credentials are sent anywhere
- Mobile navigation drawer using Material UI
- Responsive Tailwind layout and Motion entrance/scroll animations
- Configurable API origin through `VITE_API_BASE_URL`

## Architecture

```text
Browser (React 19 SPA on Vercel)
   │
   ├── App.tsx ── cart, favorites, demo login, quantity state
   │        └── React Context (src/Contexts/Context.tsx)
   │                 ├── localStorage: "cart"
   │                 ├── localStorage: "favoriteItems"
   │                 └── localStorage: "isLoggedIn"
   │
   ├── React Router routes
   │     ├── /                    Home
   │     ├── /product/:productId  Product details
   │     ├── /NewArrival          Product list slice
   │     ├── /Favorite            Saved products
   │     ├── /Cart                Cart and order summary
   │     ├── /OrderSuccess        Simulated order confirmation
   │     ├── /Login               Simulated sign-in
   │     └── *                    Error page
   │
   └── useProducts hook ── Axios GET {VITE_API_BASE_URL}/products
                              │
                              ▼
                        Fake Store API
```

- `App.tsx` owns the top-level cart, favorites, quantity, and demo-login state and exposes them through a typed `Context`.
- `useShop` is a guarded context hook. `useProducts` fetches the catalog and returns products, loading/error state, and a four-item slice.
- Cart and favorites pages keep the UI in sync with `localStorage`; `OrderSuccess` clears the cart on the "Continue Shopping" action.
- `useProducts` reads `VITE_API_BASE_URL` at build time and falls back to `https://fakestoreapi.com`.
- `vercel.json` rewrites all paths to `index.html` so client-side routes survive a page refresh on Vercel.

## Tech Stack

| Area | Tools |
|---|---|
| UI | React 19, React DOM 19 |
| Language | TypeScript 5.9 |
| Build | Vite 7, `@vitejs/plugin-react`, React Compiler Babel plugin |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Component library and icons | Material UI 7, Emotion, `@mui/icons-material` |
| Routing | React Router DOM 7 |
| Data fetching | Axios |
| Animation | Motion 12 (`motion/react`) |
| Local persistence | Browser `localStorage` |
| Linting | ESLint 9, TypeScript ESLint |

## Folder Structure

```text
shoply/
├── public/
├── src/
│   ├── assets/images/               # Promo image (optimized WebP)
│   ├── components/
│   │   ├── Footer/                  # Footer and support section
│   │   ├── Hero/                    # Home hero
│   │   ├── Nav/                     # Desktop navbar and mobile drawer
│   │   ├── Products Section/        # Featured product row and cards
│   │   ├── Promo Section/           # Promotional banner
│   │   └── Why Choose Us Section/   # Benefits row
│   ├── Contexts/Context.tsx         # Shop context and TypeScript contract
│   ├── hooks/
│   │   ├── useProducts.tsx          # Fake Store API request
│   │   └── useShop.tsx              # Context consumer hook
│   ├── pages/
│   │   ├── Cart Page/               # Cart items and order summary
│   │   ├── Faveroite Cart Page/     # Favorites (folder name preserved)
│   │   ├── Login Page/              # Simulated login
│   │   ├── New Arrival Page/        # Product listing
│   │   ├── Order Success Page/      # Simulated confirmation
│   │   ├── Product Details Page/
│   │   ├── ErrorPage.tsx
│   │   └── Home.tsx
│   ├── routes/AppRoutes.tsx
│   ├── types/prodects.ts            # Product type (filename spelling preserved)
│   ├── App.tsx, main.tsx
│   └── index.css, App.css
├── docs/screenshots/
├── .env.example
├── vercel.json
├── vite.config.ts
└── package.json
```

## Project Structure

- **State** is intentionally centralized in one context because the navbar badges, product cards, cart, favorites, and checkout all read or mutate the same small client-side store.
- **Pages** are grouped by route and own their page-level UI. Shared product cards and hooks live under `components/` and `hooks/`.
- **Persistence** uses three `localStorage` keys: `cart`, `favoriteItems`, and `isLoggedIn`.
- **Types** live in `src/types/prodects.ts`; the existing filename and several folder names with spelling variants are preserved to avoid churn in imports.

## Installation

### Prerequisites

- Node.js 20 or newer (tested on Node 24)
- npm
- Internet access for the public Fake Store API

### Run locally

```bash
git clone https://github.com/Tocxiseifo/shoply.git
cd shoply
npm install
cp .env.example .env
npm run dev
```

On PowerShell, create the env file with `Copy-Item .env.example .env`.

Open [http://localhost:5173](http://localhost:5173).

### Production build

```bash
npm run lint
npm run build
npm run preview
```

Deploy `dist` to Vercel or another static host. `vercel.json` configures the SPA fallback rewrite.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_API_BASE_URL` | Optional | Origin of the product API, without a trailing slash. Falls back to `https://fakestoreapi.com`. The app requests `${VITE_API_BASE_URL}/products`. |

`VITE_*` values are compiled into the client bundle. Do not put secrets in them.

### `.env.example`

```dotenv
# Fake Store API origin (no trailing slash)
VITE_API_BASE_URL=https://fakestoreapi.com
```

## API

This project has no custom backend. It consumes one public endpoint:

| Method | URL | Purpose |
|---|---|---|
| `GET` | `${VITE_API_BASE_URL}/products` | Fetch the product list used by the home, new-arrival, product-details, favorites, and cart pages. |

Expected product fields: `id`, `title`, `price`, `description`, `category`, `image`, and `rating`. Cart, favorites, checkout, order history, and login are client-side only.

## Engineering Decisions

- **Single React Context store:** the app is small enough that prop drilling or a heavier state library would add overhead without a benefit.
- **`localStorage` for demo persistence:** cart and favorites survive refreshes without requiring accounts or a backend. This is appropriate for a demo, not for sensitive data.
- **Configurable catalog origin:** `VITE_API_BASE_URL` avoids hard-coding the third-party URL in the fetch hook and allows a mock API during development.
- **Motion package imports:** animations import from `motion/react`, matching the installed `motion` dependency instead of relying on a separate `framer-motion` package.
- **Material UI + Tailwind together:** Tailwind handles layout and responsive utilities; Material UI supplies accessible drawer, badge, dialog-style controls, and icons.
- **SPA rewrite for Vercel:** product-detail and cart deep links resolve to the React Router entry point instead of returning a static-host 404.
- **React Compiler enabled:** the Vite React plugin runs the React Compiler Babel plugin for automatic memoization. `tsconfig.app.json` currently relaxes strict mode to keep this legacy codebase building.

## Known Limitations

- No backend, real authentication, payment gateway, order storage, stock management, or confirmation email exists. Checkout is a frontend simulation using sample data.
- The login form only validates the email shape and a six-character minimum password; any matching input signs the user in locally.
- "Most Popular" and "New Arrival" are fixed slices of the Fake Store API response, not calculated rankings or recent releases.
- The 20% promotional banner is marketing copy only; it does not change product prices or totals.
- Shipping is always displayed as `$0.00`.
- Product cards use an add/remove toggle instead of incrementing quantity; quantities are adjusted on the cart page.
- The product-details page renders no not-found state when a product id is invalid, and there is no global loading skeleton.
- The catalog depends on a third-party demo API that can change, rate-limit, or go offline.
- The JavaScript bundle is a single roughly 566 kB chunk (about 183 kB gzipped) and triggers the Vite chunk-size warning.
- Footer social links, newsletter text, and some informational links are static placeholders.
- No automated tests, TypeScript strict mode, or CI workflow are configured. No dependency-specific lint run is part of CI.
- No license file is included.

## Future Improvements

- Add a real backend or serverless order endpoint and secure authentication if the project is extended beyond a demo.
- Apply the promotion code/discount calculation consistently to order totals.
- Add a proper not-found state for invalid product ids and loading skeletons for catalog pages.
- Replace fixed product slices with server-driven categories, search, and sorting.
- Add Vitest + React Testing Library tests for cart math, context persistence, and checkout flow.
- Add Playwright smoke tests for add-to-cart, quantity controls, favorites, and order success.
- Code-split routes and catalog sections to reduce the initial bundle size.
- Replace placeholder footer links and remove marketing claims that are not backed by functionality.
- Enable strict TypeScript and add a GitHub Actions workflow for lint, type-check, and build.

## License

No license has been specified for this repository. All rights are reserved by the author unless a license is added.

## Contact

**Seif Ahmad** — Full-Stack Software Engineer, Alexandria, Egypt

- Email: [seifahmad200811@gmail.com](mailto:seifahmad200811@gmail.com)
- LinkedIn: [linkedin.com/in/seif-venom-19646a438](https://www.linkedin.com/in/seif-venom-19646a438)
- Portfolio: [my-new-portfolio-gamma-eight.vercel.app](https://my-new-portfolio-gamma-eight.vercel.app/)
