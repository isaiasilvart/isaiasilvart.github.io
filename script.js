(() => {
  /* ---------- Edit your artworks here ----------
     Put image files next to index.html and list them below.
     If a file is missing, a colored paint patch is shown instead. */
  const works = [
    { file: "obra-5.jpg", title: { pt: "Retrato de recém-nascida", en: "Newborn portrait" }, color: "#d6405a" },
    { file: "obra-3.jpg", title: { pt: "Vale e montanhas", en: "Valley and mountains" }, color: "#0f8b78" },
    { file: "obra-2.jpg", title: { pt: "Festa do primeiro aniversário", en: "First birthday party" }, color: "#2a3fa8" },
    { file: "obra-4.jpg", title: { pt: "Farol D. Maria Pia", en: "D. Maria Pia lighthouse" }, color: "#f2b61e" },
    { file: "obra-1.jpg", title: { pt: "Isaias Silva", en: "Isaias Silva" }, color: "#4a2c1d" }
  ];

  const EN = {
    nav_about:"About", nav_art:"Work", nav_path:"Path", nav_contact:"Contact",
    role:"Art teacher, painter and photographer in Praia, Cabo Verde.",
    hint:"The canvas is yours: move the mouse or your finger to paint.",
    canvas_aria:"Interactive canvas: drag to paint", clear:"Clear",
    h_about:"About",
    about1:"I teach Design, ICT and Art Workshop for the Ministry of Education in Praia. I hold a degree in Basic Education with a specialty in Arts Education from the University of Cabo Verde.",
    about2:"Outside the classroom I paint murals, acrylic and oil, draw (realistic, abstract, caricature, manga), write poetry and take photographs.",
    h_art:"Work", art_note:"Photography and art. Click a picture to see it larger.",
    m1:"Painting: mural, acrylic, oil", m2:"Drawing: realistic, abstract, caricature, manga", m3:"Poetry", m4:"Photography",
    h_work:"Experience", now:"present",
    w1:"Teacher of Design, ICT and Art Workshop", w2:"Photographer", w3:"Residential manager",
    w4:"Primary school teacher (grades 1 to 6)", w5:"Fiberglass technician", w5b:"Private sector · Praia",
    h_edu:"Education",
    e1:"Degree in Basic Education, Arts Education", e2:"Entrepreneurial Skills Facilitator (CODE)",
    e3:"Anti-Doping Education Focal Points", e4:"Music teaching training, Kodály Method",
    h_rec:"Awards and projects",
    r1:"2nd place, Fogo Coffee Painting Contest", r2:"Mentor, Coffee on Paper painting contest",
    r3:"Workshop Les Carnets de Voyage", r4:"II Urban Art Workshop, XALABAS project", r5:"Artistic mural",
    h_lang:"Languages", l0:"Cape Verdean Creole", l0l:"native", l1:"Portuguese", l2:"French", l3:"English",
    h_dig:"Tools", h_contact:"Contact",
    contact_p:"For commissions, murals, workshops or conversations about teaching art."
  };

  const root = document.documentElement;
  const nodes = [...document.querySelectorAll("[data-i18n]")];
  const pt = new Map(nodes.map(n => [n, n.textContent]));
  let lang = "pt";

  function setLang(l) {
    lang = l;
    root.lang = l;
    nodes.forEach(n => {
      const v = l === "en" ? EN[n.dataset.i18n] : pt.get(n);
      if (v == null) return;
      if (n.dataset.i18nAria !== undefined) n.setAttribute("aria-label", v); else n.textContent = v;
    });
    document.getElementById("paint").setAttribute("aria-label", l === "en" ? EN.canvas_aria : "Tela interativa: arraste para pintar");
    document.getElementById("lang").textContent = l === "en" ? "PT" : "EN";
    renderGallery();
  }
  document.getElementById("lang").addEventListener("click", () => setLang(lang === "pt" ? "en" : "pt"));

  /* ---------- Gallery ---------- */
  const gallery = document.getElementById("gallery");
  const box = document.getElementById("lightbox");
  function renderGallery() {
    gallery.innerHTML = "";
    works.forEach(w => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "work"; b.style.setProperty("--c", w.color);
      const title = w.title[lang];
      const img = new Image();
      img.alt = title; img.loading = "lazy"; img.src = w.file;
      img.onerror = () => { img.remove(); b.classList.add("empty"); };
      b.append(img);
      const s = document.createElement("span"); s.textContent = title; b.append(s);
      b.addEventListener("click", () => {
        if (b.classList.contains("empty")) return;
        box.querySelector("img").src = w.file; box.querySelector("img").alt = title;
        box.querySelector("p").textContent = title; box.hidden = false;
        document.getElementById("close").focus();
      });
      gallery.append(b);
    });
  }
  const closeBox = () => { box.hidden = true; };
  document.getElementById("close").addEventListener("click", closeBox);
  box.addEventListener("click", e => { if (e.target === box) closeBox(); });
  addEventListener("keydown", e => { if (e.key === "Escape") closeBox(); });

  /* ---------- Paint canvas ---------- */
  const cv = document.getElementById("paint"), ctx = cv.getContext("2d");
  const palette = ["#2a3fa8", "#f2b61e", "#0f8b78", "#d6405a", "#4a2c1d"];
  let color = "rainbow", drawing = false, last = null, hue = 0;

  function fit() {
    const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1;
    const snap = cv.width ? ctx.getImageData(0, 0, cv.width, cv.height) : null;
    cv.width = r.width * d; cv.height = r.height * d;
    ctx.scale(d, d); ctx.lineCap = "round"; ctx.lineJoin = "round";
    if (snap) ctx.putImageData(snap, 0, 0);
  }
  function pick() { return color === "rainbow" ? palette[(hue++ / 14 | 0) % palette.length] : color; }
  function stroke(a, b, w) {
    const c = pick();
    ctx.strokeStyle = c; ctx.globalAlpha = .85; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    /* bristle streaks */
    ctx.lineWidth = Math.max(1, w / 9); ctx.globalAlpha = .45;
    for (let i = -2; i <= 2; i++) {
      const o = i * w / 6;
      ctx.beginPath(); ctx.moveTo(a.x + o, a.y - o); ctx.lineTo(b.x + o, b.y - o); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  function move(e) {
    const p = pos(e);
    if (last) {
      const sp = Math.hypot(p.x - last.x, p.y - last.y);
      stroke(last, p, Math.max(6, Math.min(34, 40 - sp * .6)));
    }
    last = p;
  }
  cv.addEventListener("pointerdown", e => { drawing = true; last = pos(e); cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", e => { if (drawing || e.pointerType === "mouse") move(e); });
  cv.addEventListener("pointerup", () => { drawing = false; last = null; });
  cv.addEventListener("pointerleave", () => { if (!drawing) last = null; });

  document.querySelectorAll(".swatch").forEach(s => s.addEventListener("click", () => {
    color = s.dataset.c;
    document.querySelectorAll(".swatch").forEach(x => x.setAttribute("aria-pressed", x === s));
  }));
  document.querySelector('.swatch[data-c="rainbow"]').setAttribute("aria-pressed", true);
  document.getElementById("clear").addEventListener("click", () => ctx.clearRect(0, 0, cv.width, cv.height));

  /* one opening gesture: a few brush sweeps paint themselves in */
  function intro() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const w = cv.clientWidth, h = cv.clientHeight;
    const paths = [0, 1, 2, 3].map(i => ({ y: h * (.25 + i * .2), amp: 40 + i * 12, ph: i * 1.3 }));
    let t = 0;
    (function tick() {
      t += 14;
      paths.forEach(p => {
        const x1 = w * (t / 900), x0 = w * ((t - 14) / 900);
        const f = x => ({ x, y: p.y + Math.sin(x / 90 + p.ph) * p.amp });
        if (x1 <= w) stroke(f(x0), f(x1), 22);
      });
      if (t < 900) requestAnimationFrame(tick);
    })();
  }

  fit(); addEventListener("resize", fit); intro();
  document.getElementById("year").textContent = new Date().getFullYear();
  renderGallery();
})();
