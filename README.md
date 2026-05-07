# Malshan Shalinda · PPW Portfolio (v2)

Editorial portfolio site for the SLIIT PPW 2025/26 module. Built with **Vite + React 18 + Tailwind + Framer Motion + GSAP + React Router**. Ports the original CDN-React design (`../ppw portfolio/`) into a production stack with code-splitting, lazy routes, and reduced-motion guards.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in /dist
npm run preview  # serve /dist locally
```

Node 18+ is recommended.

---

## Project structure

```
ppw-portfolio-app/
├── public/
│   ├── assets/photo.jpg       # profile photo (4:5)
│   └── favicon.svg
├── index.html                 # has the <canvas id="bg-canvas"> for constellation
├── tailwind.config.js         # cream + carbon + ember palette + keyframes
├── vite.config.js             # alias '@' → /src; manual chunks for react/motion/gsap
├── src/
│   ├── main.jsx               # ReactDOM root + BrowserRouter
│   ├── App.jsx                # routes + AnimatePresence + global chrome
│   ├── index.css              # CSS tokens, custom cursor, scrollbar, print rules
│   │
│   ├── data/portfolio.js      # ★ single source of truth for all content
│   │
│   ├── animations/variants.js # Framer Motion variants
│   ├── hooks/                 # useReducedMotion, useScrollProgress, useMagnetic, ...
│   ├── components/            # atomic UI (Navbar, CustomCursor, ConstellationCanvas, ...)
│   ├── sections/              # body content per chapter (HomeHero, JournalBody, ...)
│   └── pages/                 # thin route shells (Home, Intro, Journal, ...)
```

---

## Routes

| Path        | Page                  | Source             |
| ----------- | --------------------- | ------------------ |
| `/`         | Home                  | `pages/Home.jsx`   |
| `/intro`    | 01 Introduction       | `pages/Intro.jsx`  |
| `/journal`  | 02 Reflective Journal | `pages/Journal.jsx`|
| `/career`   | 03 Career Plan        | `pages/Career.jsx` |
| `/cv`       | 04 Curriculum Vitae   | `pages/CV.jsx`     |
| `/work`     | 05 Selected Work      | `pages/Work.jsx`   |
| `/certs`    | 06 Certificates       | `pages/Certs.jsx`  |
| `/contact`  | 07 Contact            | `pages/Contact.jsx`|

Each page is lazy-loaded — initial bundle only ships `/`.

---

## Updating content

Open `src/data/portfolio.js`. Everything is exported from one file:

| Export       | Drives                                                |
| ------------ | ----------------------------------------------------- |
| `PORTFOLIO`  | name, role, bio, contact, programme, location         |
| `REFLECTIONS`| six Gibbs reflections on `/journal`                   |
| `PROJECTS`   | project rows + cards on `/work`                       |
| `CERTS`      | certificate cards on `/certs` (placeholders by default)|
| `CDP`        | three SMART-decomposed phases on `/career`            |
| `SKILLS`     | technical skill cloud on `/cv`                        |
| `SOFT`       | soft-skill cloud on `/cv`                             |
| `PAGES`      | navigation order, page numbers, slugs                 |

### Replacing certificate placeholders (priority 1 from your rubric)

1. Drop the certificate image/PDF into `public/assets/certs/`.
2. Edit each entry in `CERTS`:
   ```js
   {
     cat: "Technical",
     title: "AWS Cloud Practitioner",
     issuer: "Amazon Web Services",
     year: "2025",
     image: "/assets/certs/aws-cp.png",  // optional, hookable in CertsBody
     placeholder: false,                  // ← flips the slot off
   }
   ```
3. Remove `placeholder: true` to drop the muted state and the dashed footer.

---

## Animation stack

- **Framer Motion** — section reveals, page transitions, hover micro-interactions, word-mask headlines.
- **GSAP + ScrollTrigger** — scrub timeline draw on `/career` (the timeline rule fills as you scroll).
- **Vanilla canvas** — constellation background in `components/ConstellationCanvas.jsx`. Single layer (cheaper than the original 3-layer version), still mouse-reactive.

All of it short-circuits on `prefers-reduced-motion: reduce` via `useReducedMotion()`.

### Performance notes

- Animations use **`transform` + `opacity` only** — no width/height/top/left.
- Pages are code-split via `lazy()`; the manual chunk config in `vite.config.js` separates `react`, `framer-motion`, and `gsap` so they cache independently.
- Constellation canvas caps particle count at ~110 and uses `requestAnimationFrame` exclusively.
- The custom cursor is hidden on viewports < 820px and on `prefers-reduced-motion`.

---

## Print / PDF export

The `/cv` page has a "Print / Save PDF" button. The `@media print` rules in `index.css` strip:

- the constellation canvas
- the navbar, custom cursor, scroll progress
- all `.print-hide` elements (page nav, marquee, scroll-to-top, etc.)

Use Chrome → Save as PDF for cleanest output.

---

## Deploying

The build is fully static — drop `dist/` on Vercel, Netlify, GitHub Pages, or any static host. Configure your host to redirect all unknown paths to `/index.html` so React Router handles deep links:

- **Netlify** — add `_redirects` containing `/* /index.html 200`
- **Vercel** — works out of the box
- **GitHub Pages** — use a 404.html → index.html shim, or switch to `HashRouter` in `main.jsx`

---

## Versioning & changelog

Treat each PPW submission cycle as a release:

```
v2.0.0  — production stack port (Vite + Tailwind + FM + GSAP + Router)
v1.x.x  — original CDN-React multi-page version (../ppw portfolio/)
```

Update `package.json#version` and tag the commit before submitting.

---

## Contact form (EmailJS)

The `/contact` page has a working contact form (Name / Email / Subject / Message) wired to [EmailJS](https://www.emailjs.com/). Submissions land in your inbox; no backend required.

### One-time setup

1. **Create an EmailJS account** at https://www.emailjs.com/ (free tier = 200 emails/month).
2. **Connect your email service** — Dashboard → Email Services → "Add New Service" → pick Gmail (or whatever you use). Copy the **Service ID**.
3. **Create a template** — Dashboard → Email Templates → Create. Use these template variables to match the form's field names:
   - `{{from_name}}` — sender name
   - `{{from_email}}` — sender email (set as the "Reply-To" in template settings)
   - `{{subject}}` — subject line
   - `{{message}}` — body
   Copy the **Template ID**.
4. **Get your Public Key** — Dashboard → Account → API Keys. Copy the **Public Key**.
5. **Create `.env`** in the project root (next to `package.json`):
   ```bash
   cp .env.example .env
   ```
   Then fill in the three values:
   ```env
   VITE_EMAILJS_SERVICE_ID=service_xxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
   ```
6. **Restart the dev server** (`npm run dev`) so Vite picks up the new env vars.
7. **Lock down the public key** — Dashboard → Account → Security:
   - Set "Allow EmailJS API for non-browser apps" = **OFF**
   - Add your production domain to "Domain Whitelist" (e.g. `malshan.dev`, `localhost`)

### What the form does

- Client-side validation (required fields, email regex, min message length).
- **Honeypot field** (`company_website`) silently rejects bot submissions.
- **States**: idle → sending → success (replaces form with a thank-you panel) / error (inline alert with fallback to your email address).
- **Without env vars set**, the form refuses to send and shows "Form not configured" — no silent failures.

### Files involved

- `src/components/ContactForm.jsx` — the form, validation, state handling, EmailJS call.
- `src/sections/ContactBody.jsx` — composes the form into the contact section.
- `.env.example` — placeholder env vars for setup.
