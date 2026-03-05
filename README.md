# VIRENZA — Premium Men's Jewellery

A modern, responsive e-commerce storefront for VIRENZA, a premium men's jewellery brand specialising in tennis chains, Cuban links, and bracelets.

## Tech Stack

- **React 19** with TypeScript
- **Vite** — build tool & dev server
- **Tailwind CSS v4** — styling
- **Motion (Framer Motion)** — animations
- **Lucide React** — icons

## Getting Started

**Prerequisites:** Node.js 18+

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

3. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx        # Fixed top navigation with mobile menu
│   ├── Hero.tsx          # Full-screen hero section
│   ├── ProductCard.tsx   # Product grid card
│   ├── ProductPage.tsx   # Individual product detail view
│   ├── ShopPage.tsx      # Shop all / filtered collections view
│   ├── Reviews.tsx       # Customer testimonials section
│   ├── Newsletter.tsx    # Email subscribe section
│   └── Footer.tsx        # Site footer
├── data.ts               # Product and review data
├── types.ts              # TypeScript interfaces
├── App.tsx               # Root component & routing state
├── main.tsx              # App entry point
└── index.css             # Global styles & Tailwind theme
```

## Features

- Single-page app with animated view transitions
- Category filtering on the shop page
- Product detail page with image gallery, size/length selectors, and quantity picker
- Cart count in navbar
- Collapsible shipping / warranty / returns info panels
- Fully responsive — mobile menu included
- Custom chrome gradient design system
