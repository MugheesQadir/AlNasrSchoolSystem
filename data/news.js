/* To add news: add one block at the TOP of the list (newest first).
   id       : a short name with no spaces (used in the page link)
   date     : optional, example "2026-12-05"
   image    : optional
   link     : optional. If given, clicking the card opens this page instead of the news page.
   body     : the full article, one string per paragraph
   photos   : optional extra photos shown under the article */
window.NEWS = [
  {
    id: "admissions-open",
    title: "Admissions are open",
    category: "Admissions",
    text: "Admissions are open from Playgroup to 8th class. Visit the school office, call us or send a WhatsApp message.",
    image: "assets/img/gate-front.webp",
    link: "admissions.html",
    linkText: "Apply for admission",
    body: [
      "Admissions are open at Al-Nasr School System from Playgroup to 8th class, in both English and Urdu medium.",
      "Parents can visit the school office, call us, send a WhatsApp message or fill in the admission form on our website.",
    ],
  },
  {
    id: "welcome-back",
    title: "Welcome back to school",
    category: "Events",
    text: "Principal Hafiz Bilal Ahmad Somroo welcomed our students back to school.",
    image: "assets/img/gallery/principal-girls.webp",
    body: [
      "Principal Hafiz Bilal Ahmad Somroo welcomed our students back to school with warmth and good wishes.",
      "At Al-Nasr School System we believe every child deserves quality education, individual attention and opportunities to succeed. A new school year is a new chance to learn, grow and build good character.",
      "We pray that this year brings success and happiness to all our students, teachers and families.",
    ],
    photos: [
      { src: "assets/img/gallery/principal-girls.webp", title: "Principal with our students" },
      { src: "assets/img/gallery/principal-boys.webp", title: "Principal with our students" },
      { src: "assets/img/gallery/welcome-banner.webp", title: "Welcome banner" },
    ],
  },
];
