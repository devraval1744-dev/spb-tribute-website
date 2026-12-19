# S. P. Balasubrahmanyam | Official Tribute

A tribute landing page dedicated to the legendary playback singer **S. P. Balasubrahmanyam** and the **SPB Fans Charitable Foundation (SPBCF)**.

## Tech Stack

- **Framework:** Next.js `16.5.2` (App Router)
- **UI Library:** React `19.3.1`
- **Styling:** Tailwind CSS `4.3.3`
- **Fonts:** `Cormorant Garamond`, `DM Sans`, `Geist`, and `Geist Mono` (via `next/font/google`)
- **Linting:** ESLint `^10` with `eslint-config-next`

## Page Sections (`src/app/page.js`)

1. **Header** — SPB signature logo, navigation links, and `Make Donation` / `Contact Us` buttons.
2. **Hero** — Tagline (`THE JOURNEY OF A VOICE THAT LIVES ON`), full name heading, birth/remembrance dates, and 6-poster movie gallery (`movie-gallery.webp`).
3. **Beloved Fans** — Stage photograph (`hero-spb.webp`) with torn-paper top edge (`torn-paper-top.png`) and SPB's gratitude message.
4. **Chapter 1: Early Life & Beginnings** — Cream section with musical note watermarks, early-life portraits (`spb-young.webp`, `spb-early-life.webp`), and biography/foundation intro.
5. **Awards & Achievements** — Framed grayscale award photographs and highlights (`6 National Awards`, `54 Years of Musical Journey`, `40,000+ Songs Albums`).
6. **Foundation / Legacy** — Foundation introduction, CTA buttons, and 5-photo legacy strip (`legacy-1.webp` – `legacy-5.webp`).
7. **Upcoming Events** — Musical note watermarks, event schedule rows (`A Musical Tribute`, `Educational Support Programme`, `Community Health Camp`), and bottom torn-paper edge (`torn-paper-bottom.png`).
8. **Membership** — Tinted SPB background (`membership-bg.jpg`), top/bottom torn-paper edges, and `Become a Member` CTA.
9. **Footer** — 5-column navigation/logo layout, copyright notice, social links, and `Go To Top` anchor.

## Getting Started

Install dependencies (if not already installed):

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server after building |
| `npm run lint` | Runs ESLint across the project |

## Project Structure

```text
spb-website/
├── public/
│   └── images/          # Website photos, frames, logo, and torn-paper assets
├── src/
│   └── app/
│       ├── globals.css  # Global styles and Tailwind CSS import
│       ├── layout.js    # Root layout, metadata, and Google Font setup
│       └── page.js      # Main landing page
├── next.config.mjs      # Next.js configuration
└── package.json         # Project dependencies and scripts
```
