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

function siteUrl(path) {
    return new URL(path, SITE_ROOT).href;
}

/* "/" and "/index.html" are the same page */
function samePage(url) {
    const normalize = (pathname) => pathname.replace(/\/index\.html$/, "/");
    return normalize(new URL(url).pathname) === normalize(location.pathname);
}


/* ---------- Header ---------- */

customElements.define("site-header", class extends HTMLElement {
    connectedCallback() {
        const links = NAV_LINKS.map(({ label, path }) => {
            const href = siteUrl(path);
            const current = samePage(href) ? ' aria-current="page"' : "";
            return `<a href="${href}"${current}>${label}</a>`;
        }).join("\n");

        this.outerHTML = `
            <header class="site-header">
                <span class="site-logo">Mustafa Emre Ölmez</span>
                <nav class="main-navigation">
                    ${links}
                </nav>
            </header>`;
    }
});


/* ---------- Footer ---------- */

customElements.define("site-footer", class extends HTMLElement {
    connectedCallback() {
        this.outerHTML = `
            <footer class="site-footer">
                <p>© ${new Date().getFullYear()} Akranium</p>
            </footer>`;
    }
});


/* ---------- Keep keyboard focus on screen ----------
   When Tab wraps from the browser's toolbar back into the page, the
   browser restores focus to the first link without scrolling to it.
   Scroll any focused element into view if it is outside the viewport. */

document.addEventListener("focusin", (event) => {
    const element = event.target;
    if (!(element instanceof Element)) return;

    const box = element.getBoundingClientRect();
    const isVisible = box.top >= 0 && box.bottom <= window.innerHeight;

    if (!isVisible) {
        element.scrollIntoView({ block: "nearest" });
    }
});
