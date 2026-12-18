# akranium.github.io

My personal portfolio website, hosted with **GitHub Pages**.

It is where I showcase my skills, interests and projects: a homepage, a page for each area of interest, and a page for each project.

## Live Website

[Visit My Portfolio](https://akranium.github.io/)

## Technologies

- **HTML** – Page structure and content.
- **CSS** – Styling, layout and responsive design. No frameworks.
- **JavaScript** – A few small scripts: the shared header and footer, keyboard focus scrolling and the project counts on the homepage. No libraries.
- **GitHub Pages** – Hosting. There is no build step: the files in this repository are served as they are.

## Running It Locally

Serve the folder with any local web server, for example:

```bash
python3 -m http.server
```

Then open <http://localhost:8000>.

Opening the HTML files directly from disk mostly works, but the heading font, the contact icons and the project counts on the homepage need a server.

## Website Structure

### Pages

- **Homepage** (`index.html`): an introduction, cards for each area of interest (with an automatic project count) and a contact section.
- **Skill pages** (`pages/`): one per area of interest, with a short introduction and tags, an "About This Interest" section and the project cards. Currently:
  - Programming
  - Translation
- **Project pages** (`pages/projects/`): one per project, with its tags, links (GitHub, website, Discord…) and sections such as Overview, What I Did and What I Learned.
- **404 page** (`404.html`): shown by GitHub Pages for any address that does not exist.

### Files

```
index.html             Homepage
404.html               Page not found
pages/                 Skill pages
pages/projects/        Project pages
css/base.css           Shared styles: colors, fonts, header, footer, buttons, cards, tags
css/home.css           Homepage only
css/skill.css          Skill pages only
css/project.css        Project pages only
css/404.css            404 page only
js/layout.js           Shared header and footer, navigation and contact links
js/keyboardfocus.js    Scrolls the focused link into view when using Tab
js/projectcount.js     Counts each skill's projects for the homepage cards
images/                Project images and contact icons
fonts/                 Newsreader heading font and its license
robots.txt             Lets search engines crawl the site
sitemap.xml            List of every page for search engines
favicon*, *.png, site.webmanifest   Site icons
```

The header and footer are written once, in `js/layout.js`, and appear on every page through `<site-header></site-header>` and `<site-footer></site-footer>`.

## How To

### Add a project

1. Copy an existing page in `pages/projects/` (for example `asteroids.html`) and rename it, using lowercase words joined by hyphens (`my-project.html`).
2. Change its `<title>`, description, heading, summary, tags, buttons and text sections.
3. In `<site-header section="pages/programming.html">`, name the skill page it belongs to, so that skill is highlighted in the navigation.
4. Add its image to `images/programming/` or `images/translation/`.
5. On the skill page, copy a project card (`<article class="project-card clickable-card">`) and update its image, title, description, tags and link. The tags are written on both the card and the project page, so keep them the same.
6. Add the page's address to `sitemap.xml`.

The project count on the homepage updates by itself.

### Add a skill page

1. Copy `pages/programming.html` and change its content.
2. Add it to `NAV_LINKS` at the top of `js/layout.js` so it appears in the navigation.
3. On the homepage, copy a skill card and point both its link and its `data-projects-from` attribute at the new page.
4. Add the page's address to `sitemap.xml`.

### Change the contact links

- Footer: `SOCIAL_LINKS` at the top of `js/layout.js`.
- Homepage contact section: the contact tiles in `index.html`.

### Add a CV

1. Put the PDF at `files/cv.pdf`.
2. In `index.html`, delete the word `hidden` from the "Download CV" button. A comment above it marks the spot.

### Change the colors

All colors are CSS variables at the top of `css/base.css` (`--color-…`).

## Design

The website uses a minimal, editorial style: a white background with beige panels, gold accents, and serif headings set in Newsreader.

---

## 📄 License

This project is open source and released under the MIT License. Feel free to use parts of it for your own portfolio!

The exception is the font files in `fonts/`: Newsreader is licensed under the SIL Open Font License 1.1 (see `fonts/Newsreader-OFL.txt`).
