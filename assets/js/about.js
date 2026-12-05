(function () {
  const A = window.CONTENT.about;
  const $ = (id) => document.getElementById(id);
  const card = (v) => `<div class="value-card"><div class="value-icon"><i class="bi ${v.icon}"></i></div><h3>${v.title}</h3><p>${v.text}</p></div>`;

  $("about-story").innerHTML = A.story.map((p) => `<p>${p}</p>`).join("");
  $("vision-text").textContent = A.vision;
  $("mission-text").textContent = A.mission;
  $("areas-grid").innerHTML = A.areas.map(card).join("");
  $("values-grid").innerHTML = window.CONTENT.values.map(card).join("");

  $("board-btn").addEventListener("click", () => {
    Lightbox.open([{ src: "assets/img/vision-board.webp", title: "Vision and mission board" }], 0);
  });
})();
