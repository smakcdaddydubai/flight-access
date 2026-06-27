# Flight Access — Website

A premium, one-page luxury travel concierge website for **FLIGHT ACCESS**
(flywithaccess.com). Built with Next.js 14, React, TypeScript and Tailwind CSS.

Cream / ivory background · charcoal text · muted gold accents · serif headlines
(Cormorant Garamond) + clean sans body (Jost). Mobile-first, with a persistent
WhatsApp call-to-action throughout.

---

## Running the site

You need [Node.js](https://nodejs.org) (v18+). From this `website` folder:

```bash
npm install      # first time only
npm run dev      # start local preview at http://localhost:3000
```

To build the production version:

```bash
npm run build
npm run start    # serves the built site on http://localhost:3000
```

---

## Editing content (the easy part)

**Almost everything you'll want to change lives in one file:**

```
content/site.ts
```

Open it in any text editor. Each piece of text is between "quotes" — change
what's inside the quotes and save. You can edit:

- Brand name, domain, Instagram handle, WhatsApp number & pre-filled message
- Hero headline, sub-text and buttons
- How It Works steps
- Services cards
- Why Flight Access points
- Booking proof items (route + label + image)
- FAQ questions and answers
- Contact and footer text + legal links + disclaimer

The WhatsApp number is set once in `content/site.ts` (`whatsappNumberRaw`) and
every button on the site updates automatically.

---

## Swapping photos

1. Put your image file into the `public/images/` folder.
2. In `content/site.ts`, update the matching path, e.g.
   `backgroundImage: "/images/my-hero-photo.jpg"`.

Always keep the leading slash and `/images/`.

### Current images

| File | Used for | Notes |
|------|----------|-------|
| `hero` (Unsplash link) | Hero background | **Placeholder** — replace with your own aviation photo. |
| `why.image` (Unsplash link) | Why Flight Access | **Placeholder** — replace with a business-class / lounge photo. |
| `proof-*.jpg` | Booking proof gallery | **Your real booking screenshots.** |

### Important — booking proof & privacy

The booking-proof images are your real confirmations, so they are
**deliberately blurred on the site** with only the route + airline shown, and a
"Privacy Protected" badge. This matches your promise that client names and
booking references are always hidden.

- To add more proof, copy a (redacted or to-be-blurred) image into
  `public/images/` and add an entry to the `proof.items` list in
  `content/site.ts`.
- Each item has `blur: true`. Only set it to `false` if the image has **no
  visible personal information** (name, booking reference, email, etc.).

---

## Going live (hosting)

The site is a standard Next.js app. Easiest options:

- **Vercel** (recommended, free tier): import this folder, it deploys
  automatically. Then point `flywithaccess.com` to it.
- Any Node host that supports `npm run build` + `npm run start`.

Update your real domain in `content/site.ts` (`seo.url`) before launch.

---

## Project structure

```
website/
├─ app/
│  ├─ layout.tsx     # fonts, SEO metadata, structured data
│  ├─ page.tsx       # section order
│  └─ globals.css    # base styles
├─ components/       # Header, Hero, Services, FAQ, Footer, etc.
├─ content/site.ts   # ← EDIT THIS for all text, images & contact info
└─ public/images/    # logo + photos
```
