# Kicks Lab

Concept demo: a minimal sneaker store with cart, checkout and server-side stock and totals. Built by Devix as a **concept demo**. It is not a real business and not client work.

**Stack:** Next.js, Tailwind CSS + DaisyUI (custom theme), Axios + React Query, Zustand.

## API

GET /api/products, GET /api/products/[id], GET and POST /api/orders (server recomputes totals, 409 if stock is short). Set DATABASE_URL to a Neon Postgres connection string for persistence; without it the app falls back to in-memory data. Product photos: Pexels (free licence).

## Run

```bash
npm install
npm run dev
```

## Structure

One component per file. Shared pieces live in `components/common`.

```
.gitignore
README.md
app/about/page.jsx
app/api-docs/page.jsx
app/api/orders/route.js
app/api/products/[id]/route.js
app/api/products/route.js
app/checkout/page.jsx
app/globals.css
app/help/page.jsx
app/layout.jsx
app/page.jsx
app/product/[id]/page.jsx
app/shop/page.jsx
components/cart/CartDrawer.jsx
components/cart/CartLine.jsx
components/checkout/CheckoutForm.jsx
components/checkout/OrderConfirmation.jsx
components/checkout/OrderSummary.jsx
components/common/ApiTester.jsx
components/common/Button.jsx
components/common/Container.jsx
components/common/ErrorAlert.jsx
components/common/Eyebrow.jsx
components/common/Field.jsx
components/common/Heading.jsx
components/common/ProductImage.jsx
components/common/TextHeading.jsx
components/common/TextInput.jsx
components/common/TextPage.jsx
components/home/Hero.jsx
components/home/PromiseStat.jsx
components/home/Promises.jsx
components/home/StoryBand.jsx
components/home/ThisWeek.jsx
components/layout/AnnouncementBar.jsx
components/layout/CartButton.jsx
components/layout/Footer.jsx
components/layout/FooterColumn.jsx
components/layout/Header.jsx
components/layout/NavLinks.jsx
components/product/ProductDetail.jsx
components/product/SizePicker.jsx
components/product/SpecList.jsx
components/providers/QueryProvider.jsx
components/shop/CategoryFilter.jsx
components/shop/ProductCard.jsx
components/shop/ProductGrid.jsx
components/shop/ShopView.jsx
components/shop/StockBadge.jsx
hooks/usePlaceOrder.js
hooks/useProduct.js
hooks/useProducts.js
jsconfig.json
lib/format.js
lib/images.js
lib/repo.js
lib/seed.js
next.config.mjs
package.json
postcss.config.mjs
services/http.js
services/storeService.js
stores/useCartStore.js
stores/useShopStore.js
```
