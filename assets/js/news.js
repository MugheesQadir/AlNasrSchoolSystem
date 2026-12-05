(function () {
  document.getElementById("news-grid").innerHTML = window.NEWS.map(window.newsCard).join("");
})();
