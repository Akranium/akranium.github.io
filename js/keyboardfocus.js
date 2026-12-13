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
