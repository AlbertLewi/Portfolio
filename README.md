# Engineering Portfolio

Static site built with [Astro](https://astro.build) and published to GitHub Pages.

Live URL (once Pages is enabled): https://albertlewi.github.io/Portfolio/

## Run locally

Requires Node.js 22+.

```bash
npm install
npm run dev        # http://localhost:4321/Portfolio/
```

`npm run build` writes the finished site to `dist/`. `npm run preview` serves that build.

## Where things live

```
src/
  site.config.ts          ← your name, intro, email, GitHub/LinkedIn, résumé link
  content/projects/*.md   ← one Markdown file per project
  assets/projects/<slug>/ ← images for each project (auto-optimised)
  styles/global.css       ← colours, fonts, spacing (tokens at the top)
  components/             ← Header, Footer, ProjectCard
  pages/                  ← home page and the project detail template
public/                   ← files served as-is (résumé PDF, reports, videos)
```

## Add a project

1. Copy any file in `src/content/projects/` and rename it, e.g. `parachute-cfd.md`.
   The filename becomes the URL: `/projects/parachute-cfd/`.
2. Edit the front matter:

   ```yaml
   ---
   title: "Parachute CFD"
   summary: "One sentence on the problem and what you did."
   tier: standard        # featured | standard | brief
   order: 5              # lower = earlier on the page
   date: "2026"
   status: in-progress   # complete | in-progress | planned
   tags: ["CFD", "ANSYS Fluent"]
   cover: ../../assets/projects/parachute-cfd/cover.jpg
   coverAlt: "Velocity contour around the canopy"
   links:
     github: https://github.com/...
     report: reports/parachute-cfd.pdf   # file placed in /public/reports/
     video: https://youtu.be/...
   draft: false          # true hides it from the site
   ---
   ```

3. Write the page body in Markdown below the front matter. Images in the body:
   `![Caption](../../assets/projects/parachute-cfd/plot.png)`

The site rebuilds and redeploys automatically when changes reach `main`.
