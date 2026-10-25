# Sunidhi Chaturvedi — AI/ML & Generative AI Portfolio

Premium single-page portfolio built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion**.

Light, editorial design: warm off-white paper, near-black type, hairline rules, and a single pine-green accent. Seven sections — Hero, About, Experience, Projects, Skills, Credentials, Contact.

## Run

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck + production build
npm run preview    # serve the production build
```

## Configure (optional)

1. **GitHub live data** — copy `.env.example` to `.env` and set your username:
   ```
   VITE_GITHUB_USERNAME=your-username
   ```
   The Open Source block inside the Projects section then fetches real repositories/stars from the public GitHub API (no keys; failures fall back gracefully).
2. **Links** — all content lives in `src/data/`. Replace `[ADD GITHUB LINK]` / `[ADD LIVE DEMO]` placeholders there.
3. **Resume** — `public/Resume.pdf` powers every "Download Resume" button.
4. **Design tokens** — the whole palette lives in `src/index.css` (`--paper-*`, `--ink-*`, `--pine-*`, `--line*`) and is mapped to Tailwind names in `tailwind.config.js`. Change `--pine-500` to re-accent the site.
5. **SEO** — set your production domain in `public/sitemap.xml` and add a `Sitemap:` line to `public/robots.txt`.

## Deploy

Static build (`dist/`) — works on Vercel, Netlify, or Render as a static site. No backend required.
