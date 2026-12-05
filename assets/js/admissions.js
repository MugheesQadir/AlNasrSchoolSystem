(function () {
  const S = window.SITE;
  const A = window.CONTENT.admissions;
  const $ = (id) => document.getElementById(id);
  const options = (list, first) => `<option value="">${first}</option>` + list.map((c) => `<option>${c}</option>`).join("");

  $("steps").innerHTML = A.steps.map((s, i) => `<div class="step"><div class="step-num">${i + 1}</div><h3>${s.title}</h3><p>${s.text}</p></div>`).join("");
  $("documents").innerHTML = A.documents.map((d) => `<li><i class="bi bi-check-circle-fill"></i><span>${d}</span></li>`).join("");
  $("classes-list").innerHTML = A.classes.map((c) => `<span class="chip">${c}</span>`).join("");
  $("class").innerHTML = options(A.classes, "Select class");
  $("medium").innerHTML = options(A.mediums, "Select medium");
  $("faq-list").innerHTML = window.CONTENT.faq.slice(0, 5).map((f) => `<details class="faq-item"><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");

  $("fees-note").innerHTML = `
    <p><strong>Fee details:</strong> please contact the school office. We will be happy to help you.</p>
    <a class="btn btn-gold" href="${S.tel}"><i class="bi bi-telephone-fill"></i> Call us</a>
    <a class="btn btn-whatsapp" href="${S.waLink}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> WhatsApp</a>`;
})();
