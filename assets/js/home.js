(function () {
  const S = window.SITE;
  const C = window.CONTENT;
  const featured = window.GALLERY.filter((g) => g.featured);
  const card = (v) => `<div class="value-card"><div class="value-icon"><i class="bi ${v.icon}"></i></div><h3>${v.title}</h3><p>${v.text}</p></div>`;
  const $ = (id) => document.getElementById(id);

  /* ---------- Hero slideshow ---------- */
  const slides = C.home.slides;
  const hero = $("hero");
  hero.innerHTML = `
    <div class="hero-slides">${slides.map((s, i) => `<div class="hero-slide${i === 0 ? " active" : ""}" style="background-image:url('${s.image}')"></div>`).join("")}</div>
    <div class="container hero-content">${slides.map((s, i) => `
      <div class="hero-text${i === 0 ? " active" : ""}">
        <p class="hero-kicker">${s.kicker}</p>
        ${i === 0 ? `<h1>${s.title}</h1>` : `<h2 class="hero-title">${s.title}</h2>`}
        ${i === 0 ? `<p class="hero-urdu urdu">${S.taglineUrdu}</p>` : ""}
        <p class="hero-tagline">${s.text}</p>
        <a class="btn btn-gold btn-lg" href="${s.primary.href}">${s.primary.label}</a>
        <a class="btn btn-outline-light btn-lg" href="${s.secondary.href}">${s.secondary.label}</a>
      </div>`).join("")}</div>
    <button class="hero-arrow hero-prev" aria-label="Previous slide"><i class="bi bi-chevron-left"></i></button>
    <button class="hero-arrow hero-next" aria-label="Next slide"><i class="bi bi-chevron-right"></i></button>
    <div class="hero-dots">${slides.map((s, i) => `<button class="${i === 0 ? "active" : ""}" aria-label="Slide ${i + 1}"></button>`).join("")}</div>`;

  let current = 0;
  let timer;
  const slideEls = hero.querySelectorAll(".hero-slide");
  const textEls = hero.querySelectorAll(".hero-text");
  const dotEls = hero.querySelectorAll(".hero-dots button");
  function go(n) {
    current = (n + slides.length) % slides.length;
    [slideEls, textEls, dotEls].forEach((list) => list.forEach((el, i) => el.classList.toggle("active", i === current)));
  }
  function start() {
    clearInterval(timer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(() => go(current + 1), 6500);
  }
  hero.querySelector(".hero-prev").addEventListener("click", () => { go(current - 1); start(); });
  hero.querySelector(".hero-next").addEventListener("click", () => { go(current + 1); start(); });
  dotEls.forEach((d, i) => d.addEventListener("click", () => { go(i); start(); }));
  hero.addEventListener("mouseenter", () => clearInterval(timer));
  hero.addEventListener("mouseleave", start);
  start();

  /* ---------- Cards ---------- */
  $("highlights-grid").innerHTML = C.home.highlights.map(card).join("");
  $("levels-grid").innerHTML = C.academics.levels
    .map((l) => `<div class="value-card"><div class="value-icon"><i class="bi ${l.icon}"></i></div><h3>${l.title}</h3><p class="level-classes">${l.classes}</p><p>${l.text}</p><a class="card-link" href="academics.html">Learn more <i class="bi bi-arrow-right"></i></a></div>`)
    .join("");
  $("values-grid").innerHTML = C.values.map(card).join("");
  $("steps").innerHTML = C.admissions.steps.map((s, i) => `<div class="step"><div class="step-num">${i + 1}</div><h3>${s.title}</h3><p>${s.text}</p></div>`).join("");

  /* ---------- Latest news (newest 3) ---------- */
  $("news-grid").innerHTML = window.NEWS.slice(0, 3).map(window.newsCard).join("");

  /* ---------- FAQ preview ---------- */
  $("faq-list").innerHTML = C.faq.slice(0, 5).map((f) => `<details class="faq-item"><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");

  /* ---------- Gallery preview ---------- */
  const grid = $("preview-grid");
  grid.innerHTML = featured.map((g, i) => `<button class="preview-item" data-i="${i}"><img src="${g.src}" alt="${g.title}" loading="lazy"><span>${g.title}</span></button>`).join("");
  grid.addEventListener("click", (e) => {
    const item = e.target.closest(".preview-item");
    if (item) Lightbox.open(featured, Number(item.dataset.i));
  });

  /* ---------- Counting numbers ---------- */
  const data = { students: S.stats.students, teachers: S.stats.teachers, years: new Date().getFullYear() - S.established };
  const animate = (el) => {
    const target = data[el.dataset.counter];
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / 1600, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US") + (el.dataset.suffix || "");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { animate(e.target); observer.unobserve(e.target); } }),
    { threshold: 0.6 }
  );
  document.querySelectorAll("[data-counter]").forEach((el) => { el.textContent = "0"; observer.observe(el); });
})();
