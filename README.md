# Dhruv Mehta — Portfolio

Personal portfolio of Dhruv Mehta: IT Infrastructure & Systems Administration | DevOps.
Built with plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step and no paid
dependencies.

Live site: https://dhruvs-bankai.github.io/

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All page content: hero, about, skills, projects, experience, contact |
| `styles.css` | Theme tokens and all styles (dark theme, responsive layout) |
| `script.js` | Mobile menu, project card toggles, scroll reveal, active nav link |
| `assets/Dhruv_Mehta_Resume.pdf` | Resume used by the Download Resume buttons |
| `favicon.svg` | Site icon |
| `robots.txt`, `sitemap.xml` | Search engine files |

## Run locally

Open `index.html` in a browser, or run a small local server from this folder:

```sh
python -m http.server 8000
# then open http://localhost:8000
```

## Update the site

1. Edit `index.html` for text, project cards and links. Each project card has a
   `project-N-details` panel with its responsibilities and architecture diagram.
2. Edit `styles.css` to change colors, spacing or fonts. All colors are CSS variables in `:root`.
3. Replace `assets/Dhruv_Mehta_Resume.pdf` to update the downloadable resume.
4. Commit and push to the `main` branch. GitHub Pages publishes automatically in about 1 minute.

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
