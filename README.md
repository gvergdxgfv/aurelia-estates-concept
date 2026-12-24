# Aurelia Estates — Bhopal Real Estate Concept Demo

Original **fictional concept website** designed as spec portfolio work for Bhopal real estate agencies, builders, and brokers. All listings, prices, and contact placeholders are illustrative only.

## Features
- Editorial luxury layout (warm limestone, obsidian pine, champagne brass) using `Cormorant Garamond` and `Plus Jakarta Sans`
- 5 original architectural concept images (`assets/`)
- Quick hero search bar + live filterable listings (category, locality, budget, search)
- Interactive property detail modal with pre-filled WhatsApp inquiry draft
- Live Home Loan & EMI Calculator with proportional principal/interest bar
- Market Guides reader modal, FAQ accordion, and demo-safe consultation form
- Responsive mobile drawer navigation

## Re-Brand in 60 Seconds
Edit the single `SITE_CONFIG` object at the top of `app.js`:

```js
const SITE_CONFIG = {
  brandName: "Your Brand",
  brandTag: "ESTATES · BHOPAL",
  city: "Bhopal",
  phoneDisplay: "+91 98XXXXXXXX",
  whatsappDigits: "9198XXXXXXXX",
  email: "sales@yourdomain.com",
  address: "Your Office Address, Bhopal, MP",
};
```

Then replace the illustrative entries inside `LISTINGS` with real verified project details, RERA registration numbers, and authorized photos.

## Local Preview
Open `index.html` directly or serve locally:

```bash
python -m http.server 8765 --bind 127.0.0.1
```
