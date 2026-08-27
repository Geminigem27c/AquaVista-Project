# 🌊 AQUAVISTA — Intelligent E-Commerce Product Discovery

> **Discover. Compare. Choose Better.**

A premium, ocean-themed e-commerce product discovery web application built with React + Vite. Features intelligent multi-filter product search, retailer trust scoring, natural-language search, and a stunning calm-ocean UI aesthetic.

![AQUAVISTA Preview](public/ocean-bg.jpg)

---

## ✨ Features

### 🔍 Smart Search & Filtering
- **Natural Language Search** — type `"electronics under 50000 with 4 star rating"` and filters auto-apply
- **Category Filter** — multi-select across Electronics, Apparel, Footwear, Home & Kitchen, Beauty
- **Dual Price-Range Slider** — drag both handles independently
- **Minimum Star Rating** — filters by `rating >= X` (not exact match)
- **Discount Filter** — Any / 10%+ / 20%+ / 30%+ / 50%+
- **Availability Filter** — All / In Stock / Limited Stock (≤5) / Out of Stock
- **Retailer Trust Filter** — Any / Trusted (75+) / Highly Trusted (90+)
- **Instant updates** — no submit button; every interaction updates the grid immediately

### 🛡️ Retailer Trust System
- Weighted 7-factor trust score algorithm:
  - Customer Rating (40%) + Review Volume (15%) + Verified Purchases (15%)
  - Delivery Success (15%) + Return Rate (5%) + Account Age (5%) + Verified Badge (5%)
- Trust tiers: **Highly Trusted (90+)** · **Trusted (75+)** · **Moderate (60+)** · **Low (<60)**
- Click any trust badge → retailer details + **multi-seller comparison** popup

### 🏆 Deal Score
- Composite 0–100 best-match score per product (price + rating + discount + trust + stock)
- `🏆 X%` badge appears on products scoring ≥ 70

### 📊 Live Analytics Panel
- Dynamically updates with filtered set: Avg Price · Avg Rating · Top Discount · Avg Trust

### 💠 Ocean / Bubble Aesthetic
- AI-generated photorealistic night ocean background
- 12 CSS-animated floating bubble elements
- Product cards: glowing cyan bubble outer frame + pure white interior
- Glassmorphism filter sidebar and header

### 📱 Responsive
- Desktop: 4-column grid + sticky filter sidebar
- Tablet: 2-column grid
- Mobile: 1-column grid + slide-in filter drawer

---

## 🚀 Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/aquavista.git
cd aquavista

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🏗️ Build for Production

```bash
npm run build
```

Output goes to `dist/` — deploy that folder to any static host (Vercel, Netlify, GitHub Pages).

---

## 🗂️ Project Structure

```
aquavista/
├── public/
│   └── ocean-bg.jpg          # AI-generated ocean background
├── src/
│   ├── data/
│   │   ├── products.js       # 28 products across 5 categories
│   │   └── retailers.js      # 8 retailers with full metrics
│   ├── utils/
│   │   ├── trustScore.js     # Weighted retailer trust algorithm
│   │   ├── dealScore.js      # Best-match score calculator
│   │   └── filterProducts.js # Pure filter + sort pipeline
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── FilterSidebar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── ActiveFilterChips.jsx
│   │   ├── SortDropdown.jsx
│   │   ├── AnalyticsPanel.jsx
│   │   ├── RetailerModal.jsx
│   │   ├── NoResults.jsx
│   │   └── BenefitsBar.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

---

## 🧠 Tech Stack

| | |
|---|---|
| Framework | React 18 |
| Build Tool | Vite |
| Icons | Lucide React |
| Styling | Vanilla CSS (custom design system) |
| State | useState + useMemo hooks |
| Fonts | Google Fonts — Outfit, Inter |

---

## 📦 28 Sample Products across 5 Categories

Electronics · Apparel · Footwear · Home & Kitchen · Beauty

---

## 📄 License

MIT — free to use, modify, and distribute.

---

*Built with ❤️ and 🌊*
