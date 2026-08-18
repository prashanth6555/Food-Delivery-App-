# 🍽️ TastyGo — Food Delivery App UI Kit

A modern, responsive food delivery application UI kit built with **React**, **Vite**, and **Tailwind CSS**. This project implements the full ordering flow — browsing restaurants, viewing menus, managing a cart, checking out, and order confirmation — using reusable components and client-side state management.

## 🚀 Live Demo & Repo

- **Live Demo:** _add your Netlify/Vercel URL here after deploying_
- **GitHub Repo:** _add your repository URL here_

## 🛠️ Tech Stack

- React 19 + Vite
- Tailwind CSS v4
- React Router DOM (routing)
- React Icons (Feather icon set)
- Context API for cart state management

## ✨ Features

### Screens
- **Home** — hero + search, category chips, promo banner, popular restaurants, recommended dishes
- **Restaurant Listing** — search, category filter chips, sort options, responsive grid, empty state
- **Restaurant Details** — banner, info bar (rating/delivery time/fee/distance), menu tabs (All/Veg/Non-Veg)
- **Food Cards** — image, description, price, rating, veg/non-veg indicator, quantity stepper
- **Cart** — quantity controls, remove item, live subtotal/delivery fee/tax/total, empty-cart state
- **Checkout** — delivery address form, payment method selection, promo code (`WELCOME50`), price breakdown
- **Order Confirmation** — success screen with order ID, ETA, item summary, and navigation actions

### Bonus features implemented
- ✅ Toast notifications (add/remove from cart)
- ✅ Skeleton loading screens (restaurant & food cards)
- ✅ Empty cart state
- ✅ Responsive sidebar filters (restaurant listing)
- ✅ Smooth hover/active transitions throughout

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Navbar.jsx
│   ├── SearchBar.jsx
│   ├── CategoryCard.jsx
│   ├── RestaurantCard.jsx
│   ├── FoodCard.jsx
│   ├── CartItem.jsx
│   ├── OrderSummary.jsx
│   ├── Footer.jsx
│   ├── Toast.jsx
│   └── Skeletons.jsx
├── pages/            # Route-level pages
│   ├── Home.jsx
│   ├── RestaurantListing.jsx
│   ├── RestaurantDetails.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   └── OrderConfirmation.jsx
├── context/
│   └── CartContext.jsx   # Global cart state (add/remove/qty/totals)
├── data/
│   └── mockData.js       # Mock restaurants, categories, menu items
├── App.jsx           # Route definitions
├── main.jsx          # App entry point
└── index.css          # Tailwind + design tokens
```

## 🧑‍💻 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
git clone <your-repo-url>
cd food-delivery-app
npm install
```

### Run locally

```bash
npm run dev
```

Visit `http://localhost:5173`

### Build for production

```bash
npm run build
npm run preview
```

## 🌍 Deployment

### Vercel
1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.

### Netlify
1. Push this repo to GitHub.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Deploy.

> A `netlify.toml` is included so client-side routing (React Router) works correctly on refresh/deep links.

## 📱 Responsive Breakpoints

| Device  | Width   |
|---------|---------|
| Mobile  | 320px+  |
| Tablet  | 768px+  |
| Laptop  | 1024px+ |
| Desktop | 1440px+ |

## 🗺️ App Routes

| Route                  | Page                  |
|-------------------------|-----------------------|
| `/`                     | Home                  |
| `/restaurants`          | Restaurant Listing    |
| `/restaurant/:id`       | Restaurant Details    |
| `/cart`                 | Shopping Cart         |
| `/checkout`             | Checkout              |
| `/order-confirmation`   | Order Confirmation    |

## 📝 Notes

- All restaurant/menu data is mocked in `src/data/mockData.js` — swap this for a real API when integrating a backend.
- Promo code `WELCOME50` applies a 50% discount on the subtotal at checkout, for demo purposes.
- Cart state lives in React Context (`CartContext`) and resets on page reload by design — easy to extend with `localStorage`.

## 📄 License

This project was built for educational/training purposes.
