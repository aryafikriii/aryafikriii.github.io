# aryafikriii.github.io

Source for my portfolio at [aryafikriii.github.io](https://aryafikriii.github.io). It is a single static page: experience, publications, education, and contact.

## Stack

Next.js 16 (App Router, static export), React 19, TypeScript, and Tailwind CSS 4. The typeface is IBM Plex Sans, loaded through `next/font`.

## Run locally

Requires Node.js 20 or later.

```bash
npm install
```

```bash
npm run dev
```

The site is served at http://localhost:3000.

## Build

```bash
npm run build
```

The static site is written to `out/`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `out/` to GitHub Pages.

## Structure

```
app/layout.tsx              fonts, metadata, theme script
app/page.tsx                page content and layout
app/globals.css             color tokens for light and dark
components/ThemeToggle.tsx  light/dark switch
public/profile.jpg          portrait
```

All page content lives in the arrays at the top of `app/page.tsx`. Colors are the four tokens in `app/globals.css`.

## License

MIT
