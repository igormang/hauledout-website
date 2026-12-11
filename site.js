(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- telefoni menüü ---------- */
  const menuBtn = document.querySelector(".menu-btn"), links = document.getElementById("nav-links");
  const setMenu = (open) => { links.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", String(open)); };
  menuBtn.addEventListener("click", () => { const o = menuBtn.getAttribute("aria-expanded") !== "true"; setMenu(o); if (o) setLang(false); });
  links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && links.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });
  document.addEventListener("click", (e) => { if (links.classList.contains("open") && !e.target.closest("nav")) setMenu(false); });

  /* ---------- keelevalik ---------- */
  const langBtn = document.querySelector(".lang-btn"), langList = document.getElementById("lang-list");
  const setLang = (open) => { langList.hidden = !open; langBtn.setAttribute("aria-expanded", String(open)); };
  langBtn.addEventListener("click", (e) => { e.stopPropagation(); setLang(langList.hidden); if (!langList.hidden) setMenu(false); });
  langList.addEventListener("click", (e) => {
    const a = e.target.closest("a[hreflang]");
    if (a) try { localStorage.setItem("lang", a.hreflang); } catch (_) {}
  });
  document.addEventListener("click", (e) => { if (!langList.hidden && !e.target.closest(".lang")) setLang(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !langList.hidden) { setLang(false); langBtn.focus(); } });

  /* ---------- ilmumine kerimisel ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- enne / pärast liugur ---------- */
  document.querySelectorAll("[data-ba]").forEach((ba) => {
    const range = ba.querySelector(".ba-range");
    const set = (v) => ba.style.setProperty("--pos", v + "%");
    range.addEventListener("input", () => set(range.value));

    // Üks kord nähtavale tulles näitab liugur ise, mis toimub: pärast → enne → keskele
    if (!reduce) {
      const intro = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        intro.disconnect();
        const keys = [[0, 50], [700, 82], [1500, 18], [2300, 50]];
        const t0 = performance.now();
        const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
        let stopped = false;
        const stop = () => { stopped = true; };
        range.addEventListener("pointerdown", stop, { once: true });
        range.addEventListener("keydown", stop, { once: true });
        (function step(now) {
          if (stopped) return;
          const t = now - t0;
          let i = keys.findIndex(([kt]) => kt > t);
          if (i === -1) { set(50); range.value = 50; return; }
          const [ta, va] = keys[i - 1], [tb, vb] = keys[i];
          const v = va + (vb - va) * ease((t - ta) / (tb - ta));
          set(v.toFixed(2)); range.value = v;
          requestAnimationFrame(step);
        })(t0);
      }, { threshold: 0.6 });
      intro.observe(ba);
    }

    // vahelehed (Salong / Kambüüs / Elektrikilp)
    const tabs = ba.parentElement.querySelectorAll(".ba-tabs button");
    const before = ba.querySelector(".ba-before"), after = ba.querySelector(".ba-after");
    tabs.forEach((b) => b.addEventListener("click", () => {
      if (b.getAttribute("aria-selected") === "true") return;
      tabs.forEach((x) => x.setAttribute("aria-selected", String(x === b)));
      [before, after].forEach((im) => (im.style.opacity = 0));
      const nb = new Image(), na = new Image();
      nb.src = b.dataset.before; na.src = b.dataset.after;
      Promise.all([nb.decode().catch(() => {}), na.decode().catch(() => {})]).then(() => {
        before.src = nb.src; after.src = na.src;
        before.style.objectPosition = b.dataset.posBefore; after.style.objectPosition = b.dataset.posAfter;
        set(50); range.value = 50;
        requestAnimationFrame(() => [before, after].forEach((im) => (im.style.opacity = 1)));
      });
    }));
  });

  /* ---------- pildiriba nooled (telefonis ja tahvlis) ---------- */
  document.querySelectorAll(".story").forEach((list) => {
    const nav = list.nextElementSibling;
    if (!nav || !nav.classList.contains("story-nav")) return;
    const prev = nav.querySelector(".sn-prev"), next = nav.querySelector(".sn-next");
    const step = () => (list.querySelector("li")?.getBoundingClientRect().width || 200) + 12;
    const update = () => {
      prev.disabled = list.scrollLeft < 4;
      next.disabled = list.scrollLeft + list.clientWidth > list.scrollWidth - 4;
    };
    prev.addEventListener("click", () => list.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }));
    next.addEventListener("click", () => list.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }));
    list.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  });

  /* ---------- videod mängivad ainult siis, kui on nähtaval ---------- */
  const vio = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.src && v.dataset.src) v.src = v.dataset.src;
      if (!reduce) v.play().catch(() => {});
    } else v.pause();
  }), { threshold: 0.35 });
  document.querySelectorAll("video[data-src]").forEach((v) => vio.observe(v));
})();
