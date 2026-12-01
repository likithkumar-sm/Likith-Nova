# Likith Kumar S M — Portfolio

Premium personal portfolio built with **React + Vite + Tailwind CSS + Framer Motion**.

## Quick Start

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → New Project → Import the repo.
3. Framework preset: **Vite** (auto-detected).
4. Click **Deploy**.

## Customise

All content lives in `src/data/portfolio.js`:

- Update `github` and `linkedin` URLs.
- Drop your resume PDF into `public/` and update `resumeUrl`.
- Update certification `issuer` and `date` fields.
- Add your profile photo: replace the initials avatar in `Hero.jsx` with an `<img>` tag pointing to `public/profile.jpg`.

## Stack

| Library | Version |
|---|---|
| React | 18 |
| Vite | 5 |
| Tailwind CSS | 3 |
| Framer Motion | 11 |
| react-scroll | 1.9 |
