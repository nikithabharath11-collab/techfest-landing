// The Codex of the Thirtieth: small, dependency-free interactions.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- hero sketch: gear teeth + "drawn in ink" stroke animation ---- */
  const teeth = document.querySelector(".sketch .teeth");
  if (teeth) {
    let d = "";
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2, w = 0.08;
      const p = (r, t) => `${(260 + Math.cos(t) * r).toFixed(1)} ${(260 + Math.sin(t) * r).toFixed(1)}`;
      d += `M${p(62, a - w)} L${p(76, a - w * 0.7)} L${p(76, a + w * 0.7)} L${p(62, a + w)} `;
    }
    teeth.setAttribute("d", d);
  }
  const strokes = document.querySelectorAll(".sketch .ink path, .sketch .ink circle, .sketch .ink rect, .sketch .redchalk > *");
  strokes.forEach((s, i) => {
    const len = Math.ceil(s.getTotalLength ? s.getTotalLength() : 600);
    s.style.setProperty("--len", len);
    s.style.setProperty("--delay", (i * 0.12).toFixed(2) + "s");
  });
  // once drawn, let the gear turn slowly
  if (!reduce) setTimeout(() => {
    const ink = document.querySelector(".sketch .ink");
    const gear = document.createElementNS("http://www.w3.org/2000/svg", "g");
    gear.setAttribute("class", "gear-spin");
    ink.querySelectorAll("circle[r='62'], circle[r='20'], .teeth").forEach(n => { n.style.animation = "none"; n.style.strokeDashoffset = 0; gear.append(n); });
    ink.append(gear);
  }, 4200);

  /* ---- countdown to opening day (16 Dec 2026, IST) ---- */
  const target = new Date("2026-12-16T00:00:00+05:30").getTime();
  const cd = Object.fromEntries([...document.querySelectorAll("[data-cd]")].map(n => [n.dataset.cd, n]));
  const label = document.querySelector(".cd-label");
  const pad = n => String(n).padStart(2, "0");
  function tick() {
    let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    if (s === 0) { label.textContent = "Techfest is on, right now."; }
    cd.d.textContent = pad(Math.floor(s / 86400)); s %= 86400;
    cd.h.textContent = pad(Math.floor(s / 3600)); s %= 3600;
    cd.m.textContent = pad(Math.floor(s / 60));
    cd.s.textContent = pad(s % 60);
  }
  tick(); setInterval(tick, 1000);

  /* ---- sticky nav + mobile menu ---- */
  const nav = document.getElementById("nav"), burger = document.querySelector(".burger"), menu = document.getElementById("menu");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 20), { passive: true });
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open); menu.classList.toggle("open", open);
  });
  menu.addEventListener("click", e => { if (e.target.tagName === "A") { burger.setAttribute("aria-expanded", false); menu.classList.remove("open"); } });

  /* ---- reveal on scroll + number counters ---- */
  document.querySelectorAll(".sec-head, .folio, .numbers > div, .ledger-list li, .visit-card, .visit-map, .faq details, .ca > *").forEach((n, i) => {
    n.classList.add("reveal"); n.style.transitionDelay = ((i % 6) * 70) + "ms";
  });
  const countUp = n => {
    const end = parseFloat(n.dataset.count), dec = +(n.dataset.dec || 0), t0 = performance.now(), dur = 1400;
    const step = now => {
      const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 3);
      n.textContent = (end * e).toFixed(dec);
      if (t < 1) requestAnimationFrame(step);
    };
    reduce ? (n.textContent = end.toFixed(dec)) : requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("inview");
    en.target.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(en.target);
  }), { threshold: 0.18 });
  document.querySelectorAll(".reveal").forEach(n => io.observe(n));

  /* ---- gentle 2D tilt on folio cards (pointer devices only) ---- */
  if (matchMedia("(pointer: fine)").matches && !reduce) {
    document.querySelectorAll("[data-tilt]").forEach(card => {
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-6px) rotate(${(x * 2.2).toFixed(2)}deg) skew(${(y * -1.2).toFixed(2)}deg)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }

  /* ---- day planner tabs (keyboard friendly) ---- */
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const select = tab => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", e => {
      const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (dir) { const n = tabs[(i + dir + tabs.length) % tabs.length]; select(n); n.focus(); }
    });
  });

  /* ---- mirror note: tap to flip on touch screens ---- */
  document.querySelectorAll(".mirror").forEach(m => m.addEventListener("click", () => m.classList.toggle("mirror")));
})();
