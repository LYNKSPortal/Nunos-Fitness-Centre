# Nuno's Fitness Centre — Website

Official website for **Nuno's Fitness Centre**, located at Kingswood Grove, Douglas, Isle of Man IM1 3LY.

Built with Next.js 15, TypeScript, Tailwind CSS v4, Framer Motion, and shadcn/ui.

---

## Tech Stack

- **Framework** — Next.js 15 (App Router)
- **Language** — TypeScript
- **Styling** — Tailwind CSS v4 (dark theme, gold/amber accents)
- **Animations** — Framer Motion
- **UI Components** — shadcn/ui (Radix UI + CVA)
- **Icons** — Lucide React
- **Images** — next/image with local gallery assets

---

## Pages

| Route | Description |
|---|---|
| `/` | Homepage — hero, stats, why us, gallery strip, memberships preview, PT preview, testimonials, Facebook, CTA |
| `/memberships` | Membership plans — monthly, annual, student, off-peak, day pass |
| `/personal-training` | PT page — benefits, 4 Week Kick Start programme, pricing |
| `/facilities` | Facilities — cardio, strength, free weights, PT area, sunbed with photo galleries |
| `/drinks-nutrition` | Drinks & nutrition — NOCCO, USN, Grenade and more |
| `/contact` | Contact — form, opening hours, map, address |

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## Project Structure

```
src/
├── app/                        # Next.js App Router pages & layouts
│   ├── layout.tsx              # Root layout with Navbar, Footer & structured data
│   ├── page.tsx                # Homepage
│   ├── memberships/
│   ├── personal-training/
│   ├── facilities/
│   ├── drinks-nutrition/
│   └── contact/
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── home/                   # Homepage section components
│   └── ui/                     # shadcn/ui primitives (button, badge, card)
└── lib/
    └── utils.ts                # Tailwind class merge utility
public/
├── Gallery/                    # 40 real gym photos
├── nf-logo.png                 # Nuno's Fitness Centre logo
└── Nuno-perosnal-trainer.png   # Personal trainer photo
```

---

## Business Info

| | |
|---|---|
| **Address** | Kingswood Grove, Douglas, IM1 3LY, Isle of Man |
| **Phone** | 01624 614176 |
| **Email** | info@nunosfitness.im |
| **Website** | nunosfitness.im |
| **Facebook** | [facebook.com/nunosfitnesscentre](https://www.facebook.com/nunosfitnesscentre) |

---

## Build & Deploy

```bash
# Type check
npx tsc --noEmit

# Production build
npm run build

# Start production server
npm start
```
