/* Admission and contact forms. No server needed: the message opens in WhatsApp or the email app.
   To change a message, edit the TEMPLATES below. */
(function () {
  const S = window.SITE;
  const SIGN = `Sent from the ${S.name} website`;

  /* rows: [label shown in the message, field id] */
  const TEMPLATES = {
    admission: {
      subject: (v) => `Admission Enquiry: ${v.child} (${v.class})`,
      intro: `Assalam o Alaikum,\n\nI would like to enquire about admission at ${S.name}, Rajanpur. My details are below.`,
      title: "ADMISSION ENQUIRY",
      rows: [["Student's name", "child"], ["Class applying for", "class"], ["Medium", "medium"], ["Previous school", "previous"], ["Parent's name", "parent"], ["Phone number", "phone"], ["Email", "email"], ["Additional notes", "notes"]],
      outro: "Kindly guide me about the admission process and the required documents.\n\nJazakAllah Khair.",
    },
    contact: {
      subject: (v) => `${v.topic}: message from ${v.name}`,
      intro: `Assalam o Alaikum,\n\nI would like to contact ${S.name}.`,
      title: "MESSAGE",
      rows: [["Name", "name"], ["Phone number", "phone"], ["Email", "email"], ["Subject", "topic"], ["Message", "message"]],
      outro: "I look forward to your reply.\n\nJazakAllah Khair.",
    },
  };

  function values(form) {
    const v = {};
    form.querySelectorAll("input, select, textarea").forEach((el) => (v[el.id] = el.value.trim()));
    return v;
  }

  function build(type, v, forWhatsApp) {
    const t = TEMPLATES[type];
    const bold = (s) => (forWhatsApp ? `*${s}*` : s);
    const lines = t.rows.filter(([, id]) => v[id]).map(([label, id]) => `${bold(label)}: ${v[id]}`);
    return [t.intro, "", bold(t.title), ...lines, "", t.outro, "", forWhatsApp ? `_${SIGN}_` : SIGN].join("\n");
  }

  function setError(field, message) {
    field.classList.toggle("has-error", !!message);
    let note = field.querySelector(".field-error");
    if (message && !note) {
      note = document.createElement("small");
      note.className = "field-error";
      field.appendChild(note);
    }
    if (note) note.textContent = message || "";
    if (!message && note) note.remove();
  }

  function validate(form) {
    let firstBad = null;
    form.querySelectorAll(".field").forEach((field) => {
      const el = field.querySelector("input, select, textarea");
      if (!el) return;
      let msg = "";
      const val = el.value.trim();
      if (el.required && !val) msg = "This field is required.";
      else if (el.type === "tel" && val && (val.replace(/\D/g, "").length < 10 || val.replace(/\D/g, "").length > 13)) msg = "Please enter a correct phone number.";
      else if (el.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) msg = "Please enter a correct email address.";
      setError(field, msg);
      if (msg && !firstBad) firstBad = el;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  function init(form) {
    const type = form.dataset.form;
    form.addEventListener("input", (e) => {
      const field = e.target.closest(".field");
      if (field && field.classList.contains("has-error")) setError(field, "");
    });

    form.addEventListener("submit", (e) => e.preventDefault());

    form.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-via]");
      if (!btn) return;
      if (!validate(form)) return;
      const v = values(form);
      const way = btn.dataset.via;

      if (way === "whatsapp") {
        window.open(S.waUrl(build(type, v, true)), "_blank", "noopener");
        toast("WhatsApp is opening. Please press Send there to finish.", "bi-whatsapp");
      } else if (way === "email") {
        const url = `mailto:${S.contact.email}?subject=${encodeURIComponent(TEMPLATES[type].subject(v))}&body=${encodeURIComponent(build(type, v, false))}`;
        location.href = url;
        toast(`Your email app is opening. If nothing opens, use Copy and email us at ${S.contact.email}`, "bi-envelope-check-fill");
      } else if (way === "gmail") {
        const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(S.contact.email)}&su=${encodeURIComponent(TEMPLATES[type].subject(v))}&body=${encodeURIComponent(build(type, v, false))}`;
        window.open(url, "_blank", "noopener");
      } else if (way === "copy") {
        const text = build(type, v, false);
        (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(
          () => toast("Message copied. You can paste it anywhere."),
          () => toast("Could not copy. Please use WhatsApp or Email.", "bi-exclamation-circle-fill")
        );
      }
    });
  }

  document.querySelectorAll("form[data-form]").forEach(init);
  window.Forms = { build: (type, v, wa) => build(type, v, wa) };
})();
