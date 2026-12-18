/* =====================================================
   SHARED LAYOUT
   Header and footer are defined once here and used on every page as
   <site-header></site-header> and <site-footer></site-footer>.

   Load this file in <head> WITHOUT defer/async:
       <script src="js/layout.js"></script>
   The browser then waits for it before reading the page body, so the
   header and footer are part of the very first paint (no pop-in).
===================================================== */

/* Site root, worked out from where this script lives (js/ is one
   level below the root). Works for pages at any depth, on GitHub Pages
   and when files are opened directly from disk. */
const SITE_ROOT = new URL("../", document.currentScript.src);

/* Navigation: add a page here and it appears on every page */
const NAV_LINKS = [
    { label: "Home",        path: "index.html" },
    { label: "Programming", path: "pages/programming.html" },
    { label: "Translation", path: "pages/translation.html" },
];

/* Contact links: used in the footer on every page */
const SOCIAL_LINKS = [
    { label: "Email",    icon: "email-icon",    href: "mailto:akranium@proton.me" },
    { label: "GitHub",   icon: "github-icon",   href: "https://github.com/Akranium" },
    { label: "LinkedIn", icon: "linkedin-icon", href: "https://www.linkedin.com/in/mustafa-emre-olmez/" },
];

function siteUrl(path) {
    return new URL(path, SITE_ROOT).href;
}

/* "/" and "/index.html" are the same page */
function samePage(url) {
    const normalize = (pathname) => pathname.replace(/\/index\.html$/, "/");
    return normalize(new URL(url).pathname) === normalize(location.pathname);
}


/* ---------- Header ----------
   A page that belongs under a nav item (a project page under
   Programming, for example) names it in the "section" attribute:
       <site-header section="pages/programming.html"></site-header>
   That nav link is then marked too (aria-current="true"). */

customElements.define("site-header", class extends HTMLElement {
    connectedCallback() {
        const section = this.getAttribute("section");

        const links = NAV_LINKS.map(({ label, path }) => {
            const href = siteUrl(path);
            let current = "";
            if (samePage(href)) current = ' aria-current="page"';
            else if (path === section) current = ' aria-current="true"';
            return `<a href="${href}"${current}>${label}</a>`;
        }).join("\n");

        this.outerHTML = `
            <header class="site-header">
                <a class="site-logo" href="${siteUrl("index.html")}">Mustafa Emre Ölmez</a>
                <nav class="main-navigation">
                    ${links}
                </nav>
            </header>`;
    }
});


/* ---------- Footer ---------- */

customElements.define("site-footer", class extends HTMLElement {
    connectedCallback() {
        const socials = SOCIAL_LINKS.map(({ label, icon, href }) => {
            /* External sites open in a new tab; email opens the mail app */
            const newTab = href.startsWith("http")
                ? ' target="_blank" rel="noopener noreferrer"'
                : "";
            return `
                <li>
                    <a href="${href}" aria-label="${label}" title="${label}"${newTab}>
                        <span class="contact-icon ${icon}" aria-hidden="true"></span>
                    </a>
                </li>`;
        }).join("");

        this.outerHTML = `
            <footer class="site-footer">
                <p class="footer-copyright">© ${new Date().getFullYear()} Akranium</p>
                <ul class="footer-social">${socials}
                </ul>
                <a class="back-to-top" href="#">Back to top <span class="back-to-top-arrow" aria-hidden="true">↑</span></a>
            </footer>`;

        hideBackToTopOnShortPages();
    }
});


/* "Back to top" is pointless on a page that fits on the screen without
   scrolling, so it is hidden there. Checked again whenever the page
   changes size (window resized, images or fonts loaded). */
function hideBackToTopOnShortPages() {
    const link = document.querySelector(".site-footer .back-to-top");

    function update() {
        const pageFits = document.documentElement.scrollHeight <= window.innerHeight + 1;
        link.classList.toggle("back-to-top-unneeded", pageFits);
    }

    new ResizeObserver(update).observe(document.body);
}
