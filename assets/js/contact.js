(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);

  const cards = [
    { icon: "bi-telephone-fill", label: "Call us", html: `<a href="${S.tel}">${S.contact.phone}</a>` },
    { icon: "bi-whatsapp", label: "WhatsApp", html: `<a href="${S.waLink}" target="_blank" rel="noopener">Chat with us</a>` },
    { icon: "bi-envelope-fill", label: "Email", html: `<a href="mailto:${S.contact.email}">${S.contact.email}</a>` },
    { icon: "bi-geo-alt-fill", label: "Address", html: `<span class="contact-value">${S.contact.address}</span>` },
  ];
  $("contact-cards").innerHTML = cards.map((c) => `<div class="contact-card"><div class="value-icon"><i class="bi ${c.icon}"></i></div><small>${c.label}</small>${c.html}</div>`).join("");

  $("side-card").innerHTML = `
    <h3>School timings</h3>
    <ul>${S.timings.map((t) => `<li><strong>${t.days}</strong><br>${t.time}</li>`).join("")}</ul>
    <h3>Follow us</h3>
    <a class="btn btn-gold" href="${S.social.facebook}" target="_blank" rel="noopener"><i class="bi bi-facebook"></i> Facebook</a>`;

  $("topic").innerHTML = window.CONTENT.contact.topics.map((t) => `<option>${t}</option>`).join("");
  $("faq-list").innerHTML = window.CONTENT.faq.slice(0, 5).map((f) => `<details class="faq-item"><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");
})();
