# Yehia Elsokkary: engineering portfolio

The source of [yehias-portfolio.vercel.app](https://yehias-portfolio.vercel.app): my projects, skills, education, internships, work and events on one page.

![The top of the site](public/og-image.png)

## Built with

React, TypeScript and Vite, styled with plain CSS on top of Tailwind CSS. Hosted on Vercel: every push to `main` goes live.

## Run it

```bash
npm install
npm run dev       # development server
npm run lint      # code checks
npm run build     # production build in dist/
npm run preview   # serve that build locally
```

## Where things are

| Path | What is in it |
| --- | --- |
| `src/data/content.ts` | Projects, internships, events, links and other listed content |
| `src/components/sections/` | One file per section of the page, with its headings and intro text |
| `src/components/` | Navigation, floating buttons and shared pieces |
| `src/styles/globals.css` | All styling |
| `public/images/` | Photos and screenshots (WebP) |
| `public/resume.pdf` | The CV. The résumé buttons show only when this file exists |
| `vercel.json` | Redirects and security headers |
