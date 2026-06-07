# Plumber Landing Page — React + Vite Implementation Plan

## Overview

Build a **modern, premium plumber landing page** using **React + Vite** as the JS framework. The site will be fully animated, mobile-responsive, and visually stunning — replacing the existing plain HTML file. We'll use **Vanilla CSS** (no Tailwind) for styling, with smooth scroll animations, a testimonials slider, a working contact form, and counter animations.

---

## Open Questions

> [!IMPORTANT]
> **Which JS Framework?**
> I recommend **React + Vite** — it's fast to set up, easy to maintain, and great for component-based landing pages.
> Other options: **Vue + Vite**, or **Next.js** (if SEO/SSR matters).
> Please confirm which you prefer, or just say "React" to proceed.

> [!NOTE]
> **Existing `index.html`**: You already have a plain HTML version started. The new React app will **replace it** in the same folder. The old file will be backed up as `index.html.bak`.

---

## Proposed Tech Stack

| Layer | Tool |
|---|---|
| Framework | **React 18 + Vite 5** |
| Styling | **Vanilla CSS** (CSS Modules per component) |
| Animations | CSS keyframes + `IntersectionObserver` (JS) |
| Icons | Inline SVG |
| Fonts | Google Fonts — Inter |
| Form | Controlled React form with validation |
| Build | `npm run dev` for local, `npm run build` for prod |

---

## Proposed Page Sections

| # | Section | Key Features |
|---|---|---|
| 1 | **Navbar** | Sticky, scroll-aware blur, mobile hamburger menu |
| 2 | **Hero** | Animated headline, CTA buttons, animated water drop, stats counter |
| 3 | **Services** | 6 service cards with hover effects & icons |
| 4 | **About** | Two-column layout, checklist features, experience badge |
| 5 | **Testimonials** | Auto-play slider with dots & arrow controls |
| 6 | **CTA Banner** | Bold call-to-action with phone link |
| 7 | **Contact Form** | Controlled form, validation, success/error state |
| 8 | **Footer** | 4-column grid, links, branding |
| 9 | **Back to Top** | Floating scroll-to-top button |

---

## Proposed File Structure

```
New folder/
├── index.html              ← Vite entry (auto-generated)
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx            ← React root
│   ├── App.jsx             ← App shell
│   ├── App.css             ← Global design system / tokens
│   └── components/
│       ├── Navbar.jsx + Navbar.css
│       ├── Hero.jsx + Hero.css
│       ├── Services.jsx + Services.css
│       ├── About.jsx + About.css
│       ├── Testimonials.jsx + Testimonials.css
│       ├── CTABanner.jsx + CTABanner.css
│       ├── Contact.jsx + Contact.css
│       └── Footer.jsx + Footer.css
```

---

## Proposed Changes

### 1. Setup — Initialize React + Vite
- Run `npx create-vite@latest ./ --template react` in the workspace folder
- Install dependencies with `npm install`

### 2. Global Design System (`App.css`)
- CSS variables: colors, gradients, spacing, typography
- Dark blue + cyan color palette (professional plumbing theme)
- Smooth scroll, base resets, utility classes

### 3. Components (built in order)
1. **Navbar** — sticky, hamburger toggle (React `useState`)
2. **Hero** — animated badge, counter stats (`useEffect` + JS counter), floating card
3. **Services** — grid of 6 cards, scroll-triggered animations (`IntersectionObserver`)
4. **About** — feature checklist, animated experience badge
5. **Testimonials** — slider with `useState` for active index, auto-play with `useEffect`
6. **CTABanner** — full-width gradient section
7. **Contact** — controlled form with `useState`, client-side validation, success toast
8. **Footer** — 4-column responsive grid
9. **BackToTop** — floating button with scroll listener

---

## Verification Plan

### Automated
- `npm run build` — confirm zero errors
- `npm run dev` — confirm dev server starts on localhost

### Manual (Browser)
- Navbar scrolls and blurs correctly
- Stats counter animates on load
- Service cards animate in on scroll
- Testimonials slider auto-plays and manual nav works
- Contact form validates and shows success message
- Mobile responsive (hamburger menu)
- Back-to-top button appears after scrolling

---

## Estimated Steps
1. Init Vite + React project
2. Build global CSS design system
3. Build each component (8 components)
4. Wire up App.jsx
5. Test & verify in browser
