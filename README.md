# Kashan Irfan — Portfolio

A static, dependency-free portfolio site (HTML/CSS/JS) showcasing AI creative work and web development builds.

## Structure
```
index.html
assets/
  css/style.css
  js/main.js
  img/
    hero-kashan.jpeg
    portfolio/            (thumbnails, product photos, influencer campaign)
```

## Run locally
Just open `index.html` in a browser, or serve it:
```bash
npx serve .
```

## Deploy to Vercel

**Option A — Vercel CLI**
```bash
npm i -g vercel
vercel
```
Follow the prompts (framework: "Other" / static). That's it — no build step required.

**Option B — Vercel dashboard**
1. Push this folder to a GitHub repo.
2. Go to vercel.com → Add New Project → Import the repo.
3. Framework Preset: **Other**. Build command: none. Output directory: `.`
4. Deploy.

## Editing content
- Section copy lives directly in `index.html`.
- Colors, type and spacing are all controlled via CSS custom properties at the top of `assets/css/style.css`.
- To add a new gallery item, duplicate a `.gi` block inside `#gallery` and update the image path, alt text, title, tag, and `data-cat` filter value.
- To add a new web build card, duplicate a `.work-card` block inside `#work`.
