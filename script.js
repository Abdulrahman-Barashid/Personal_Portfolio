/* =========================================================
   script.js - shared by every page
   1. Fade-in animation for elements with the .reveal class
   2. Scrolling skill rows on the home page ([data-marquee])
   3. "Copy" buttons ([data-copy="text to copy"])
   4. Footer year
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

/**
 * Any <button data-copy="text"> copies that text to the clipboard and briefly
 * shows "Copied!". Uses the modern Clipboard API, with an older fallback.
 */
function initCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((button) => {
    const label = button.querySelector(".copy-label") || button;
    const originalText = label.textContent;
    let resetTimer;

    button.addEventListener("click", async () => {
      const text = button.dataset.copy;
      let ok = false;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          ok = true;
        }
      } catch (err) {
        console.warn("[copy] Clipboard API failed, trying fallback:", err);
      }

      if (!ok) ok = legacyCopy(text);

      label.textContent = ok ? "Copied!" : "Copy failed";
      button.classList.toggle("is-copied", ok);
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        label.textContent = originalText;
        button.classList.remove("is-copied");
      }, 2000);
    });
  });
}

/** Fallback for browsers/pages where navigator.clipboard is unavailable. */
function legacyCopy(text) {
  const box = document.createElement("textarea");
  box.value = text;
  box.setAttribute("readonly", "");
  box.style.position = "fixed";
  box.style.opacity = "0";
  document.body.appendChild(box);
  box.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (err) {
    console.error("[copy] Fallback copy failed:", err);
  }
  box.remove();
  return ok;
}

/* ---------- Contact page helpers ---------- */

/** Small message at the bottom of the screen (created on first use). */
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 5000);
}

/** Copy text to the clipboard (modern API first, old method as fallback). */
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const box = document.createElement("textarea");
  box.value = text;
  box.style.position = "fixed";
  box.style.opacity = "0";
  document.body.appendChild(box);
  box.select();
  const ok = document.execCommand("copy");
  box.remove();
  if (!ok) throw new Error("Copy failed");
}

/** Buttons with data-copy="text" copy that text and briefly show "Copied!". */
function initCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((button) => {
    const label = button.querySelector("span");
    const originalText = label ? label.textContent : "";

    button.addEventListener("click", async () => {
      try {
        await copyText(button.dataset.copy);
        button.classList.add("is-copied");
        if (label) label.textContent = "Copied!";
        setTimeout(() => {
          button.classList.remove("is-copied");
          if (label) label.textContent = originalText;
        }, 2000);
      } catch (error) {
        console.warn("[copy] Clipboard not available:", error);
        showToast("Could not copy automatically. My email is " + button.dataset.copy);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Tells the CSS that JavaScript works (only then are .reveal elements hidden before fading in)
  document.documentElement.classList.add("js");

  window.initReveal();
  initMarquees();
  initCopyButtons();
  initCopyButtons();

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});