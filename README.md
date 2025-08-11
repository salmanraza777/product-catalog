## Product Catalog (React + Vite)

A simple product catalog built with React and Vite. It loads products from `src/products.json`, displays them in a responsive Tailwind grid, supports real‑time search, and shows category‑based recommendations.

### How to Run

1. Install dependencies:
   - `npm install`
2. Start the dev server:
   - `npm run dev`
   - Then open the URL printed in the terminal (usually `http://localhost:5173`).
3. Build for production (optional):
   - `npm run build`
4. Preview the production build (optional):
   - `npm run preview`

### Implemented AI Feature

- Real‑time, in‑browser product recommendations based on the clicked product’s category:
  - Clicking a product card selects its category and shows the top 3 highest‑rated products from the same category in a “Recommended for You” section.
  - Search input filters products by name or category (case‑insensitive) as you type.

### Tools / Libraries Used

- React 19, React DOM
- Vite 7 (dev server/build)
- Tailwind CSS 4 (utility‑first styling)
- ESLint (basic lint rules)

### Assumptions

- The dataset is static and bundled at `src/products.json`.
- Product objects contain `name`, `price`, `category`, `description`, and `rating` fields.
- Recommendation logic is local and rule‑based (top‑rated within the same category), no backend service required.
- Clicking a card implies user interest in that category; we exclude the clicked product from recommendations.
