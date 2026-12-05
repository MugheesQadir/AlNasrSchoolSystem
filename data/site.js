/* School details used on every page. Change a value here and the whole website updates. */
window.SITE = {
  name: "Al-Nasr School System",
  tagline: "Guiding the New Generation to the Straight Path",
  taglineUrdu: "تعلیم بھی، تربیت بھی",
  established: 2000,
  stats: { students: 2500, teachers: 35, classes: "Playgroup to 8th" },
  timings: [
    { days: "Monday to Thursday", time: "8:15 AM to 1:45 PM" },
    { days: "Friday", time: "8:15 AM to 12:30 PM" },
  ],
  contact: {
    phone: "+92 333 6442330",
    whatsapp: "923700575052",
    email: "alnasrschoolsystemrjp@gmail.com",
    address: "Wapda Road, Hakeem Colony, Rajanpur",
  },
  map: { plusCode: "487J+CMM Rajanpur", link: "https://maps.app.goo.gl/NrisDA4tTJXf4jS56" },
  social: { facebook: "https://www.facebook.com/share/1FTm6aoMeM/" },
  principal: {
    name: "Hafiz Bilal Ahmad Somroo",
    role: "Principal",
    heading: "A Vision for Excellence",
    message: "We believe that every child deserves quality education, individual attention, and opportunities to succeed. Together, we are building a future based on knowledge, integrity, and excellence.",
    photo: "assets/img/team/principal.webp",
  },

  /* Yellow bar at the top of every page. Set notice to null to hide it. */
  notice: { text: "Admissions are open from Playgroup to 8th class.", linkText: "Apply now", href: "admissions.html" },

  menu: [
    { label: "Home", href: "index.html" },
    { label: "About", href: "about.html" },
    { label: "Academics", href: "academics.html" },
    { label: "Admissions", href: "admissions.html" },
    { label: "Gallery", href: "gallery.html" },
    { label: "News", href: "news.html" },
    { label: "Contact", href: "contact.html" },
  ],
  /* Extra links shown in the footer only */
  footerLinks: [
    { label: "FAQ", href: "faq.html" },
    { label: "Privacy", href: "privacy.html" },
  ],
  /* Pages that belong to a menu item (keeps the menu item highlighted) */
  also: { "news-detail.html": "news.html", "faq.html": "admissions.html", "privacy.html": "" },
};
