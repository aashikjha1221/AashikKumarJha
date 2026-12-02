# Aashik Kumar Jha – Portfolio

A multi-page portfolio built with plain HTML, CSS and a little JavaScript. There is no build step, no framework and no dependencies, so it runs on any free static host.

```
aashik-portfolio/
├── index.html        Home
├── about.html
├── skills.html
├── projects.html
├── education.html
├── training.html     Certifications and training
├── contact.html
├── photo.jpg         Your portrait (replace to change it)
├── 404.html          Shown for missing pages
├── style.css         Shared styles and colours
├── script.js         Theme toggle and footer year
└── .nojekyll         Tells GitHub Pages to serve files as they are
```

Upload **all** the files and keep them in the same folder, including the hidden `.nojekyll` file.

## Run it locally

Double-click `index.html`, or serve the folder:

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Host it for free

Every option below serves the same files. Pick whichever you like, or use several at once.

### GitHub Pages
1. Sign in as `aashikjha1221` and create a **public** repository named `aashikjha1221.github.io`. That gives you the clean address `https://aashikjha1221.github.io/`. Any other repository name works too, but the address becomes `https://aashikjha1221.github.io/<repo-name>/`.
2. Upload all the files in this folder, or push them with git:
   ```bash
   git init
   git add .
   git commit -m "Add portfolio"
   git branch -M main
   git remote add origin https://github.com/aashikjha1221/aashikjha1221.github.io.git
   git push -u origin main
   ```
3. Go to **Settings → Pages**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Your site appears at `https://aashikjha1221.github.io/` after a minute or two.

### Render
1. Push the repo to GitHub.
2. In Render, choose **New → Static Site** and connect the repository.
3. Leave **Build Command** empty and set **Publish Directory** to `.`
4. Click **Create Static Site**. You get a `*.onrender.com` URL.

### Netlify
Drag the project folder onto https://app.netlify.com/drop, or import the GitHub repo. No build command is needed, and the publish directory is the root.

### Vercel
Import the GitHub repo at https://vercel.com/new. Choose the **Other** framework preset and leave the build settings empty.

### Cloudflare Pages
Create a Pages project from the GitHub repo. Leave the build command empty and set the output directory to `/`.

## Customise

- Colours and fonts are CSS variables at the top of the `<style>` block in `index.html`.
- Each page is its own HTML file, so edit the text in `about.html`, `skills.html`, `projects.html`, `education.html`, `training.html` or `contact.html`.
- To add a page, copy an existing one, then add a link to it in the `<nav>` of every page.
- Add real project links as you build them, for example a GitHub repository or a live demo, as new entries in `projects.html`.
- Dark mode follows the visitor's system setting, and the Theme button overrides it.
