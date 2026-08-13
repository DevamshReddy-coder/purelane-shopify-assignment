# Purelane Shopify Dawn Theme Integration

Production-ready Shopify Dawn theme integration for **Purelane** — a plant-based homecare brand. Built with custom liquid sections, modular snippets, glassmorphism CSS, responsive assets, and merchant-editable Theme Editor settings.

---

## 1. Project Overview & Architecture

This project rebuilds the visual design prototype `purelane-homepage.html` into 5 reusable, merchant-editable Shopify sections built for stock Shopify Dawn theme.

### Directory Structure
```
purelane-shopify-assignment/
├── assets/
│   ├── purelane.css         # Scoped BEM CSS design system, glass effects, animations
│   └── purelane.js          # Scoped JS interactivity & Shopify Theme Editor lifecycle handlers
├── sections/
│   ├── purelane-hero.liquid         # Hero section with interactive 3-stage composition & badges
│   ├── purelane-product-grid.liquid # Bestsellers product grid powered by Shopify Collections
│   ├── purelane-combos.liquid       # Horizontal scrollable combo cards
│   ├── purelane-bundles.liquid      # Tiered bundle cards ("One box. Every room.")
│   └── purelane-reviews.liquid      # Infinite scrolling customer reviews rail
├── snippets/
│   ├── purelane-product-card.liquid # Reusable product card component with edge-case handling
│   └── purelane-price.liquid        # Price formatting, compare-at price & discount calculation
├── docs/
│   └── design-analysis.md   # Comprehensive prototype audit & design system specifications
├── README.md                # Project documentation, build notes, and AI workflow audit
└── purelane-homepage.html   # Visual design prototype (source of truth for design specification)
```

---

## 2. Implemented Sections Summary

| Section | File | Key Features & Merchant Controls |
| :--- | :--- | :--- |
| **1. Hero** | `sections/purelane-hero.liquid` | Editable headings, lede, dual CTAs, desktop sidebar guarantee badges block, mobile badge strip, and interactive 3-stage product composition switcher with real pricing. |
| **2. Shop / Product Grid** | `sections/purelane-product-grid.liquid` | Connects directly to any Shopify `collection`. Configurable product limit (4–12). Uses reusable `purelane-product-card.liquid` snippet. |
| **3. Best-Selling Combos** | `sections/purelane-combos.liquid` | Horizontal snap-scrolling rail of pre-built product bundles (`combo_card` blocks). Features gold border highlight for featured combo (`hero-combo`), save badges, product item stacks, and pricing. |
| **4. Bundles** | `sections/purelane-bundles.liquid` | Tier options (`bundle_tier` blocks) for 2, 3, or 5 products. Supports custom tier tags, per-product pricing subtext, feature bullet lists, and CTA links. |
| **5. Reviews Rail** | `sections/purelane-reviews.liquid` | Infinite marquee review rail (`review` blocks). Supports star rating (1–5), review quote, reviewer name, and verified product tag. Uses Liquid double-looping so merchants don't duplicate blocks. |

---

## 3. Setup Instructions for Shopify Dawn

1. **Install Stock Dawn Theme:**
   - In your Shopify Admin, install a clean instance of Shopify Dawn (v15+ or latest).

2. **Add Files to Theme Code:**
   - Copy `assets/purelane.css` and `assets/purelane.js` to the `assets/` folder.
   - Copy all 5 section files to `sections/`.
   - Copy `purelane-product-card.liquid` and `purelane-price.liquid` to `snippets/`.

3. **Theme Editor Configuration:**
   - Open **Online Store > Themes > Customize**.
   - Click **Add section** on any page template and search for `Purelane Hero`, `Purelane Product Grid`, `Purelane Combos`, `Purelane Bundles`, or `Purelane Reviews`.
   - Configure section settings (assign Shopify Collections, pick products, edit text fields, or add blocks).

---

## 4. Shopify Data Setup & Seeding Recommendations

To properly seed a Shopify development store for testing:
- **Create at least 8 products** in a collection named `Bestsellers` (or custom collection):
  1. *Tap Cleaner & Limescale Remover* (Price: ₹200, Compare Price: ₹299)
  2. *Foaming Kitchen Cleaner* (Price: ₹200, Compare Price: ₹299)
  3. *Copper, Bronze & Brass Cleaner* (Price: ₹200, Compare Price: ₹299)
  4. *Washing Machine Cleaner & Descaler* (Price: ₹200, Compare Price: ₹299)
  5. *Natural Herbal Floor Cleaner* (Sold-out product test: Set Inventory to 0 & disable overselling)
  6. *Non-toxic Laundry Detergent* (Missing image test: Product created without featured image)
  7. *Purelane Ultra-Hydrating Organic Botanical Liquid Handwash Formula for Sensitive Skin* (Long title edge-case test)
  8. *Dishwash Liquid Gel* (Standard product)

---

## 5. Edge Cases Tested

- **Sold-out products:** Displays `Sold out` pill tag, disables the button with disabled styling, preventing accidental checkout attempts.
- **Missing images:** Renders fallback SVG vector graphics (`.pimg` with `.p-tap`, `.p-kitchen`, etc.) so the layout remains intact without broken image icons.
- **Long product titles:** Title container uses flexible text wrapping with constrained line-height (`line-height: 1.2`), preventing card height distortion.
- **Compare-at prices:** Automatically calculates discount percentages (`{{ compare_at_price | minus: price | times: 100.0 | divided_by: compare_at_price | round }}% off`) or currency savings (`Save ₹X`).
- **Empty / Unassigned collection:** Renders responsive fallback product cards matching prototype artwork when no collection is selected in the Theme Editor.

---

## 6. Accessibility & Performance Considerations

- **Keyboard Navigation:** All interactive elements (`<button>`, `<a>`, `<input>`) use native semantic HTML with visible `:focus-visible` outline rings (`2px solid #b8701c`).
- **Reduced Motion:** Fully supports `@media (prefers-reduced-motion: reduce)` by disabling marquee keyframes, stopping automatic hero slide transitions, and forcing reveal animations (`.rv`) to stay visible immediately without blur/translate shifts.
- **Performance & Web Vitals:** Below-the-fold images use native `loading="lazy"` attributes and responsive `srcset`/`sizes` arrays (`widths: '150, 250, 400'`). Zero heavy third-party JavaScript libraries or frameworks used.

---

## 7. Prototype Review & Production Refactoring Log

### What was flagged in `purelane-homepage.html`:
1. **Hardcoded Content & Static Prices:** Prices (`₹200`, `₹299`) and titles were hardcoded strings. Refactored into dynamic Liquid objects (`product.price`, `product.compare_at_price`).
2. **Base64 Inline Data URIs:** Product images relied on base64 SVG URIs embedded inside root CSS variables. Converted to native Shopify `image_tag` filters with responsive image support, keeping SVGs as elegant fallbacks.
3. **Static DOM Duplication for Marquee:** Duplicate review markup was pasted twice in static HTML. Refactored using Liquid `{% for i in (1..2) %}` looping over merchant blocks.
4. **Global Window Event Listeners:** Event listeners lacked scope or unmount cleanup. Refactored using scoped container selectors (`sectionContainer.querySelector(...)`) and listened to Shopify Theme Editor lifecycle events (`shopify:section:load`).

---

## 8. AI Workflow Notes

### What AI was delegated:
- Prototype HTML parsing & visual pattern detection.
- CSS design system token extraction (`:root` colors, glass gradients, typography scales).
- Drafting initial Liquid section schemas and block configurations.
- Drafting documentation templates (`design-analysis.md`, `implementation_plan.md`, `README.md`).

### Where AI was NOT trusted blindly:
- **Shopify Liquid syntax validation:** Checked Liquid filters (`money_without_trailing_zeros`, `image_url`, `image_tag`, `shopify_attributes`) against native Shopify standards.
- **Pixel accuracy:** Manually cross-verified breakpoints (375px to 1440px) against the V2 brand palette.
- **Theme Editor lifecycle handlers:** Verified event listeners prevent duplicate timer initialization when sections reload in the Theme Editor.

### Systematizing for 20 Client Projects:
To scale this workflow to twenty client DTC store builds per month:
1. **Theme Primitives Library:** Maintain a pre-tested library of pure Liquid snippets (`purelane-price.liquid`, `purelane-product-card.liquid`).
2. **Schema Generators:** Standardize section JSON schema generation for repeating blocks.
3. **Automated Visual Regression:** Run automated headless browser snapshot tests at 375px, 768px, and 1440px against prototype HTML before code review.
