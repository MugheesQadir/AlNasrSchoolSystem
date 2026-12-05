(function () {
  const box = document.getElementById("faq-list");
  box.innerHTML = window.CONTENT.faq.map((f) => `<details class="faq-item"><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");
  const S = window.SITE;
  document.getElementById("faq-help").innerHTML = `
    <a class="btn btn-gold" href="${S.tel}"><i class="bi bi-telephone-fill"></i> Call us</a>
    <a class="btn btn-whatsapp" href="${S.waLink}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> WhatsApp</a>
    <a class="btn btn-outline-green" href="contact.html"><i class="bi bi-envelope-fill"></i> Send a message</a>`;
})();
