# Specification

## Summary
**Goal:** Build a playful toy store website with a browsable catalog, product details, cart, and a simple checkout flow backed by a basic Motoko catalog API.

**Planned changes:**
- Create a public homepage with shop intro, tagline, and navigation to browse by category and search by toy name.
- Implement a responsive product catalog grid (name, price, image) and a product details view (name, price, description, Add to Cart).
- Add cart functionality (cart page/drawer, item count, quantity adjust, remove item, subtotal) and a checkout form (name, email, shipping address) leading to an order confirmation screen (no payments).
- Add a single-actor Motoko backend query API that returns a list of toys (id, name, category, price, image filename, description) and load it in the frontend.
- Apply a cohesive, playful visual theme across the UI (not blue/purple-dominant) using Tailwind and existing UI components (no edits to immutable component sources).
- Add and use generated static image assets (logo, hero, category icons, product placeholder) under `frontend/public/assets/generated`.

**User-visible outcome:** Users can visit the toy store homepage, browse/search toys by category and name, view toy details, add items to a cart, adjust quantities, and submit a checkout form to see an order confirmation—using a playful themed UI with custom generated imagery.
