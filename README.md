# Dhruv Mehta — Portfolio

Professional portfolio of Dhruv Mehta: IT Infrastructure Engineer | Senior Systems Administrator | DevOps Engineer.
Built with plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step and no paid dependencies.

Live site: https://dhruvs-bankai.github.io/

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All page content: hero, about, skills, project case studies, experience, education, availability, contact |
| `styles.css` | Theme tokens and all styles (dark theme, responsive layout, diagram styles, 404 page) |
| `script.js` | Mobile menu, project case-study toggles, scroll reveal, active nav link |
| `404.html` | Custom "page not found" page, served automatically by GitHub Pages |
| `assets/Dhruv_Mehta_Resume.pdf` | Latest resume PDF used by every Download Resume button |
| `assets/og-image.png` | Social sharing image (1200 × 630) for Open Graph and Twitter cards |
| `favicon.svg` | Site icon |
| `robots.txt`, `sitemap.xml` | Search engine files |

## Run locally

Open `index.html` in a browser, or run a small local server from this folder:

```sh
python -m http.server 8000
# then open http://localhost:8000
```

## Update the site

1. **Resume:** replace `assets/Dhruv_Mehta_Resume.pdf` with the new PDF. Keep the same file
   name so all download buttons continue to work.
2. **Text and links:** edit `index.html`. The section order is hero, about, skills, projects,
   experience, availability, contact. Each project card has a `project-N-details` panel.
3. **Colors and spacing:** edit `styles.css`. All colors are CSS variables in `:root`.
4. **Social image:** replace `assets/og-image.png` (1200 × 630 PNG) if your headline changes.
5. Commit and push to the `main` branch. GitHub Pages publishes automatically in about 1 minute.

```sh
git add .
git commit -m "Update portfolio content"
git push
```

## How it is hosted

- Repository: https://github.com/dhruvs-bankai/dhruvs-bankai.github.io (public)
- Hosting: GitHub Pages, deployed from the `main` branch root
- Cost: ₹0 (GitHub Pages free tier, no custom domain)
- No database, no backend, no paid services
