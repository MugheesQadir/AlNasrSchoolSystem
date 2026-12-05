(function () {
  const photos = window.GALLERY;
  const categories = ["All", ...new Set(photos.map((p) => p.category))];
  const filters = document.getElementById("gallery-filters");
  const grid = document.getElementById("gallery-grid");
  const count = document.getElementById("gallery-count");
  let visible = photos;

  /* One filter button for every category found in data/gallery.js */
  filters.innerHTML = categories
    .map((c, i) => `<button class="filter-btn${i === 0 ? " active" : ""}" data-cat="${c}">${c}</button>`)
    .join("");

  function render(category) {
    visible = category === "All" ? photos : photos.filter((p) => p.category === category);
    grid.innerHTML = visible
      .map((p, i) => `<button class="gallery-item" data-i="${i}"><img src="${p.src}" alt="${p.title}" loading="lazy"><span class="gallery-caption"><i class="bi bi-zoom-in"></i>${p.title}</span></button>`)
      .join("");
    count.textContent = `${visible.length} photo${visible.length === 1 ? "" : "s"}`;
  }

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    filters.querySelector(".active").classList.remove("active");
    btn.classList.add("active");
    render(btn.dataset.cat);
  });

  grid.addEventListener("click", (e) => {
    const item = e.target.closest(".gallery-item");
    if (item) Lightbox.open(visible, Number(item.dataset.i));
  });

  render("All");
})();
