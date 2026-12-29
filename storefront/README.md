# AI Bodega storefront

A standalone page, separate from the older app in the repository root.

- `npm install`, then `npm run dev` or `npm run build` (output in `dist/`).
- `src/products.js` is the whole catalogue. Add a product only if its link loads, and say in
  `status` what works today. A new product also needs a model in `src/counter-scene.js`.
- `public/poster.webp` is shown without WebGL. No user counts, ratings or logos unless they are real.
