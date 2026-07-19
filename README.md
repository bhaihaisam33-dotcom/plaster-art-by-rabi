# Plaster Art by Rabi — Full-Stack eCommerce Website

A premium full-stack eCommerce store for a handcrafted plaster art business.

- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (JSON Web Tokens)

**Business:** Plaster Art by Rabi
**Email:** tanveerrabi1122@gmail.com
**Phone:** 0326 7498636

---

## 1. Folder structure

```
plaster-art-by-rabi/
├── server/                      # Express + MongoDB API
│   ├── config/
│   │   └── db.js                # Mongoose connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   ├── wishlistController.js
│   │   ├── contactController.js
│   │   ├── userController.js
│   │   ├── adminController.js   # stats, order management, notifications
│   │   ├── uploadController.js  # real image file uploads
│   │   ├── analyticsController.js # visit tracking + ratings overview
│   │   └── categoryController.js  # homepage category tile CRUD
│   ├── data/
│   │   ├── products.js          # 10 sample products
│   │   └── seed.js              # `npm run seed`
│   ├── middleware/
│   │   ├── authMiddleware.js    # protect / admin (JWT)
│   │   ├── errorMiddleware.js   # notFound / errorHandler
│   │   └── uploadMiddleware.js  # multer config for image uploads
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   ├── Contact.js
│   │   ├── Notification.js      # admin alerts (new order / new signup)
│   │   ├── Visit.js             # site visit tracking
│   │   └── Category.js          # admin-managed homepage category tiles
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── wishlistRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── userRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── uploadRoutes.js
│   │   ├── analyticsRoutes.js
│   │   └── categoryRoutes.js
│   ├── uploads/                 # uploaded product photos land here (git-ignored)
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── sendEmail.js         # nodemailer helper (fails safely if unconfigured)
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── client/                       # React + Vite + Tailwind frontend
    ├── public/
    │   └── favicon.svg
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── ProductCard.jsx      # now has Add to cart + Buy now
    │   │   ├── PriceTag.jsx
    │   │   ├── Rating.jsx
    │   │   ├── Loader.jsx
    │   │   ├── ThemeToggle.jsx
    │   │   ├── WhatsAppButton.jsx   # floating sitewide WhatsApp button
    │   │   ├── MobileTabBar.jsx     # bottom nav bar on mobile
    │   │   ├── PrivateRoute.jsx     # guards customer-only pages
    │   │   ├── AdminRoute.jsx       # guards /admin/* pages (role === "admin")
    │   │   └── ScrollToTop.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   ├── CartContext.jsx
    │   │   ├── WishlistContext.jsx
    │   │   └── ThemeContext.jsx     # dark/light mode
    │   ├── hooks/
    │   │   ├── useProducts.js
    │   │   └── useTrackVisit.js     # once-per-session visit ping
    │   ├── utils/
    │   │   └── whatsapp.js          # builds wa.me deep links
    │   ├── layouts/
    │   │   ├── PublicLayout.jsx     # Navbar + Footer wrapper for the storefront
    │   │   └── AdminLayout.jsx      # sidebar + topbar wrapper for /admin/*
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── About.jsx
    │   │   ├── Shop.jsx
    │   │   ├── ProductDetails.jsx   # now has Add to cart + Buy now
    │   │   ├── Search.jsx
    │   │   ├── Contact.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Cart.jsx
    │   │   ├── Checkout.jsx
    │   │   ├── OrderHistory.jsx
    │   │   ├── OrderDetails.jsx
    │   │   ├── Wishlist.jsx
    │   │   ├── NotFound.jsx
    │   │   └── admin/
    │   │       ├── AdminLogin.jsx
    │   │       ├── AdminDashboard.jsx
    │   │       ├── AdminProducts.jsx
    │   │       ├── AdminProductForm.jsx   # add + edit
    │   │       ├── AdminCategories.jsx    # homepage tile photos (gallery upload)
    │   │       ├── AdminOrders.jsx
    │   │       ├── AdminOrderDetails.jsx
    │   │       └── AdminUsers.jsx         # read-only
    │   ├── services/
    │   │   └── api.js            # axios instance + JWT interceptor
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css             # design system + dark/light theme variables
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    └── vite.config.js
```

---

## 2. Design system

**Redesigned (latest version):** the site moved from an earthy, artisan-craft look (warm cream, bronze, serif type) to a clean, modern e-commerce look that's instantly familiar to online shoppers.

| Token | Value | Use |
|---|---|---|
| `plaster` | `#FAFAFC` (light) / `#0C0C12` (dark) | Page background |
| `plaster-deep` | `#EDEDF3` (light) / `#171720` (dark) | Secondary surfaces |
| `mold` | `#111118` (light) / `#F5F5F8` (dark) | Headings, primary text |
| `bronze` | `#5B4FE8` | Primary accent — buttons, links, active states (vivid indigo) |
| `sage` | `#10B981` | Secondary accent — success/processing states (emerald) |
| `clay-text` | theme-aware | Body copy |

(Token *names* like `bronze`/`plaster`/`mold` were intentionally kept even though the brand colors changed — every page already references these class names, so the whole site reskins from one place: `client/tailwind.config.js` + `client/src/index.css`. To restyle further, edit the values there rather than hunting through every page.)

- **Display font:** Outfit (bold, geometric, modern)
- **Body font:** Plus Jakarta Sans
- **Mono/utility font:** JetBrains Mono (eyebrow labels, prices, SKUs)
- **Shape language:** clean, uniform rounded corners (was an asymmetric "hand-poured" blob shape) on every card/button/image.
- **Shadows:** soft, neutral, modern elevation (was a warm-tinted "relief" emboss).
- Glassmorphism on the navbar, dropdowns, and floating chips (`backdrop-blur` + translucent surfaces) — kept, still reads as premium in the new palette.
- Motion: fade-up on scroll/mount, floating hero image, shimmer skeletons — all respect `prefers-reduced-motion`.

---

## 3. Installation & running locally

### Prerequisites
- Node.js 18+ and npm
- MongoDB running locally, or a free MongoDB Atlas cluster

### A) Backend setup

```bash
cd server
npm install
cp .env.example .env
# open .env and set MONGO_URI and JWT_SECRET
npm run seed       # loads 10 sample products + an admin user
npm run dev         # starts API on http://localhost:5000
```

Backend dependencies installed by `npm install`:
`express mongoose bcryptjs jsonwebtoken cors dotenv morgan slugify multer nodemailer` (+ `nodemon` as dev dependency)

### B) Frontend setup

Open a second terminal:

```bash
cd client
npm install
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api (already set by default)
npm run dev          # starts the site on http://localhost:5173
```

Frontend dependencies installed by `npm install`:
`react react-dom react-router-dom axios react-icons` (+ `vite tailwindcss postcss autoprefixer @vitejs/plugin-react` as dev dependencies)

### C) Build for production

```bash
cd client
npm run build        # outputs static files to client/dist
npm run preview      # preview the production build locally
```

```bash
cd server
npm start            # runs the API with plain node (no nodemon)
```

---

## 4. Environment variables

**server/.env**
```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/plaster-art-by-rabi
JWT_SECRET=change_this_to_a_long_random_secret
JWT_EXPIRES_IN=30d
CLIENT_URL=http://localhost:5173
BUSINESS_EMAIL=tanveerrabi1122@gmail.com
BUSINESS_PHONE=03267498636
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tanveerrabi1122@gmail.com
SMTP_PASS=your_16_character_app_password
WHATSAPP_NUMBER=923267498636
```

**client/.env**
```
VITE_API_URL=http://localhost:5000/api
VITE_WHATSAPP_NUMBER=923267498636
```

---

## 5. API reference

| Method | Endpoint | Protected | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Create account, returns JWT |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/profile` | Yes | Get current user |
| PUT | `/api/auth/profile` | Yes | Update profile / address / password |
| GET | `/api/products` | No | List + filter/sort/paginate/search products |
| GET | `/api/products/categories` | No | Distinct categories |
| GET | `/api/products/:idOrSlug` | No | Single product by id or slug |
| POST | `/api/products/:id/reviews` | Yes | Add a review |
| POST / PUT / DELETE | `/api/products` `/api/products/:id` | Admin | Manage catalog |
| POST | `/api/orders` | Yes | Place an order (validates stock + price server-side) |
| GET | `/api/orders/my` | Yes | Logged-in user's order history |
| GET | `/api/orders/:id` | Yes | Single order |
| PUT | `/api/orders/:id/cancel` | Yes | Cancel a pending/processing order |
| GET / POST / DELETE | `/api/wishlist` | Yes | View / add / remove wishlist items |
| GET | `/api/categories` | No | Active homepage category tiles |
| POST | `/api/contact` | No | Submit the contact form |
| GET | `/api/admin/stats` | Admin | Dashboard totals + recent orders/signups |
| GET | `/api/admin/orders` | Admin | All orders (filter by `?status=`) |
| GET | `/api/admin/orders/:id` | Admin | Single order with customer info |
| PUT | `/api/admin/orders/:id/status` | Admin | Update order status / mark paid |
| GET | `/api/admin/users` | Admin | All registered users (read-only) |
| GET / POST / PUT / DELETE | `/api/admin/categories` `/api/admin/categories/:id` | Admin | Manage homepage category tiles |
| GET | `/api/admin/notifications` | Admin | Recent new-order / new-signup alerts |
| PUT | `/api/admin/notifications/read-all` | Admin | Mark all notifications as read |
| GET | `/api/admin/analytics` | Admin | Site visits + ratings/reviews overview |
| POST | `/api/upload` | Admin | Upload real image files (multipart/form-data, field `images`), returns URLs |
| POST | `/api/analytics/track` | No | Pings once per visitor session for the visit counter |

**Seeded admin login** (after `npm run seed`):
`admin@plasterartbyrabi.com` / `admin12345`

---

## 6. Admin panel

The admin panel lives at **`/admin/login`** — it is intentionally **not linked anywhere** in the public navbar or footer, so regular shoppers never see it.

- **Login:** `http://localhost:5173/admin/login`
- **Seeded credentials** (created by `npm run seed`): `admin@plasterartbyrabi.com` / `admin12345`
- **⚠️ Change this password immediately** after your first login — it's written in this README and in the seed script. You can change it from the storefront `/dashboard` page (it uses the same `PUT /api/auth/profile` endpoint, which accepts a new password) while logged in as the admin account.

**Only one admin account can ever exist through this app's UI:**
- `/register` never accepts or sets a `role` field — every signup is hard-coded to `role: "user"` on the backend, regardless of what a client sends.
- There is no "promote to admin" button anywhere (the Customers page in the admin panel is read-only by design).
- The seed script only creates the admin account if one doesn't already exist.
- The only way to create a second admin is to edit the database directly — never exposed through the API or UI.

**What's inside the admin panel:**
- **Dashboard** — revenue, order count, product count, customer count, low-stock and pending-order alerts, site visits, ratings overview, recent orders, recent signups.
- **Products** — table of every product with search, edit, and delete; **Add/Edit form** covers name, description, price, discount price, category, material, dimensions, weight, stock, photos (uploaded from the device — see §9), tags, featured/new-arrival flags.
- **Categories** — manage the photo tiles shown on the homepage "Browse by form" section. Upload a photo straight from the device's gallery/file explorer for each tile, set its title/subtitle, reorder, or hide it — **no code changes ever needed** to update what's shown on the homepage.
- **Orders** — filter by status, view full order details, update status (pending → processing → shipped → delivered/cancelled), and toggle "paid".
- **Customers** — read-only list of every registered user (name, email, phone, role, join date).
- **Notifications bell** — a new entry appears automatically whenever a customer **places an order** or **creates an account**, so the admin always knows. Real emails are also sent for both — see §11.
- **Dark/Light mode toggle** is available in the admin topbar too.

## 7. Dark / Light mode

A toggle (sun/moon switch) sits in the navbar (and admin topbar). It's powered by `ThemeContext.jsx`, persists to `localStorage`, and respects the visitor's OS preference on first visit. The entire site re-colors instantly because every page is built from a small set of CSS-variable-driven tokens (`plaster`, `plaster-deep`, `mold`, `clay-text`, `clay-muted`) defined in `index.css` — no per-page dark classes needed. A few permanently-dark brand elements (footer, the homepage CTA band, the logo badge, sale/new badges) intentionally use **static** `ebony` / `bone` tokens instead, so they don't flip and stay visually consistent in both themes.

## 8. "Buy now"

On the Product Details page, the product cards (Shop/Home grids), and Checkout there are now WhatsApp + Buy Now options alongside Add to Cart:
- **Add to cart** — adds the item and stays on the page.
- **Buy now** — adds the item to the cart and jumps straight to checkout (or to login first, if not signed in, then continues to checkout).

## 9. Real image upload (no more pasting URLs)

The admin "Add/Edit product" form now has a real photo picker — tapping **"Add photo"** opens the device's file explorer or gallery, exactly like uploading a photo anywhere else. Up to 6 photos per product, 200MB each. The backend (`multer`) saves the actual files to `server/uploads/` and serves them at `http://localhost:5000/uploads/<filename>`; the first photo picked is used as the main image automatically.

⚠️ **For production hosting:** most hosts (Render, Railway, etc.) wipe local disk storage on every redeploy, so `server/uploads/` isn't durable long-term. For a permanent live store, swap the disk storage in `server/middleware/uploadMiddleware.js` for a cloud storage provider (e.g. Cloudinary's free tier is a common, simple choice) — happy to wire that in if/when you're ready to deploy.

## 10. Order via WhatsApp

A green WhatsApp button now appears:
- **Floating on every page** (bottom-right) — opens a chat to ask a general question.
- **On the Product Details page** — "Order via WhatsApp instead", pre-fills the product name, quantity, price, and a link to the piece.
- **On Checkout** — "Or order via WhatsApp instead", pre-fills the full cart summary + the shipping details already typed in.
- **In the footer** — a plain "Chat on WhatsApp" link.

These all open **https://wa.me/923267498636** with the message ready to send — it's a genuine WhatsApp message sent from the customer's own WhatsApp account; they just tap Send. (A fully automated, no-tap "auto-send" flow isn't possible without Meta's paid, business-verified WhatsApp Business API — this `wa.me` approach is the standard, free way every small business does WhatsApp ordering from a website.) The number is configurable via `VITE_WHATSAPP_NUMBER` in `client/.env`.

## 11. Real email notifications

Contact form submissions, new orders, and new signups now send **real emails** — not just the in-app notification bell — once you add SMTP credentials:

1. On the Gmail account `tanveerrabi1122@gmail.com`: turn on **2-Step Verification** (Google Account → Security).
2. Go to **https://myaccount.google.com/apppasswords** and generate an App Password (pick "Mail" as the app).
3. Paste that 16-character password into `server/.env` as `SMTP_PASS` (keep `SMTP_USER=tanveerrabi1122@gmail.com`).
4. Restart the backend (`npm run dev`).

Until you do this, the site still works completely normally — emails are just skipped with a console warning (`[email] SMTP not configured...`), so nothing breaks. Once configured:
- **Contact form →** emails the business inbox, with the customer's email set as "reply-to".
- **New order →** emails the business inbox with the order details, *and* emails an order confirmation to the customer.
- **New signup →** emails the business inbox.

## 12. Simpler, more familiar shopping experience

A few changes specifically to make the site feel less unfamiliar to a typical mobile shopper:
- A **bottom tab bar on mobile** (Home / Shop / Cart / Saved / Account) — the same pattern as Daraz and most shopping apps, so navigation doesn't require finding things in a top menu.
- The floating **WhatsApp button** gives anyone an instant, no-account way to just ask a question or order by chat instead of using the full website flow.
- **Buy now** next to **Add to cart** everywhere, so a customer who already knows what they want isn't forced through extra steps.

If specific pages or wording are still unclear, let me know exactly which screen/step is confusing and I'll simplify that particular flow further — "make it less confusing" is hard to act on without knowing which part trips people up.

## 13. Admin: site visits & ratings

The admin Dashboard now also shows:
- **Total site visits** and **visits today** (tracked once per visitor session, not per page click, via `POST /api/analytics/track`).
- A **7-day visits bar chart**.
- **Average rating** and **total review count** across the whole catalog.
- **Most recent customer reviews**, with the product name and star rating.

## 14. Known issue that was fixed — please re-seed

An earlier version of the seed script used `Product.insertMany()`, which **skips Mongoose's `pre("save")` hooks** — so seeded products never got a `slug`, and clicking into any product showed **"Product not found."** This is now fixed two ways: the slug is generated in a `pre("validate")` hook (which *does* run for `insertMany`), and `seed.js` now uses `Product.create()` instead. If you pulled this update on top of a database you'd already seeded, wipe and reseed once:

```bash
cd server
npm run seed:destroy
npm run seed
```

## 15. Notes

- The cart is stored client-side (localStorage) so it persists without login; checkout requires an account.
- Order totals and stock are re-validated against the database when an order is placed — the client-side cart price is never trusted directly.
- Free shipping automatically applies above Rs. 5,000; otherwise a flat Rs. 250 shipping fee is added.
- Product images in the seed data are placeholder Unsplash photos — swap `server/data/products.js` image URLs for real studio photography before going live.
- For production, set a strong, random `JWT_SECRET`, switch `MONGO_URI` to your Atlas connection string, and update `CLIENT_URL` / `VITE_API_URL` to your deployed domains.
