/* ---------- Project counts on the home page ----------
   Each area card has an empty counter that names its skill page:
       <span class="skill-card-count" data-projects-from="pages/programming.html"></span>
   This script downloads that page, counts its project cards
   (.project-card) and writes "1 project" / "3 projects" into the counter.
   If the page can't be read (for example when the site is opened from
   disk instead of a web server), the counter simply stays empty. */

const pluralRules = new Intl.PluralRules("en");

function formatProjectCount(count) {
    const noun = pluralRules.select(count) === "one" ? "project" : "projects";
    return `${count} ${noun}`;
}

async function countProjects(pageUrl) {
    const response = await fetch(pageUrl);
    if (!response.ok) throw new Error(`${pageUrl}: HTTP ${response.status}`);

    const page = new DOMParser().parseFromString(await response.text(), "text/html");
    return page.querySelectorAll(".project-card").length;
}

document.querySelectorAll("[data-projects-from]").forEach(async (counter) => {
    try {
        const count = await countProjects(counter.dataset.projectsFrom);
        counter.textContent = formatProjectCount(count);
    } catch (error) {
        console.warn("Could not count projects:", error);
    }
});
