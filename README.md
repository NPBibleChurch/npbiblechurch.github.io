# software.npbible.church

Showcase site for the open source software built by [New Palestine Bible Church](https://www.newpalestinebiblechurch.org/). Static HTML styled with Tailwind CSS v4, deployed to GitHub Pages as the organization site (`npbiblechurch.github.io`) on the custom domain `software.npbible.church`.

## Develop

```bash
npm install
npm run dev      # copies static files and watches Tailwind
npm run serve    # in another terminal: http://localhost:4173
npm run build    # production build into dist/
```

- `src/*.html`: pages
- `src/styles.css`: Tailwind entry and NPBC brand tokens
- `public/`: images, fonts, `CNAME`, favicons (copied as-is)

Pushing to `main` builds and deploys via `.github/workflows/deploy.yml`.

## Adding a project

Copy an `<article>` block in `src/index.html`, add a screenshot to `public/img/projects/`, and update the project count in the hero.

## Brand

Colors follow the NPBC Branding Style Guide. Arcon and Avenir are licensed typefaces, so the site uses the free lookalikes Jost (headlines) and Figtree (body), with Caveat for the occasional script accent. Logo usage should follow the guide: don't alter, recolor or place it over busy imagery.

## DNS

`software` CNAME → `npbiblechurch.github.io`
