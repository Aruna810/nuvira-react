# Nuvira — React + Material UI cosmetics storefront

A full storefront + admin panel built with React, MUI, and React Router.

By default it works with **no backend** — data lives in the browser's
localStorage. Optionally, run the included `nuvira-server` (Express +
MongoDB Atlas) alongside it and the app automatically switches to using
that as its real database — no code changes needed. See
`../nuvira-server/README.md` for the 5-minute Atlas setup.

## Running it

```bash
npm install
npm run dev
```

Then open the printed localhost URL. To open in VS Code: unzip this
folder, open it as a folder in VS Code, open a terminal inside VS Code,
and run the two commands above.

### Optional: connect the real backend

```bash
cd ../nuvira-server
npm install
cp .env.example .env   # fill in your MongoDB Atlas connection string
npm run seed            # populate Atlas with the starter catalog
npm start
```

With the server running on port 5000, just refresh the frontend — it
detects the API automatically and starts reading/writing real data instead
of localStorage. If the server isn't running, everything still works
locally, exactly as before.

## What's inside

**Storefront:** Home (hero, admin-managed offer banners, shop-by-brand,
"why choose us", bestsellers), Products (search bar + category + brand
filters, synced to the URL), Product detail (shades, quantity, reviews),
Cart, Wishlist, Login, Signup, Forgot password, About, Contact (with an
embedded Google Map pinned to T Nagar, Chennai).

**Admin panel** at `/admin/login` (also linked in the navbar and footer
as "Admin portal"):
- Demo credentials: `admin@nuvira.com` / `admin123` (change these in
  `src/context/AuthContext.jsx` before using this anywhere real)
- **Dashboard** — order/revenue stats plus a day-by-day sales line chart
  (last 14 days, via Recharts)
- **Orders** — every order placed on the storefront, with a status
  dropdown (Placed → Packed → Shipped → Delivered → Cancelled)
- **Products** — view, edit, or delete any product
- **Add product** — name, brand, category, price, description, shades,
  an optional promotional badge/discount, and a real image upload (drag
  a file in — no URL needed)
- **Offers** — add/edit/delete the promotional banners shown on the home
  page, each with its own upload-able background image
- **Reviews** — every review from every product in one place

Note: the customer Login page now detects if you type the admin email
and points you to the admin portal instead of quietly logging you in as
a customer — that mix-up was the "admin shows the same panel" issue from
before.

## Adding your own images

Both the "Add product" form and the "Offers" admin page have a real
**Upload image** button — pick a file (JPG/PNG, under 2MB) and it's
converted to a data URL and stored directly with that product/banner.
No hosting, no URLs to paste. Existing seed products still use
`image: null` in `src/data/products.js` if you'd rather set a hosted
URL by hand instead.

## Known limitations (no backend)

- Orders, products, offers, cart, and accounts are stored in
  `localStorage`. They won't sync across devices/browsers and can be
  cleared by clearing site data.
- Uploaded images are stored as base64 text inside that same
  localStorage (browsers typically allow 5–10MB total per site) — fine
  for a handful of product photos, but if you add many large images
  you may hit the quota. Keep uploads under ~2MB each (enforced by the
  upload field) and compress photos where you can.
- Login/signup do not send real emails or verify passwords against a
  database — anyone can "sign up" with any email.
- "Forgot password" only simulates sending a reset email.

If you want real accounts, persistent orders visible from any device,
and secure admin access, the next step is a small backend (e.g. Node +
Express + a database, or a service like Supabase/Firebase) — happy to
help scaffold that when you're ready.

## Project structure

```
src/
  context/        AuthContext, CartContext, ProductContext (all state)
  components/     Navbar, Footer, ProductCard, ProductImage, OfferBanner, AdminRoute
  pages/          Home, Products, ProductDetail, Cart, Wishlist,
                  Login, Signup, ForgotPassword, About, Contact
  pages/admin/    AdminLogin, AdminLayout, AdminDashboard, AdminOrders,
                  AdminProducts, AdminAddProduct
  data/products.js  Seed catalog
  theme/theme.js    MUI theme + brand colors
```
