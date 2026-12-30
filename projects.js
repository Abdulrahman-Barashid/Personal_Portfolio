/* =========================================================
   projects.js - builds the project cards from PROJECTS
   (the list lives in projects-data.js)

   Structure:
     el()              tiny helper to create elements safely
     buildMedia()      image area (+ slider when 2+ images)
     buildTeam()       team member chips
     buildCard()       assembles one full card
     renderProjects()  puts every card into #projects-grid

   Debug tip: open the browser console (F12). Any problem with the
   data or the page is logged here with the prefix [projects].
   ========================================================= */

const LONG_TEXT_LIMIT = 220; // descriptions longer than this get "Read more"

/** Create an element: el("div", "class-name", "text") */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** Image area. One image = static, 2+ images = slider with arrows. */
function buildMedia(project) {
  const media = el("div", "project-media");
  const images = project.images || [];

  if (images.length === 0) {
    console.warn(`[projects] "${project.title}" has no images`);
    return media;
  }

  const imgNodes = images.map((image, i) => {
    const img = el("img", i === 0 ? "is-active" : "");
    img.src = image.src;
    img.alt = image.alt || project.title;
    img.loading = "lazy";
    img.addEventListener("error", () =>
      console.warn(`[projects] Image not found: ${image.src}`)
    );
    media.appendChild(img);
    return img;
  });

  if (images.length < 2) return media;

  // ----- slider controls -----
  let current = 0;
  const prev = el("button", "slider-btn prev", "\u2039");
  const next = el("button", "slider-btn next", "\u203A");
  const counter = el("span", "slider-count", `1 / ${images.length}`);
  prev.type = next.type = "button";
  prev.setAttribute("aria-label", "Previous image");
  next.setAttribute("aria-label", "Next image");

  function show(index) {
    current = (index + images.length) % images.length; // wraps around
    imgNodes.forEach((img, i) => img.classList.toggle("is-active", i === current));
    counter.textContent = `${current + 1} / ${images.length}`;
  }

  prev.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  media.append(prev, next, counter);

  return media;
}

/** "Team" heading + one chip per member. */
function buildTeam(team) {
  const wrap = el("div", "project-team");
  wrap.appendChild(el("h4", "", "Team"));
  const list = el("div", "chip-list");
  team.forEach((name) => list.appendChild(el("span", "chip", name)));
  wrap.appendChild(list);
  return wrap;
}

/** Assemble one card. */
function buildCard(project, index) {
  const card = el("article", "project-card reveal");
  card.style.setProperty("--i", index % 6); // small stagger on the fade-in

  const body = el("div", "project-body");
  body.appendChild(el("p", "project-category", project.category));
  body.appendChild(el("h2", "project-title", project.title));

  // Description (+ "Read more" for long text)
  const description = el("p", "project-description", project.description);
  body.appendChild(description);

  if (project.description.length > LONG_TEXT_LIMIT) {
    description.classList.add("is-clamped");
    const toggle = el("button", "read-more", "Read more");
    toggle.type = "button";
    toggle.addEventListener("click", () => {
      const collapsed = description.classList.toggle("is-clamped");
      toggle.textContent = collapsed ? "Read more" : "Show less";
    });
    body.appendChild(toggle);
  }

  if (project.team && project.team.length) {
    body.appendChild(buildTeam(project.team));
  }

  // Source-code button only when a link exists
  if (project.link) {
    const footer = el("div", "project-footer");
    const link = el("a", "btn btn-secondary btn-small");
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.innerHTML = '<i class="fa-brands fa-github"></i> Source Code';
    footer.appendChild(link);
    body.appendChild(footer);
  }

  card.append(buildMedia(project), body);
  return card;
}

/** Show a visible message on the page (and in the console) when something is wrong. */
function showError(grid, message) {
  console.error("[projects] " + message);
  if (grid) grid.appendChild(el("p", "load-error", message));
}

/** Put every card into the page. */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) {
    console.error('[projects] Missing <div id="projects-grid"> in projects.html');
    return;
  }
  if (typeof PROJECTS === "undefined") {
    showError(grid, "Projects could not be loaded: projects-data.js is missing or is not loaded before projects.js.");
    return;
  }
  if (!Array.isArray(PROJECTS) || PROJECTS.length === 0) {
    showError(grid, "Projects could not be loaded: the PROJECTS list in projects-data.js is empty.");
    return;
  }

  PROJECTS.forEach((project, index) => grid.appendChild(buildCard(project, index)));
  console.info(`[projects] Rendered ${PROJECTS.length} projects`);

  if (window.initReveal) window.initReveal(grid); // start fade-in for new cards
}

document.addEventListener("DOMContentLoaded", renderProjects);