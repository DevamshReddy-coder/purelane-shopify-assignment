# Purelane Homepage Prototype — Design & Architecture Analysis

## 1. Executive Summary & Design Overview

`purelane-homepage.html` is a visual design prototype for **Purelane**, a plant-based homecare brand. The design uses a sophisticated light-theme aesthetic ("Version 2 - Brand Colours"):
- **Color Palette:**
  - Background/Canvas: `#f4f0fb` (`--ink`), `#e2daf3` (`--deep`), `#eee7fb` (`--scenes`)
  - Primary Brand Teal/Indigo: `#4b3a8f` (`--brand`), `#6b55b8` (`--brand-lt`), `#00706a` / `#004b46` (primary CTA gradient)
  - Leaf/Gold Accent: `#b8701c` / `#c9761d` (`--accent`, `--accent-2`), `#4f7d10` (badges/ratings)
  - Headings & Surface Ink: `#17102b` (`--surface`), `#241a3d` (`--paper`)
  - Body Text: `rgba(36,26,61,.78)` (`--paper-2`), `rgba(36,26,61,.56)` (`--paper-3`)
- **Typography:**
  - Display / Headings: `'Outfit', system-ui, sans-serif` (weights 700, 800)
  - Body & Microcopy: `'Inter', system-ui, sans-serif` (weights 400, 500, 600, 700)
- **Visual Features:**
  - Glassmorphic card containers (`.glass`, `.glass-2`) with custom background gradients, blur backdrops, subtle border highlights, and drop shadows.
  - Custom SVG base64 vector artwork for product bottles (foaming kitchen cleaner, tap cleaner, laundry detergent, floor cleaner, toilet cleaner, etc.).
  - Smooth reveal-on-scroll animations (`.rv`, `.rv-d1` through `.rv-d5`).
  - Hero product stage switcher (cycling through 1, 2, and 3 product bundle compositions with price tags).
  - Infinite review marquee rail with hover-pause behavior.

---

## 2. Detailed Breakdown of Primary Required Sections

### 2.1 Hero Section (`sections/purelane-hero.liquid`)
- **Visual & Layout Structure:**
  - Full viewport height (`min-height: 100svh`), flex bottom-aligned container.
  - Left column (`.hero-copy`): Main heading `h1.d1` ("Clean That Lasts" with highlighted accent span), decorative rule divider with leaf icon, subtext `p.lede`, dual CTAs (`.btn-primary` and `.btn-ghost`), and mobile badge strip (`.badgestrip`).
  - Right column (`.hero-prod`): Product stage container (`.hstage`) displaying interactive product compositions (1 bottle, 2 bottles, 3 bottles) paired with dynamic price tags (`.ptag`) and dot controls (`.hdots`).
  - Desktop sidebar (`.badges.glass-2`): Fixed vertical badge rail displaying product guarantees ("Plant powered", "Safe for kids & pets", "Zero harsh chemicals").
- **Responsive Behavior & Breakpoints:**
  - `>=1200px`: Desktop wide layout. Copy width 600px, stage width `min(50vw, 560px)`, fixed right badge rail.
  - `901px–1200px`: Compact desktop layout. Copy width 470px, stage width `min(44vw, 440px)`.
  - `<=900px`: Mobile layout. `.badges` vertical rail is hidden, `.badgestrip` inline pill row is rendered under CTA. Hero copy spans full width and `.hero-prod` flows inline below.
- **Shopify Data Modeling & Merchant Controls:**
  - Title, subtitle/lede, button labels & URLs.
  - Slide items configurable via section blocks or settings (selecting products for 1-bottle, 2-bottle, 3-bottle compositions with discount tags).
  - Configurable badge items (icon, line 1, line 2).

### 2.2 Customer Reviews Rail (`sections/purelane-reviews.liquid`)
- **Visual & Layout Structure:**
  - Header block (`.revhead`): Kicker ("THAT'S WHAT THEY SAID"), star rating aggregate ("★★★★★ 4.8 from 8,000+ reviews"), social proof metric ("Loved by 12 lakh+ homes").
  - Marquee container (`.revrail`): Masked horizontal overflow with fade-edges (`mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)`).
  - Moving track (`.revtrack`): Continuously scrolling row of review cards (`article.glass-2.rcard`).
- **Behavior & Interactive Polish:**
  - CSS keyframe marquee animation (`marq 52s linear infinite`).
  - Pauses automatically when user hovers or focuses on any review card.
  - Respects `prefers-reduced-motion: reduce` by disabling keyframe animation and displaying a clean scrollable/grid layout.
- **Shopify Data Modeling & Merchant Controls:**
  - Header text settings: kicker, star rating text, count text, social proof count text.
  - Repeater blocks (`review` block):
    - Star rating (1–5)
    - Review title
    - Review text / quote
    - Author name
    - Product / verified tag (e.g., "Laundry detergent")
  - Automatic double-looping in Liquid to create seamless marquee looping without requiring merchant block duplication.

### 2.3 Shop / Bestsellers Product Grid (`sections/purelane-product-grid.liquid`)
- **Visual & Layout Structure:**
  - Header block (`.panel-head`): Kicker ("Bestsellers"), main title `h2.d2` ("Loved by 30,000 homes"), leaf divider rule.
  - Product grid (`.shelf`): 2 columns on mobile/tablet, 4 columns at `>=860px`.
  - Product card (`article.glass.card`): Image/graphic viewport (`.shot`), category/badge pill (`.pill`), title `h4`, review score `.rate`, price row `.pr` (sale price, compare price, % discount badge), and "Add to Cart" button (`.btn.btn-ghost.btn-sm`).
- **Shopify Data Modeling & Merchant Controls:**
  - Merchant setting for selecting a Shopify `collection`.
  - Limit setting for number of products to show (e.g. 4 to 12).
  - Uses reusable snippet `snippets/purelane-product-card.liquid`.
  - Uses native Shopify product fields (`product.title`, `product.featured_image`, `product.price`, `product.compare_at_price`, `product.available`, `product.url`).

### 2.4 Best-Selling Combos (`sections/purelane-combos.liquid`)
- **Visual & Layout Structure:**
  - Header block (`.panel-head`): Kicker ("Pre-built to save you money"), title `h2.d2` ("Best selling combos"), subtitle lede.
  - Horizontal snap rail (`.comborail`): Flex container with horizontal overflow scrolling (`scroll-snap-type: x mandatory`).
  - Combo card (`article.glass.combo`): Width 302px (desktop) / 268px (mobile).
    - Top tray (`.tray`): Discount badge (`.save`), optional badge flag (`.flag`), product stack (`.stack`) displaying mini thumbnails connected with `+` glyphs.
    - Card body (`.body`): Title `h3`, item count `.cnt`, contents description `.inc`, price row `.prow`, fine print `.fine`, "Shop bundle" CTA button.
  - Footer cues (`.swipecue` and `.railnote`).
- **Shopify Data Modeling & Merchant Controls:**
  - Section settings for header text, kicker, lede, and rail note.
  - Blocks (`combo_card` block):
    - Title & product list description
    - Tag flag label (e.g. "Most popular", "Best value")
    - Highlight discount text (e.g. "You save ₹398")
    - Shopify product selector(s) for items in combo (or specific bundle product)
    - Price / compare-at price overrides or native product pricing
    - CTA link & label

### 2.5 Bundles / "One Box. Every Room." (`sections/purelane-bundles.liquid`)
- **Visual & Layout Structure:**
  - Header block (`.panel-head`): Kicker ("Build your bundle"), title `h2.d2` ("One box. Every room."), subtitle lede.
  - Tier grid (`.tiers`): 1 column on mobile, 3 columns at `>=760px`.
  - Tier card (`article.glass.tier`):
    - Category tag (`.tag`), thumbnail row (`.tierpix`), product count display (`.qty`), price row (`.price`), cost-per-product highlight.
    - Bullet list (`ul`) with green checkmark SVGs.
    - CTA button ("Build this box").
    - Highlighted styling (`.tier.best`) for recommended/popular tier with gold border glow.
- **Shopify Data Modeling & Merchant Controls:**
  - Section header settings.
  - Repeater blocks (`bundle_tier` block):
    - Tier label tag ("Starter", "Most popular", "Whole home")
    - Featured/highlighted toggle (applies `.best` styling)
    - Item quantity count & unit label (e.g., 2 / "Products")
    - Main price & compare-at price
    - Per-product price description
    - Multiline bullet points list
    - Target product / collection URL or custom checkout link

---

## 3. Prototype Audit: Key Issues Corrected for Production

The prototype HTML/CSS is visually impressive, but contains several patterns that must be corrected for a production Shopify theme:

| Issue in Prototype | Production Fix / Refactoring |
| :--- | :--- |
| **Hardcoded Content & Prices** (e.g., hardcoded `₹200`, `₹299`) | Replaced with dynamic Liquid objects (`product.price`, `product.compare_at_price`, `{{ price \| money_without_trailing_zeros }}`). |
| **Monolithic Single File** (1700+ lines HTML with embedded `<style>` & `<script>`) | Extracted modular Shopify Liquid sections, reusable snippets (`purelane-product-card.liquid`, `purelane-price.liquid`), standalone `purelane.css`, and scoped `purelane.js`. |
| **Base64 Inline Data URIs for Images** | Replaced with Shopify's native `responsive-image` / `image_url` filter while keeping graceful SVG fallbacks when product images are missing. |
| **DOM Duplication for Marquee** (hardcoded identical review cards) | Rendered review blocks dynamically with Liquid looping twice to build the marquee loop seamlessly without cluttering merchant settings. |
| **Global Window Event Listeners** without cleanup | Scoped JavaScript initialization per section container using `section.querySelector(...)` and bound to Shopify Theme Editor lifecycle events (`shopify:section:load`, `shopify:section:unload`). |
| **Fixed Non-Responsive Pixels** in some card elements | Converted to fluid responsive units and CSS grid/flexbox layouts. |
| **Missing Accessibility Attributes** | Added proper ARIA attributes, semantic headings (`h1`–`h4`), visible focus rings (`:focus-visible`), and explicit `prefers-reduced-motion` fallbacks. |

---

## 4. Architectural Component Mapping

```
assets/
  ├── purelane.css         # Scoped BEM styles for all Purelane sections & glass design system
  └── purelane.js          # Scoped interactive logic & Shopify Theme Editor lifecycle handlers

sections/
  ├── purelane-hero.liquid         # Hero section with interactive 3-stage composition
  ├── purelane-reviews.liquid      # Infinite scrolling reviews rail with pause-on-hover
  ├── purelane-product-grid.liquid # Bestsellers product grid powered by Shopify Collection
  ├── purelane-combos.liquid       # Horizontal scrollable combo cards
  └── purelane-bundles.liquid      # Build-your-bundle tier options

snippets/
  ├── purelane-product-card.liquid # Reusable product card component
  └── purelane-price.liquid        # Reusable money & discount calculation snippet

docs/
  └── design-analysis.md   # Design analysis & architecture audit
```
