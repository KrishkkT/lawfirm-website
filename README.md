# Thakker & Associates — Professional Law Firm Website (Frontend Showcase)

A modern, fully responsive, and highly animated website for **Thakker & Associates**, a premier law firm based in Gujarat led by Advocate Jaymin Thakker. 

This repository contains the complete frontend codebase (built with **React**, **Vite**, and **Tailwind CSS**) for public visibility and review, excluding internal API serverless functions and private database environment variables.

---

## 🚀 Quick Start

To run the frontend showcase locally on your system, follow these steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### Installation & Run
1. Navigate to the project directory:
   ```bash
   cd lawfirm-website
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
The development server will spin up and open at `http://localhost:3000` (or the URL indicated in your terminal).

### Build & Production Preview
To generate the optimized static build of the website:
```bash
# Build the production package (saved to dist/)
npm run build

# Preview the built version locally
npm run preview
```

---

## 📋 Features

### 🎨 Premium Design System
- **Ivory & Gold Styling**: Refined light theme leveraging warm ivory backgrounds with antique gold accents to project prestige and trust.
- **Sleek Dark Mode**: Toggle instantly into an obsidian/charcoal workspace with bright gold accents. Preference is persisted in `localStorage`.
- **Typography**: Editorial header typography (`Cormorant Garamond`) combined with clean, geometric modern sans-serif body text (`Outfit`).
- **Animated Textures**: Subtle dynamic grain overlay mapping across page viewports.

### ⚡ Animation & Transitions
- Scroll-triggered fade-up and blur-clearance animations on layout elements.
- Staggered component rendering and interactive cursor trail physics.
- Smooth-scroll section transitions with auto-active navigation indicators.
- Auto-advancing testimonials slider with smooth slide animations.

### 🔍 Advanced SEO & Metadata
- Custom SEO wrappers and dynamic title/meta tag injections via `react-helmet-async`.
- Location-focused landing grids to support geographic searches in Gujarat.
- Structured data representation (JSON-LD schema) for Local Business search queries.

---

## 📁 Frontend Directory Structure

```
src/
├── components/
│   ├── Footer.jsx            # Dynamic footer with BCI disclaimer
│   ├── GoogleReviews.jsx     # Google Reviews slider UI with serverless sync fallbacks
│   ├── Navbar.jsx            # Responsive navigation & dark-mode switcher
│   ├── SEO.jsx               # SEO head managers
│   └── WhatsAppButton.jsx    # Floating support button
├── data/
│   └── case-victories.json   # Static database of represented case resolutions
├── hooks/
│   └── useScrollReveal.js    # Custom scroll-revealer custom hook
├── pages/
│   ├── HomePage.jsx          # Main landing structure
│   ├── AboutPage.jsx         # Firm legacy and values preview
│   ├── TeamPage.jsx          # Profile catalog of attorneys
│   ├── ContactPage.jsx       # Intake form validation page
│   └── practice/             # Specialised sub-pages (Civil, Criminal, Real Estate, etc.)
├── styles/
│   └── globals.css           # Global stylesheet with Tailwind integrations
├── App.jsx                   # Central page router
└── main.jsx                  # React application mount
```

---

## 🔧 Technologies Used

- **React (v18)**: Component-based UI library.
- **Vite**: Rapid-bundling development server.
- **Tailwind CSS**: Utility-first CSS compiling custom layouts.
- **Framer Motion**: Smooth scroll-reveal and transition animations.
- **React Router Dom (v7)**: Client-side routing.
- **React Icons & React Scroll**: Supporting micro-interactions.

---

## 🌐 Notes on Google Reviews & Serverless Backend
To protect API keys and quotas, the live Google Places API integration is handled via a private serverless backend function (`/api/reviews`). 

In this public frontend-only release:
- The `GoogleReviews.jsx` component will display a loading state, followed by a graceful fallback notification if run without the serverless handler.
- For full integration, set your Google Place ID and API key environment variables (`VITE_GOOGLE_PLACE_ID` & `VITE_GOOGLE_API_KEY`) and map a reverse proxy or backend endpoint to `/api/reviews` returning the Google Places JSON.
