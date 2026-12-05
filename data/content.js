const S = window.SITE;

/* Text content for the pages. Edit the words here; no HTML needed. */
window.CONTENT = {
  home: {
    slides: [
      { image: "assets/img/gate-front.webp", kicker: S.stats.classes, title: S.name, text: S.tagline, primary: { label: "Admissions open", href: "admissions.html" }, secondary: { label: "Visit us", href: "contact.html" } },
      { image: "assets/img/gallery/principal-girls.webp", kicker: "Taleem bhi, Tarbiyat bhi", title: "Knowledge with good character", text: "Every child learns good manners, honesty and faith together with the school subjects.", primary: { label: "About our school", href: "about.html" }, secondary: { label: "See our gallery", href: "gallery.html" } },
      { image: "assets/img/gallery/corridor-1.webp", kicker: "English and Urdu medium", title: "A safe and caring campus", text: "A peaceful, disciplined place where every child feels secure and valued.", primary: { label: "Our academics", href: "academics.html" }, secondary: { label: "Contact us", href: "contact.html" } },
    ],
    highlights: [
      { icon: "bi-person-heart", title: "Individual attention", text: "We respect the needs of every child and help each one succeed." },
      { icon: "bi-translate", title: "English and Urdu medium", text: "Parents can choose the medium that suits their child best." },
      { icon: "bi-people-fill", title: "35+ dedicated teachers", text: "A caring teaching team guiding about 2,500 students." },
      { icon: "bi-shield-check", title: "Safe and disciplined", text: "A peaceful school environment with good manners and discipline." },
      { icon: "bi-moon-stars-fill", title: "Faith and character", text: "Honesty, respect and Islamic values are part of every school day." },
      { icon: "bi-clipboard2-check-fill", title: "Simple admission", text: "A short process with only four documents. We are happy to guide you." },
    ],
  },

  values: [
    { icon: "bi-heart-fill", title: "Love for Allah (SWT)", text: "Every day begins with faith, love and gratitude." },
    { icon: "bi-moon-stars-fill", title: "Love for the Prophet (SAW)", text: "Following his example in character and conduct." },
    { icon: "bi-chat-heart-fill", title: "Say Salam", text: "Greeting everyone with peace and a smile." },
    { icon: "bi-patch-check-fill", title: "Say the truth", text: "Honesty in every word and every action." },
    { icon: "bi-droplet-fill", title: "Cleanliness", text: "A clean mind, a clean body and a clean school." },
    { icon: "bi-emoji-smile-fill", title: "Act with humility", text: "Success with modesty and good manners." },
    { icon: "bi-gift-fill", title: "Show Ihsan", text: "Generosity and kindness towards others." },
    { icon: "bi-shield-check", title: "Self respect", text: "Confidence, with respect for oneself and others." },
  ],

  about: {
    story: [
      `Al-Nasr School System was founded in ${S.established} in Rajanpur. Today about ${S.stats.students.toLocaleString("en-US")} students and more than ${S.stats.teachers} teachers are part of our school family, from ${S.stats.classes}.`,
      "We believe a school should build character as much as it builds knowledge. At Al-Nasr every child learns good manners, honesty, respect and faith together with the school subjects. Taleem bhi, Tarbiyat bhi.",
      `Under the guidance of our principal, ${S.principal.name}, we aim to give every child quality education, individual attention and opportunities to succeed.`,
    ],
    vision: "Guiding the new generation to the straight path.",
    mission:
      "Al-Nasr School System recognizes that each child is an individual, that all children are creative, and that all children need to succeed. We respect the individual needs of every child in a caring, safe, peaceful, disciplined and intellectually challenging environment. We help our students grow into young people with active and creative minds, a sense of understanding, compassion for others, and the courage to act on their beliefs.",
    areas: [
      { icon: "bi-moon-stars-fill", title: "Spiritual", text: "Faith, prayer and a close bond with Allah." },
      { icon: "bi-compass", title: "Moral", text: "Right and wrong, honesty and good character." },
      { icon: "bi-lightbulb-fill", title: "Intellectual", text: "Curious minds that think, question and understand." },
      { icon: "bi-people-fill", title: "Social", text: "Respect, teamwork and care for others." },
      { icon: "bi-heart-pulse-fill", title: "Emotional", text: "Confidence, kindness and a calm heart." },
      { icon: "bi-activity", title: "Physical", text: "Health, cleanliness and an active body." },
    ],
  },

  academics: {
    medium: "English and Urdu",
    levels: [
      { icon: "bi-balloon-heart-fill", title: "Early years", classes: "Playgroup, Nursery and Prep", text: "A gentle start with play, language, good habits and first lessons." },
      { icon: "bi-book-fill", title: "Primary", classes: "Class 1 to Class 5", text: "Strong basics in reading, writing and numbers, with good manners and values." },
      { icon: "bi-mortarboard-fill", title: "Middle", classes: "Class 6 to Class 8", text: "Deeper subjects and growing confidence, preparing students for secondary school." },
    ],
    subjects: ["English", "Urdu", "Mathematics", "General Science", "Social Studies", "Islamiat", "Computer", "Drawing"],
    approach: [
      { icon: "bi-person-heart", title: "Individual attention", text: "Every child is different, and we respect each child's needs." },
      { icon: "bi-shield-check", title: "Safe and caring", text: "A peaceful, disciplined place where children feel secure." },
      { icon: "bi-stars", title: "Character first", text: "Good manners, honesty and faith are taught along with the lessons." },
    ],
    mediums: [
      { icon: "bi-alphabet-uppercase", title: "English medium", text: "Lessons and books in English, helping children speak and write with confidence." },
      { icon: "bi-book-half", title: "Urdu medium", text: "Lessons and books in Urdu, building strong understanding in our national language." },
    ],
  },

  admissions: {
    classes: ["Playgroup", "Nursery", "Prep", "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8"],
    mediums: ["English medium", "Urdu medium", "Not sure yet"],
    steps: [
      { title: "Contact us", text: "Call, send a WhatsApp message, send the form on this page, or visit the school office." },
      { title: "Submit documents", text: "Bring the documents listed below to the school office." },
      { title: "Start school", text: "Once the admission is confirmed, your child joins the class." },
    ],
    documents: [
      "Copy of parent's ID card (CNIC)",
      "Student's B-Form",
      "Previous class result card (for students coming from another class or school)",
      "Two passport-size photos of the student",
    ],
  },

  contact: {
    topics: ["General enquiry", "Admission", "Fee details", "Suggestion or feedback", "Other"],
  },

  faq: [
    { q: "Which classes does the school offer?", a: `We offer ${S.stats.classes} (Playgroup, Nursery, Prep and Class 1 to Class 8).` },
    { q: "Which medium of teaching is available?", a: "Both English and Urdu medium are available." },
    { q: "How can I get admission for my child?", a: "Contact the school by phone, WhatsApp or the admission form on our website, then bring the required documents to the school office. Please see the Admissions page for the full steps." },
    { q: "Which documents are required for admission?", a: "A copy of the parent's ID card (CNIC), the student's B-Form, the previous class result card (for students coming from another class or school) and two passport-size photos of the student." },
    { q: "What are the school timings?", a: `${S.timings.map((t) => `${t.days}: ${t.time}`).join(". ")}.` },
    { q: "How can I find out the fee details?", a: "Fee details are not shown on the website. Please contact the school office by phone or WhatsApp and we will be happy to help you." },
    { q: "Where is the school located?", a: `${S.contact.address}. You can find the exact location and directions on our Contact page.` },
    { q: "Can I visit the school before applying?", a: "Yes, parents are welcome to visit the school office during school timings. We suggest calling us first so that we can guide you." },
  ],
};
