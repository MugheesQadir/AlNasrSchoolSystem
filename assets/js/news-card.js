/* Builds one news card. Used by the home page and the news page. */
window.newsCardHref = (n) => n.link || `news-detail.html?id=${encodeURIComponent(n.id)}`;
window.newsDate = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
window.newsCard = (n) => `
  <a class="news-card" href="${window.newsCardHref(n)}">
    ${n.image ? `<div class="news-img"><img src="${n.image}" alt="" loading="lazy"></div>` : ""}
    <div class="news-body">
      <div class="news-meta">
        <span class="news-tag">${n.category}</span>
        ${n.date ? `<time datetime="${n.date}">${window.newsDate(n.date)}</time>` : ""}
      </div>
      <h3>${n.title}</h3>
      <p>${n.text}</p>
      <span class="news-more">${n.linkText || "Read more"} <i class="bi bi-arrow-right"></i></span>
    </div>
  </a>`;
