/* Shared photo viewer: Lightbox.open(listOfPhotos, startIndex) */
window.Lightbox = (function () {
  let items = [];
  let index = 0;
  let box;

  function build() {
    box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = `
      <button class="lb-close" aria-label="Close">&times;</button>
      <button class="lb-nav lb-prev" aria-label="Previous photo">&#10094;</button>
      <figure><img alt=""><figcaption></figcaption></figure>
      <button class="lb-nav lb-next" aria-label="Next photo">&#10095;</button>`;
    document.body.appendChild(box);
    box.addEventListener("click", (e) => {
      if (e.target === box || e.target.classList.contains("lb-close")) close();
    });
    box.querySelector(".lb-prev").addEventListener("click", () => show(index - 1));
    box.querySelector(".lb-next").addEventListener("click", () => show(index + 1));
    document.addEventListener("keydown", (e) => {
      if (!box.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
  }

  function show(i) {
    index = (i + items.length) % items.length;
    const img = box.querySelector("img");
    img.src = items[index].src;
    img.alt = items[index].title;
    box.querySelector("figcaption").textContent = items[index].title;
  }

  function open(list, i) {
    if (!box) build();
    items = list;
    show(i);
    box.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function close() {
    box.classList.remove("open");
    document.body.style.overflow = "";
  }

  return { open };
})();
