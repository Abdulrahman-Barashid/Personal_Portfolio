/* =========================================================
   background.js - "Blue team" animated background

   What you see (all very subtle, behind the page content):
     - a network of monitored assets (dots) linked to each other
     - a few hub nodes (hexagons) protected by a dashed shield perimeter
     - red threats that drift in from the screen edge; when one reaches a
       hub's shield it is blocked (cyan ring + red sparks)
     - a faint SOC radar sweep in the bottom-right corner
     - the mouse acts as an "analyst": nearby assets link to the cursor

   Tune everything in CONFIG below. Console messages use [background].
   ========================================================= */
(function () {
  "use strict";

  /* ---------- CONFIG: change these to tune the look ---------- */
  const CONFIG = {
    nodesPerPixel: 1 / 12000,   // density of assets (more = busier)
    minNodes: 22,
    maxNodes: 140,
    linkDistance: 170,          // max distance (px) for a link between assets
    nodeSpeed: 0.12,            // drift speed
    hubChance: 0.14,            // share of nodes that are protected hubs
    shieldRadius: 72,           // radius (px) of a hub's shield perimeter
    threatSpeed: 1.25,          // px per frame (at 60fps)
    threatEveryMs: [2600, 5200],// random wait between threats [min, max]
    maxThreats: 3,
    mouseRadius: 170,           // cursor "inspection" radius
    radarRings: 4,
    radarSpeed: 0.0035,         // radians per frame
    // RGB strings, used as rgba(<color>, alpha)
    color: {
      node: "56, 189, 248",
      hub: "34, 211, 238",
      shield: "125, 211, 252",
      threat: "248, 113, 113",
    },
  };

  /* ---------- setup ---------- */
  const canvas = document.createElement("canvas");
  canvas.id = "bg-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    console.warn("[background] Canvas is not supported; background disabled.");
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let nodes = [];
  let threats = [];
  let rings = [];
  let sparks = [];
  let sweepAngle = Math.random() * Math.PI * 2;
  let nextThreatAt = performance.now() + 1500;
  const mouse = { x: 0, y: 0, active: false };

  const rand = (min, max) => min + Math.random() * (max - min);
  const rgba = (rgb, alpha) => `rgba(${rgb}, ${alpha})`;

  /* ---------- nodes (assets) ---------- */
  function makeNode() {
    const isHub = Math.random() < CONFIG.hubChance;
    const angle = Math.random() * Math.PI * 2;
    const speed = rand(0.3, 1) * CONFIG.nodeSpeed;
    return {
      x: rand(0, width),
      y: rand(0, height),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: isHub ? 3 : rand(1.2, 2),
      hub: isHub,
      phase: Math.random() * Math.PI * 2, // offsets the hub pulse
    };
  }

  function targetNodeCount() {
    const count = Math.round(width * height * CONFIG.nodesPerPixel);
    return Math.max(CONFIG.minNodes, Math.min(CONFIG.maxNodes, count));
  }

  /** Add or remove nodes so we match the screen size (keeps existing ones in place). */
  function adjustNodeCount() {
    const target = targetNodeCount();
    while (nodes.length < target) nodes.push(makeNode());
    if (nodes.length > target) nodes.length = target;
    if (!nodes.some((n) => n.hub)) nodes[0].hub = true; // always keep at least one hub
  }

  /* ---------- threats, rings, sparks ---------- */
  function spawnThreat() {
    const hubs = nodes.filter((n) => n.hub);
    if (!hubs.length || threats.length >= CONFIG.maxThreats) return;

    // start just outside a random screen edge
    const side = Math.floor(Math.random() * 4);
    const margin = 30;
    const start = [
      { x: rand(0, width), y: -margin },          // top
      { x: width + margin, y: rand(0, height) },  // right
      { x: rand(0, width), y: height + margin },  // bottom
      { x: -margin, y: rand(0, height) },         // left
    ][side];

    threats.push({
      x: start.x,
      y: start.y,
      target: hubs[Math.floor(Math.random() * hubs.length)],
      trail: [],
    });
  }

  function blockThreat(threat) {
    // cyan ring around the hub + red sparks where the threat was stopped
    rings.push({ node: threat.target, r: 8, max: CONFIG.shieldRadius * 1.5 });
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = rand(0.4, 1.8);
      sparks.push({ x: threat.x, y: threat.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1 });
    }
  }

  /* ---------- update (one animation step) ---------- */
  function update(dt) {
    const f = dt / 16.67; // 1 = one frame at 60fps

    // assets drift and wrap around the screen
    const pad = 30;
    nodes.forEach((n) => {
      n.x += n.vx * f;
      n.y += n.vy * f;
      if (n.x < -pad) n.x = width + pad;
      if (n.x > width + pad) n.x = -pad;
      if (n.y < -pad) n.y = height + pad;
      if (n.y > height + pad) n.y = -pad;
    });

    // threats fly toward their target hub
    for (let i = threats.length - 1; i >= 0; i--) {
      const t = threats[i];
      const dx = t.target.x - t.x;
      const dy = t.target.y - t.y;
      const dist = Math.hypot(dx, dy) || 1;

      if (dist <= CONFIG.shieldRadius * 0.55) {
        blockThreat(t);
        threats.splice(i, 1);
        continue;
      }
      t.x += (dx / dist) * CONFIG.threatSpeed * f;
      t.y += (dy / dist) * CONFIG.threatSpeed * f;
      t.trail.push({ x: t.x, y: t.y });
      if (t.trail.length > 16) t.trail.shift();
    }

    // shield rings expand and fade
    for (let i = rings.length - 1; i >= 0; i--) {
      rings[i].r += 1.3 * f;
      if (rings[i].r >= rings[i].max) rings.splice(i, 1);
    }

    // sparks fly out and fade
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx * f;
      s.y += s.vy * f;
      s.life -= 0.025 * f;
      if (s.life <= 0) sparks.splice(i, 1);
    }

    // schedule the next threat
    const now = performance.now();
    if (now >= nextThreatAt) {
      spawnThreat();
      nextThreatAt = now + rand(CONFIG.threatEveryMs[0], CONFIG.threatEveryMs[1]);
    }

    sweepAngle += CONFIG.radarSpeed * f;
  }

  /* ---------- drawing ---------- */
  function drawRadar() {
    const cx = width * 0.88;
    const cy = height * 0.9;
    const radius = Math.max(width, height) * 0.5;

    // concentric rings
    ctx.lineWidth = 1;
    for (let i = 1; i <= CONFIG.radarRings; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy, (radius / CONFIG.radarRings) * i, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(CONFIG.color.node, 0.055);
      ctx.stroke();
    }

    // sweeping beam (conic gradient - skipped on very old browsers)
    if (typeof ctx.createConicGradient === "function") {
      const beam = ctx.createConicGradient(sweepAngle, cx, cy);
      beam.addColorStop(0, rgba(CONFIG.color.node, 0));
      beam.addColorStop(0.86, rgba(CONFIG.color.node, 0));
      beam.addColorStop(1, rgba(CONFIG.color.node, 0.16));
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // leading edge of the beam
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(sweepAngle) * radius, cy + Math.sin(sweepAngle) * radius);
    ctx.strokeStyle = rgba(CONFIG.color.node, 0.12);
    ctx.stroke();
  }

  function drawLinks() {
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (d > CONFIG.linkDistance) continue;
        ctx.strokeStyle = rgba(CONFIG.color.node, (1 - d / CONFIG.linkDistance) * 0.2);
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
      }
    }

    // the cursor "inspects" nearby assets
    if (mouse.active) {
      nodes.forEach((n) => {
        const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (d > CONFIG.mouseRadius) return;
        ctx.strokeStyle = rgba(CONFIG.color.shield, (1 - d / CONFIG.mouseRadius) * 0.5);
        ctx.beginPath();
        ctx.moveTo(mouse.x, mouse.y);
        ctx.lineTo(n.x, n.y);
        ctx.stroke();
      });
    }
  }

  function hexagonPath(x, y, radius) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      const px = x + Math.cos(a) * radius;
      const py = y + Math.sin(a) * radius;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawNodes(time) {
    nodes.forEach((n) => {
      if (!n.hub) {
        ctx.fillStyle = rgba(CONFIG.color.node, 0.55);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
        return;
      }

      // dashed shield perimeter
      ctx.setLineDash([3, 7]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = rgba(CONFIG.color.shield, 0.09);
      ctx.beginPath();
      ctx.arc(n.x, n.y, CONFIG.shieldRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // pulsing hexagon + centre dot
      const pulse = 0.5 + 0.2 * Math.sin(time / 700 + n.phase);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = rgba(CONFIG.color.hub, pulse);
      hexagonPath(n.x, n.y, 9);
      ctx.stroke();
      ctx.fillStyle = rgba(CONFIG.color.hub, 0.85);
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawThreats() {
    threats.forEach((t) => {
      // fading tail
      for (let i = 1; i < t.trail.length; i++) {
        ctx.strokeStyle = rgba(CONFIG.color.threat, (i / t.trail.length) * 0.5);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(t.trail[i - 1].x, t.trail[i - 1].y);
        ctx.lineTo(t.trail[i].x, t.trail[i].y);
        ctx.stroke();
      }
      // head with soft glow
      ctx.fillStyle = rgba(CONFIG.color.threat, 0.18);
      ctx.beginPath();
      ctx.arc(t.x, t.y, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = rgba(CONFIG.color.threat, 0.9);
      ctx.beginPath();
      ctx.arc(t.x, t.y, 2.6, 0, Math.PI * 2);
      ctx.fill();
    });

    rings.forEach((ring) => {
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = rgba(CONFIG.color.shield, (1 - ring.r / ring.max) * 0.7);
      ctx.beginPath();
      ctx.arc(ring.node.x, ring.node.y, ring.r, 0, Math.PI * 2);
      ctx.stroke();
    });

    sparks.forEach((s) => {
      ctx.fillStyle = rgba(CONFIG.color.threat, s.life * 0.8);
      ctx.beginPath();
      ctx.arc(s.x, s.y, 1.4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function draw(time) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    drawRadar();
    drawLinks();
    drawNodes(time);
    drawThreats();
  }

  /* ---------- loop, resize, events ---------- */
  let lastTime = performance.now();

  function frame(now) {
    const dt = Math.min(now - lastTime, 50); // cap so a background tab doesn't cause a jump
    lastTime = now;
    update(dt);
    draw(now);
    requestAnimationFrame(frame);
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    adjustNodeCount();
    if (reducedMotion) draw(0); // static picture only
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return; // ignore touch
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  });
  document.documentElement.addEventListener("mouseleave", () => (mouse.active = false));

  resize();
  if (!reducedMotion) requestAnimationFrame(frame);
})();