(function () {
  const S = window.SITE;
  const id = new URLSearchParams(location.search).get("id");
  const list = window.NEWS;
  const i = list.findIndex((n) => n.id === id);
  const box = document.getElementById("article");

  if (i < 0) {
    document.title = "News not found | " + S.name;
    box.innerHTML = `<div class="article-missing"><h2>Sorry, we could not find this news</h2><p>The link may be wrong or the news may have been removed.</p><a class="btn btn-gold" href="news.html">Back to all news</a></div>`;
    return;
  }

  const n = list[i];
  document.title = `${n.title} | ${S.name}`;
  document.getElementById("crumb").textContent = n.title;
  const shareText = `${n.title} - ${S.name}\n${location.href}`;
  const photos = n.photos || [];

  box.innerHTML = `
    <div class="news-meta"><span class="news-tag">${n.category}</span>${n.date ? `<time datetime="${n.date}">${window.newsDate(n.date)}</time>` : ""}</div>
    <h2>${n.title}</h2>
    ${n.image ? `<img class="article-cover" src="${n.image}" alt="${n.title}">` : ""}
    <div class="article-body">${(n.body || [n.text]).map((p) => `<p>${p}</p>`).join("")}</div>
    ${photos.length ? `<div class="article-photos">${photos.map((p, k) => `<button data-i="${k}"><img src="${p.src}" alt="${p.title}" loading="lazy"></button>`).join("")}</div>` : ""}
    <div class="article-actions">
      <a class="btn btn-whatsapp" href="${S.waUrl(shareText)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> Share on WhatsApp</a>
      <a class="btn btn-outline-green" href="news.html"><i class="bi bi-arrow-left"></i> All news</a>
    </div>
    <div class="article-nav">
      ${list[i + 1] ? `<a href="${window.newsCardHref(list[i + 1])}"><small>Previous</small>${list[i + 1].title}</a>` : "<span></span>"}
      ${list[i - 1] ? `<a class="next" href="${window.newsCardHref(list[i - 1])}"><small>Next</small>${list[i - 1].title}</a>` : "<span></span>"}
    </div>`;

  box.querySelectorAll(".article-photos button").forEach((b) =>
    b.addEventListener("click", () => Lightbox.open(photos, Number(b.dataset.i)))
  );
  const cover = box.querySelector(".article-cover");
  if (cover) cover.addEventListener("click", () => Lightbox.open([{ src: n.image, title: n.title }], 0));
})();
