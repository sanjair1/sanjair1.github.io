# Sanjai R — Developer Portfolio

A clean, responsive, zero-dependency portfolio website built with semantic **HTML5**, **CSS3**, and **vanilla JavaScript**, ready to publish directly on **GitHub Pages**.

## Features

- **Light & Dark Themes** — respects system preferences and persists your choice via `localStorage`.
- **Responsive Design** — optimized for desktop, tablet, and mobile viewports with a mobile navigation drawer.
- **Interactive Projects Section** — category filter (`All`, `AI & CV`, `Full-Stack`), bespoke inline SVG banners, and an accessible case-study modal.
- **Developer Profile Snapshot** — resume-accurate highlights, experience timeline, technical toolkit, education, certifications, and workshops.
- **Contact Utilities** — one-click email copy with toast confirmation and a static-safe contact form that opens a pre-filled `mailto:` draft.
- **GitHub Pages Ready** — includes `.nojekyll` and requires no build step or bundler.

## Project Structure

```text
portfolio/
├── index.html      # Semantic markup, SEO/Open Graph metadata, and sections
├── styles.css      # Design tokens, light/dark themes, responsive layout
├── script.js       # Theme toggle, filters, modal, copy-to-clipboard, form logic
├── favicon.svg     # Custom SR monogram favicon
├── .nojekyll       # Ensures GitHub Pages serves static files directly
└── README.md       # Deployment and customization guide
```

## Publish to GitHub Pages

### Option A: Root portfolio site (`https://sanjair1.github.io`)

1. Create a new public repository on GitHub named **`sanjair1.github.io`**.
2. Open a terminal inside this `portfolio/` folder and run:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/sanjair1/sanjair1.github.io.git
   git push -u origin main
   ```

3. On GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
5. Your site will be live at `https://sanjair1.github.io` in about a minute.

### Option B: Project repository (`https://sanjair1.github.io/portfolio`)

Create a public repo named `portfolio`, push the contents of this folder, and enable **Settings → Pages → `main` / `/ (root)`**.

## Quick Customization

- **Specific project repo links:** Update the GitHub URLs in `script.js` (`PROJECTS` object) and the corresponding `<a>` tags in `index.html`.
- **Downloadable Resume PDF:** Copy your resume into this folder as `resume.pdf` and uncomment the **Download Resume** button in `index.html` inside `.hero-actions`.
- **Profile info:** Update text directly in `index.html`.

## Contact

- **Email:** [sanjair285@gmail.com](mailto:sanjair285@gmail.com)
- **GitHub:** [github.com/sanjair1](https://github.com/sanjair1)
- **LinkedIn:** [linkedin.com/in/-sanjai-r](https://www.linkedin.com/in/-sanjai-r)
