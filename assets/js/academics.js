(function () {
  const S = window.SITE;
  const A = window.CONTENT.academics;
  const $ = (id) => document.getElementById(id);
  const card = (v) => `<div class="value-card"><div class="value-icon"><i class="bi ${v.icon}"></i></div><h3>${v.title}</h3>${v.classes ? `<p class="level-classes">${v.classes}</p>` : ""}<p>${v.text}</p></div>`;

  const facts = [
    { icon: "bi-backpack-fill", label: "Classes", value: S.stats.classes },
    { icon: "bi-translate", label: "Medium", value: A.medium },
    { icon: "bi-clock-fill", label: "Timings", value: `${S.timings[0].days}, ${S.timings[0].time}` },
  ];
  $("fact-grid").innerHTML = facts.map((f) => `<div class="fact"><i class="bi ${f.icon}"></i><div><small>${f.label}</small><strong>${f.value}</strong></div></div>`).join("");
  $("levels-grid").innerHTML = A.levels.map(card).join("");
  $("mediums-grid").innerHTML = A.mediums.map((m) => `<div class="mode-card"><div class="value-icon"><i class="bi ${m.icon}"></i></div><div><h3>${m.title}</h3><p>${m.text}</p></div></div>`).join("");
  $("subjects").innerHTML = A.subjects.map((s) => `<span class="chip">${s}</span>`).join("");
  $("approach-grid").innerHTML = A.approach.map(card).join("");
  $("classes-list").innerHTML = window.CONTENT.admissions.classes.map((c) => `<span class="chip">${c}</span>`).join("");
  $("timings").innerHTML = S.timings.map((t) => `<div class="fact"><i class="bi bi-clock-fill"></i><div><small>${t.days}</small><strong>${t.time}</strong></div></div>`).join("");
})();
