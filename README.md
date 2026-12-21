# Luxury Indian Wedding Invitation — Template

A custom-designed, single-page editorial wedding invitation website built with **React, TypeScript, Vite, Tailwind CSS, GSAP + ScrollTrigger, and Lenis**. Designed with an ivory, warm cream, sage green, muted olive, champagne gold, and soft blush aesthetic—crafted mobile-first for WhatsApp sharing.

---

## Quick Start

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## How to Customize Everything

All editable content lives in **one central file**: [`src/config/weddingConfig.ts`](src/config/weddingConfig.ts). You do not need to edit any section components.

### 1. Couple Names, Monogram & Intro
Edit `weddingConfig.couple` in `src/config/weddingConfig.ts`:
- `partnerOne` / `partnerTwo`: `firstName`, `fullName`, `parentsLine`, `roleLabel`, `portraitSrc`, `portraitAlt`
- `monogram`: Short initials shown in the top navigation bar and footer
- `tagline` & `introMessage`

### 2. Dates & Live Countdown
Edit `weddingConfig.dates`:
- `celebrationRange`: Currently `"26–27 March 2027"`
- `countdownTarget`: ISO-8601 timestamp (e.g. `"2027-03-27T11:00:00+05:30"`)
- `rsvpDeadline`: Update once finalized

### 3. Photos & Gallery
All placeholder images are stored in `public/images/`:
- Couple portraits: `public/images/partner-1.svg`, `public/images/partner-2.svg`
- Gallery (10 items): `public/images/gallery-01.svg` through `public/images/gallery-10.svg`
- WhatsApp / Open Graph preview: `public/images/og-preview.svg`

To use your own photos:
1. Drop `.jpg`, `.webp`, or `.png` files into `public/images/`.
2. Update the `src` paths (and `aspect: 'portrait' | 'landscape'` if needed) in `weddingConfig.couple` and `weddingConfig.gallery`.
3. For WhatsApp link previews, also update the `<meta property="og:...">` tags in [`index.html`](index.html) and replace `/images/og-preview.svg` with a `1200x630` JPG/PNG.

### 4. Our Story Milestones
Edit `weddingConfig.story.milestones` (3 chapters: *The Beginning*, *A Special Moment*, *Forever Starts Here*).

### 5. Celebrations (Haldi, Mehendi, Sangeet, Wedding Ceremony)
Edit `weddingConfig.events` to update each event's `date`, `time`, `venue`, `venueAddress`, `dressCode`, and `description`. Per-event dates currently default to `"To be announced"`.

### 6. Venue & Google Maps
Edit `weddingConfig.venue`:
- `name`, `addressLine1`, `addressLine2`, `arrivalNote`
- `mapEmbedUrl`: Paste a Google Maps Embed `src` URL to replace the map placeholder frame.
- `directionsUrl`: Paste a Google Maps link to enable the **Get Directions** button.

### 7. RSVP Backend
The RSVP form uses [`src/services/rsvpService.ts`](src/services/rsvpService.ts) and **never fakes a successful submission** when unconfigured.
To enable live submissions in `weddingConfig.rsvp`:
1. Set `provider` to `'google-sheets'`, `'firebase'`, or `'webhook'`.
2. Set `endpointUrl` to your Google Apps Script Web App URL, Firebase endpoint, or Formspree/Make webhook URL.
3. The service sends a JSON `POST` with `{ guestName, guestsCount, attending, message, submittedAt }`.

---

## Design Assumptions
- **Light editorial palette**: Ivory (`#FAF7F2`) and warm cream (`#F3EDE2`) primary surfaces, sage (`#7D8E75`) / olive (`#5E6B52`) botanical accents, champagne gold (`#C6A467`) ornaments, and soft per-event floral palettes.
- **Motion & Accessibility**: Uses GSAP + ScrollTrigger and Lenis smooth scrolling; automatically disables animations and floating petals when `prefers-reduced-motion: reduce` is active.
- **Mobile-first**: Built for WhatsApp link sharing with zero horizontal overflow, lazy-loaded images, keyboard + swipe lightbox support, and touch-friendly controls.

---

## Deployment

Deploy the `dist/` folder produced by `npm run build` to **Vercel**, **Netlify**, or **Cloudflare Pages**:
- **Build command**: `npm run build`
- **Output directory**: `dist`
