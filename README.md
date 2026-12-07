# Apex Auto Garage — Traditional Blue Design (Concept)

> A premium garage website, designed and built by [unicodax Lab](https://unicodax.com). Apex Auto Garage is a **fictional** business: the address, phone, email, reviews and availability are placeholders.

![Status](https://img.shields.io/badge/status-concept-1D4ED8) ![React](https://img.shields.io/badge/React-19-61DAFB) ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6) ![Host](https://img.shields.io/badge/host-Cloudflare%20Pages-F38020)

---

## Overview

Apex Auto Garage shows how an independent garage can build trust and take bookings online: clear services, a dashboard warning-light guide, a real workshop gallery and a simple booking flow.

**Design:** a traditional, trustworthy blue version of the same site (design 2).

No backend, no accounts and no real payments. Everything runs in the browser.

**Live demo:** `https://<your-project>.pages.dev`

## Features

| Area | What it includes |
|---|---|
| **Home** | Full-screen hero, trust strip, 8 service cards, **dashboard warning-light guide**, about, why choose us, gallery, sample-review carousel, FAQ, booking call to action |
| **Services** | Services overview and 8 service pages (servicing, brakes, diagnostics, tyres, electrical, suspension, air-con, mechanical): what's included, warning signs, how it works, typical time |
| **Workshop** | Filterable gallery with full-screen lightbox (keyboard and swipe) |
| **Booking** | Service, contact details, make and model, UK-style registration, date strip and time slots (keyboard arrows work), problem description, consent, then a confirmation that clearly says nothing was booked |
| **Other pages** | About, Reviews, Contact (details, hours, form, map placeholder), Privacy, Terms |

## Demo safeguards

- A notice pinned to the bottom of every page, plus labels in the site, says the business is fictional and that prices, reviews and contact details are samples.
- The address is a placeholder, the phone number is from Ofcom's drama range and the email uses a reserved `.example` domain.
- Reviews are labelled as samples. Third-party brand marks and number plates in photos are blurred.
- **No appointment, message or email is ever sent or stored.**
- `noindex, nofollow` is set in both the HTML and the response headers.

Please keep these labels if you reuse or redeploy the site.

## Tech stack

- **React 19** with **TypeScript**
- **Tailwind CSS v4** and **Lucide icons**, bundled with **esbuild**
- CSS animations that respect `prefers-reduced-motion`
- **Fonts:** Playfair Display and Inter (SIL Open Font Licence)
- Hash-based routing (`#/` URLs)

## Project structure

```
apex-auto-garage-blue/
├── dist/                 # ✅ Built site: this is what gets deployed
├── public/               # Static files copied into dist/ on build (images, fonts, _headers)
├── src/
│   ├── pages/            # Home, Reviews and other pages
│   ├── core/             # Router and helpers
│   ├── Booking.tsx       # Booking form and time-slot picker
│   ├── data.ts           # Business details, services, gallery, reviews, FAQ
│   ├── ui.tsx            # UI components
│   └── main.tsx          # App entry
├── index.html            # HTML template
├── build.mjs             # Build script (esbuild + Tailwind)
├── package.json          # Dependencies and build script
├── tsconfig.json
├── .gitignore
└── README.md
```

## Make it real for a garage

Search the code for `INTEGRATION` to find where to plug in real systems:

- **Business details, services, gallery, reviews, FAQ:** `src/data.ts`
- **Booking form:** `src/Booking.tsx` → the garage's diary or CRM
- **Contact form:** `src/pages/Pages.tsx`
- **Map placeholder:** → Google Maps or Mapbox, with the real address
- **Reviews:** → real reviews or a verified review widget
- **FAQ:** one answer mentions APK (the Dutch vehicle inspection). Change it to match the garage's country and services.

## Run locally

`dist/` is the finished site. Serve it with any static server:

```bash
cd dist
python3 -m http.server 8080
```

Then visit `http://localhost:8080`. Routing uses `#/` URLs, so every page works on any static host with no rewrite rules.

## Rebuild after editing

Requires Node 20+ with the packages in `package.json` (run `npm install`; then `npm run build` does the same as `node build.mjs`) installed. Update the `node_modules` paths at the top of `build.mjs` to match your machine, then run:

```bash
node build.mjs
```

This regenerates `dist/` and copies everything in `public/` into it, including `_headers`. Commit the updated `dist/` to redeploy.

## Deployment

### Cloudflare Pages: Connect to Git

1. In the Cloudflare dashboard, go to **Workers & Pages → Create application → Pages → Import an existing Git repository**.
2. Select this repository.
3. Use these build settings:

   | Setting | Value |
   |---|---|
   | Framework preset | `None` |
   | Build command | *(leave empty)* |
   | Build output directory | **`dist`** |

4. Click **Save and Deploy**. Every push to `main` redeploys the site automatically.

> ⚠️ The output directory must be `dist`. If it is left empty, Cloudflare serves the source template and the page loads blank.

### Cloudflare Pages: Direct upload

Go to **Workers & Pages → Create application → Pages → Upload assets** and drag in the `dist` folder.

## Headers

The `_headers` file (in `public/`, copied into `dist/` on build) is applied by Cloudflare Pages:

- `X-Robots-Tag: noindex, nofollow` keeps the demo out of search engines
- `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` add basic security hardening
- Short cache rules apply to code, with longer caching for images and fonts

## Credits

- **Photography:** [Unsplash](https://unsplash.com), used under the Unsplash Licence, with brand marks and number plates blurred. Replace with photos of the real workshop.
- **Booking UI references (21st.dev):** [Appointment Booking Split](https://21st.dev/olewandowski1/booking-2) and [Time Slot Picker](https://21st.dev/klyv-ui/time-slot-picker), restyled to the Apex brand
- **Typefaces:** Playfair Display and Inter, SIL Open Font Licence (see `public/fonts/`)

Designed and built by **[unicodax Lab](https://unicodax.com)**.

© unicodax Lab. All rights reserved, except for third-party code, photos and fonts under their own licences. Apex Auto Garage is a fictional name used for demonstration only.
