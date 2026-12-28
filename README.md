# Naturally Me — Handcrafted Wellness Teas

Complete static storefront (`index.html`, `styles.css`, `script.js`). No build step or backend required.

## Quick Start
1. Extract this folder.
2. Open `index.html` in any web browser to preview locally.

## Before Going Live (in `script.js`)
- **Banking details:** Replace `[Bank Name]`, `[Account Number]`, and `[Branch Code]` inside `EFT_DETAILS`.
- **Delivery fee:** Update `STANDARD_DELIVERY_FEE` (currently `65`) and `FREE_SHIPPING_THRESHOLD` (currently `500`).
- **Online payments:** Connect your PayFast or Yoco payment link inside the `#detail-online` notice in `renderCheckoutForm()`.
- **Prices & coming-soon items:** Edit `packs(p10, p20, p30)` on any tea blend, or set a numeric `price` on Hair/Bath products to switch them from *Enquire* to *Add to cart*.

## Free Static Hosting
Upload this folder directly to Cloudflare Pages, GitHub Pages, or Netlify.
