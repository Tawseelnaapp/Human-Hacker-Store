# HumanHacking Shopify Theme

A fully native Shopify theme for HumanHacking.org — forest green/cream/gold brand, three product categories (Performance · Recovery · Longevity), Shopify customizer–ready sections.

---

## How to Import This Theme into Shopify via GitHub

### Step 1 — Push to GitHub

If you haven't already:
1. Go to https://github.com/new and create a **new repository** (e.g. `humanhacking-shopify-theme`)
2. Make sure the repository is **set to Private** (recommended for themes)
3. Push **only the contents of this `shopify-theme/` folder** as the root of that repo

```bash
# From inside the shopify-theme/ directory:
git init
git add .
git commit -m "Initial HumanHacking theme"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/humanhacking-shopify-theme.git
git push -u origin main
```

> **Important:** The repository root must be the theme files (layout/, templates/, etc.) — NOT the parent folder.

---

### Step 2 — Connect GitHub to Shopify

1. Log in to your Shopify Admin at `662f0d-3c.myshopify.com/admin`
2. Go to **Online Store → Themes**
3. Click **Add theme → Connect from GitHub**
4. Authorize the Shopify GitHub app if prompted
5. Select your repository (`humanhacking-shopify-theme`) and branch (`main`)
6. Click **Connect**

Shopify will pull in the theme and it will appear in your theme library.

---

### Step 3 — Set Up Collections

In Shopify Admin → **Products → Collections**, create these three collections:
- **Performance** — handle: `performance`
- **Recovery** — handle: `recovery`
- **Longevity** — handle: `longevity`

Add your products to each collection. The homepage sections will automatically pull these collections in.

---

### Step 4 — Set Up Navigation Menus

Go to **Online Store → Navigation**:

**Main Menu** (`main-menu`) — suggested links:
- Performance → `/collections/performance`
- Recovery → `/collections/recovery`
- Longevity → `/collections/longevity`
- Our Science → `/pages/science`

**Footer Menu** (`footer`) — suggested links:
- About Us → `/pages/about`
- Shipping Policy → `/policies/shipping-policy`
- Refund Policy → `/policies/refund-policy`
- Privacy Policy → `/policies/privacy-policy`
- Contact → `/pages/contact`

---

### Step 5 — Publish the Theme

1. Go to **Online Store → Themes**
2. Find the HumanHacking theme
3. Click **Actions → Preview** to confirm it looks right
4. Click **Publish** to make it your live store theme

---

### Step 6 — Add Your Hero Image (optional)

1. Go to **Online Store → Themes → Customize**
2. Click on the **Hero** section
3. Upload a lifestyle/product image for the hero background

---

## Customizer Sections (all editable in Shopify)

| Section | Editable in Customizer |
|---|---|
| Header / Nav | Logo, menu, CTA button |
| Hero | Heading, stats, image, CTA buttons, category quick links |
| Performance | Heading, tagline, description, benefits, collection products |
| Recovery | Same as above, flipped layout |
| Longevity | Same as above |
| Testimonials | Add/remove/edit customer reviews |
| Email Signup | Heading, CTA, fine print |
| Footer | Brand description, link columns |

---

## Theme File Structure

```
shopify-theme/
├── layout/
│   └── theme.liquid          ← Master layout, header/footer wrapper
├── templates/
│   ├── index.json            ← Homepage section configuration
│   ├── product.liquid        ← Single product page with add-to-cart
│   ├── collection.liquid     ← Collection/category listing page
│   └── cart.liquid           ← Cart page
├── sections/
│   ├── header.liquid         ← Sticky navbar with mobile menu
│   ├── hero.liquid           ← Full-width hero with stats + category strip
│   ├── featured-collection.liquid ← Reusable category section
│   ├── testimonials.liquid   ← Customer review cards
│   ├── email-signup.liquid   ← Newsletter capture (connects to Shopify customers)
│   └── footer.liquid         ← Footer with link columns
├── snippets/
│   ├── logo.liquid           ← HH hexagon SVG logo
│   └── product-card.liquid   ← Reusable product card
├── assets/
│   ├── theme.css             ← All brand styles
│   └── theme.js              ← Scroll effects, mobile menu, cart count
├── config/
│   ├── settings_schema.json  ← Theme settings fields
│   └── settings_data.json    ← Default values
└── locales/
    └── en.default.json       ← English strings
```

---

## Brand Colors (for reference)

| Color | Hex |
|---|---|
| Forest Green | `#1A3D2B` |
| Gold | `#C9B97A` |
| Cream | `#F8F6F1` |
| Dark Text | `#111827` |
