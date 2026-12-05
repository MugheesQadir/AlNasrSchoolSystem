/* Shared parts on every page: notice bar, header, footer, admission band, map, helpers. */
(function () {
  const S = window.SITE;
  const file = location.pathname.split("/").pop() || "index.html";
  const page = S.also && file in S.also ? S.also[file] : file;
  const [first, ...rest] = S.name.split(" ");
  const tel = "tel:" + S.contact.phone.replace(/\s/g, "");

  /* Helpers other scripts can reuse */
  S.waUrl = (text) => `https://wa.me/${S.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  S.waLink = S.waUrl("Assalam o Alaikum, I would like some information about admission.");
  S.tel = tel;

  window.toast = function (message, icon) {
    let t = document.querySelector(".toast-note");
    if (!t) {
      t = document.createElement("div");
      t.className = "toast-note";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.innerHTML = `<i class="bi ${icon || "bi-check-circle-fill"}"></i>${message}`;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 4500);
  };

  const links = S.menu.map((m) => `<a href="${m.href}" class="${m.href === page ? "active" : ""}"${m.href === page ? ' aria-current="page"' : ""}>${m.label}</a>`).join("");

  let noticeHidden = false;
  try { noticeHidden = sessionStorage.getItem("noticeHidden") === "1"; } catch (e) {}
  const notice = S.notice && !noticeHidden
    ? `<div class="notice-bar" role="region" aria-label="Notice">${S.notice.text}<a href="${S.notice.href}">${S.notice.linkText}</a><button class="notice-close" aria-label="Close notice">&times;</button></div>`
    : "";

  const header = `${notice}
    <div class="topbar"><div class="container">
      <div>
        <span><i class="bi bi-telephone-fill"></i>${S.contact.phone}</span>
        <span class="topbar-hours"><i class="bi bi-clock-fill"></i>${S.timings[0].days}: ${S.timings[0].time}</span>
      </div>
      <div>
        <a href="mailto:${S.contact.email}" aria-label="Email"><i class="bi bi-envelope-fill"></i></a>
        <a href="${S.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
        <a href="${S.waLink}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
      </div>
    </div></div>
    <header class="site-nav"><div class="container nav-inner">
      <a class="brand" href="index.html">
        <img src="assets/img/logo.webp" width="51" height="54" alt="${S.name} logo">
        <span><strong>${first}</strong><small>${rest.join(" ")}</small></span>
      </a>
      <button class="nav-toggle" aria-label="Open menu" aria-expanded="false"><i class="bi bi-list"></i></button>
      <nav class="nav-links" aria-label="Main menu">${links}<a class="btn btn-gold" href="admissions.html">Apply now</a></nav>
    </div></header>`;

  const footer = `
    <footer class="site-footer"><div class="container"><div class="row g-4">
      <div class="col-lg-4">
        <div class="footer-logo"><img src="assets/img/logo.webp" width="52" height="56" alt=""><strong>${S.name}</strong></div>
        <p>${S.tagline}. Quality education from ${S.stats.classes} in Rajanpur, in English and Urdu medium.</p>
        <div class="footer-social">
          <a href="${S.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
          <a href="${S.waLink}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
          <a href="mailto:${S.contact.email}" aria-label="Email"><i class="bi bi-envelope-fill"></i></a>
        </div>
      </div>
      <div class="col-6 col-lg-2"><h5>Quick links</h5><ul>${S.menu.concat(S.footerLinks).map((m) => `<li><a href="${m.href}">${m.label}</a></li>`).join("")}</ul></div>
      <div class="col-6 col-lg-3"><h5>School timings</h5><ul>${S.timings.map((t) => `<li><strong>${t.days}</strong><br>${t.time}</li>`).join("")}</ul></div>
      <div class="col-lg-3"><h5>Contact</h5><ul>
        <li><i class="bi bi-geo-alt-fill"></i>${S.contact.address}</li>
        <li><i class="bi bi-telephone-fill"></i><a href="${tel}">${S.contact.phone}</a></li>
        <li><i class="bi bi-envelope-fill"></i><a href="mailto:${S.contact.email}">${S.contact.email}</a></li>
      </ul></div>
    </div></div>
    <div class="container footer-bottom">
      <span>&copy; ${new Date().getFullYear()} ${S.name}. All rights reserved.</span>
      <span>${S.footerLinks.map((m) => `<a href="${m.href}">${m.label}</a>`).join("")}</span>
    </div></footer>
    <a class="wa-float" href="${S.waLink}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><i class="bi bi-whatsapp"></i></a>`;

  const cta = `
    <section class="cta"><div class="container">
      <h2>Admissions are open</h2>
      <p>Give your child quality education and strong values. Classes: ${S.stats.classes}.</p>
      <a class="btn btn-gold btn-lg" href="admissions.html">Apply now</a>
      <a class="btn btn-outline-light btn-lg" href="${S.waLink}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> Chat on WhatsApp</a>
    </div></section>`;

  document.getElementById("site-header").innerHTML = header;
  document.getElementById("site-footer").innerHTML = footer;
  const ctaBox = document.getElementById("site-cta");
  if (ctaBox) ctaBox.innerHTML = cta;

  /* ---------- Map (any page with <div id="site-map">) ---------- */
  const mapBox = document.getElementById("site-map");
  if (mapBox) {
    const q = encodeURIComponent(S.map.plusCode);
    const embed = (sat) => `https://maps.google.com/maps?q=${q}&z=17${sat ? "&t=k" : ""}&output=embed`;
    const directions = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
    mapBox.className = "map-wrap";
    mapBox.innerHTML = `
      <iframe title="${S.name} location on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${embed(false)}"></iframe>
      <div class="map-toggle" role="group" aria-label="Map type">
        <button class="active" data-type="map">Map</button><button data-type="sat">Satellite</button>
      </div>
      <div class="map-card">
        <div class="map-card-head"><img src="assets/img/logo.webp" width="43" height="46" alt=""><div><strong>${S.name}</strong><small>Rajanpur</small></div></div>
        <div class="map-card-body">
          <ul>
            <li><i class="bi bi-geo-alt-fill"></i><span>${S.contact.address}</span></li>
            <li><i class="bi bi-telephone-fill"></i><a href="${tel}">${S.contact.phone}</a></li>
            <li><i class="bi bi-clock-fill"></i><span>${S.timings.map((t) => `<strong>${t.days}</strong>: ${t.time}`).join("<br>")}</span></li>
          </ul>
          <div class="map-btns">
            <a class="btn btn-gold" href="${directions}" target="_blank" rel="noopener"><i class="bi bi-sign-turn-right-fill"></i> Get directions</a>
            <a class="btn btn-outline-green" href="${S.map.link}" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> Open map</a>
            <button class="btn btn-outline-green" data-copy><i class="bi bi-clipboard"></i> Copy address</button>
          </div>
        </div>
      </div>`;
    const frame = mapBox.querySelector("iframe");
    mapBox.querySelector(".map-toggle").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      mapBox.querySelectorAll(".map-toggle button").forEach((x) => x.classList.toggle("active", x === b));
      frame.src = embed(b.dataset.type === "sat");
    });
    mapBox.querySelector("[data-copy]").addEventListener("click", () => {
      const text = `${S.name}, ${S.contact.address}`;
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(
        () => toast("Address copied"),
        () => toast("Please copy the address from the card", "bi-info-circle-fill")
      );
    });
  }

  /* ---------- data-site="path" sets the text, data-site-src="path" sets an image ---------- */
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : ""), S);
  document.querySelectorAll("[data-site]").forEach((el) => (el.textContent = get(el.dataset.site)));
  document.querySelectorAll("[data-site-src]").forEach((el) => (el.src = get(el.dataset.siteSrc)));

  /* ---------- Menu, notice bar, header shadow ---------- */
  const nav = document.querySelector(".nav-links");
  const toggle = document.querySelector(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  const closeBtn = document.querySelector(".notice-close");
  if (closeBtn) closeBtn.addEventListener("click", () => {
    document.querySelector(".notice-bar").remove();
    try { sessionStorage.setItem("noticeHidden", "1"); } catch (e) {}
  });
  const bar = document.querySelector(".site-nav");
  window.addEventListener("scroll", () => bar.classList.toggle("scrolled", window.scrollY > 10));

  /* ---------- Skip link and back-to-top button ---------- */
  const mainEl = document.querySelector("main");
  if (mainEl) mainEl.id = "main";
  document.body.insertAdjacentHTML("afterbegin", '<a class="skip-link" href="#main">Skip to content</a>');
  document.body.insertAdjacentHTML("beforeend", '<button class="to-top" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>');
  const toTop = document.querySelector(".to-top");
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 500));

  /* ---------- Cards fade in as they scroll into view ---------- */
  window.addEventListener("load", () => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".value-card, .fact, .step, .news-card, .contact-card, .checklist li, .vm-card, .preview-item, .section-head, .faq-item, .mode-card").forEach((el, i) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("reveal");
      el.style.animationDelay = (i % 4) * 0.08 + "s";
      io.observe(el);
    });
  });
})();
