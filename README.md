# Portfolio

A dark, terminal-style portfolio site for a robotics / software engineer.
Plain HTML, CSS and JavaScript: no build step, no dependencies.

## Edit your content

Open `js/data.js`. Every name, project, skill and job on the page is generated
from that one file. All of it is **sample content**: replace everything,
including the `[X]`, `[Y]` and `[N]` placeholders, before you publish.

## Run it locally

- In VS Code, install the recommended **Live Server** extension, right-click
  `index.html`, and choose **Open with Live Server**.
- Or just double-click `index.html`; it also works straight from disk.

## Put it on GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the site on every push to
`main`. One-time setup: in the repo on GitHub, go to
**Settings > Pages > Build and deployment > Source** and choose
**GitHub Actions**. The site appears at
`https://<your-username>.github.io/<repo-name>/` after the first run.

## Structure

```
index.html        page structure
css/style.css     all styling
js/data.js        your content (edit this)
js/main.js        rendering and the terminal
```
