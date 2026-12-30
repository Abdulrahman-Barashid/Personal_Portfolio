/* =========================================================
   script.js - shared by every page
   1. Fade-in animation for elements with the .reveal class
   2. Scrolling skill rows on the home page ([data-marquee])
   3. Footer year
   ========================================================= */

/**
 * Adds .is-visible to .reveal elements when they scroll into view.
 * Exposed on window so projects.js can call it after it builds the cards.
 */
window.initReveal = function initReveal(root = document) {
  const items = root.querySelectorAll(".reveal:not(.is-visible)");

  // Older browsers: just show everything
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
};

/**
 * Turns each [data-marquee] row into a seamless horizontal loop:
 * the chips are repeated and the whole set is duplicated, then the CSS
 * animation slides the track by exactly half its width.
 */
function initMarquees() {
  const REPEATS = 3; // copies of the chips inside one group (keeps the row wider than the screen)

  document.querySelectorAll("[data-marquee]").forEach((marquee) => {
    const track = marquee.querySelector(".marquee-track");
    const chips = track ? Array.from(track.children) : [];
    if (!chips.length) {
      console.warn("[marquee] No chips found in", marquee);
      return;
    }

    const makeGroup = (hidden) => {
      const group = document.createElement("div");
      group.className = "marquee-group";
      if (hidden) group.setAttribute("aria-hidden", "true"); // duplicate: ignore for screen readers
      for (let i = 0; i < REPEATS; i++) {
        chips.forEach((chip) => group.appendChild(chip.cloneNode(true)));
      }
      return group;
    };

    track.replaceChildren(makeGroup(false), makeGroup(true));
    marquee.classList.add("is-animated");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Tells the CSS that JavaScript works (only then are .reveal elements hidden before fading in)
  document.documentElement.classList.add("js");

  window.initReveal();
  initMarquees();

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});