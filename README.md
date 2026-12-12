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

### Captions, CAD renders and videos

- **Image with caption:** add the caption in quotes after the path:
  `![Alt text](../../assets/projects/my-project/photo.jpg "Caption shown under the image")`
- **CAD render or drawing as the cover** (shown whole, not cropped):
  `coverFit: contain` and `coverBg: "#ffffff"` in the front matter.
- **Looping video** (plays silently on a loop, like a GIF): put the `.mp4` in
  `public/videos/` and add this line to the write-up:
  `<video src="/videos/my-demo.mp4"></video>`
  Use `<video src="/videos/my-demo.mp4" controls></video>` for a normal player with sound.
  Phone videos are often HEVC, which some browsers can't play. Convert them to
  H.264 MP4 first (e.g. with HandBrake) and keep them short and under ~10 MB.

The site rebuilds and redeploys automatically when changes reach `main`.
