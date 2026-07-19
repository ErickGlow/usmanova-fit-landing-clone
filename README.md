# Usmanova Fit — Landing Page Clone (Test Assignment)

> **Note:** This is a front-end practice/test assignment — a pixel-matching recreation of an existing public landing page (`usmanovafit.gymteam.ru`), built to demonstrate layout, responsive design, and interactivity skills for a job application. It is **not** an original product and is **not affiliated with, endorsed by, or representing** the original brand or business in any way. All original marketing copy, imagery, and branding belong to their respective owners; this repo exists purely as a coding-skill demonstration.

## What it reproduces

Three sections of the original landing page:
1. **Hero** — headline, subheading, CTA button
2. **Program catalog** — grid of training program cards
3. **FAQ** — interactive accordion

## Stack

Node.js + Express (static file serving) + vanilla HTML/CSS/JS — no front-end framework, matching the lightweight nature of the original landing page.

## Running it locally

```bash
npm install
npm start
```

Then open **http://localhost:3000**.

Or skip the server entirely and open `public/index.html` directly in a browser.

## What's interactive

- Hero CTA smooth-scrolls down to the program catalog
- Program cards lift on hover
- FAQ accordion (one question open at a time)
- Fully responsive: 3-column card grid → 2 → 1 on mobile
