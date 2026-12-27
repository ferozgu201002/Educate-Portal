const EDUCATE_CONFIG = {
  brandName: "Educate — Feroz Tantray",
  tagline: "Computer Science, Mathematics & Science",
  qualification: "Graduate",
  phoneDisplay: "+91 9858829155",
  whatsappNumber: "919858829155",
  email: "feroztantray.edu@gmail.com",
  // Paste your deployed Google Apps Script Web App /exec URL here when ready:
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbxtMbrxRVMb5dBmyvFZjZZuGY3RnS32aWCc1sIn9H0ivYDmcs2CdQnRcrVHIJ15KhN8/exec",
  // Default demo PIN for local testing before wiring Apps Script:
  demoAdminPin: "1234"
};

const STORAGE_KEY = "educate_portal_db_v1";
const BOOKMARK_KEY = "educate_bookmarks_v1";
const SESSION_KEY = "educate_admin_session_v1";

const DEFAULT_DATA = {
  notices: [
    { id: "n1", title: "New Batch Enrollment Open (Classes 6–10)", className: "All Classes", date: "2026-12-27", body: "Admissions are open for Computer Science, Mathematics, and Science batches. Demo classes available via WhatsApp." },
    { id: "n2", title: "Class 10 Board Revision & MCQ Test", className: "Class 10", date: "2026-12-28", body: "Practice Quadratic Equations MCQs and download the sample test paper from the Tests & Q&A page." }
  ],
  courses: [
    { id: "c1", title: "Computer Science Foundations & Coding", className: "Class 8", subject: "Computer Science", fee: "Monthly Batch", description: "Networking, algorithms, HTML/logic basics, and hands-on lab worksheets." },
    { id: "c2", title: "Mathematics Mastery & Problem Solving", className: "Class 10", subject: "Mathematics", fee: "Board Track", description: "Quadratic equations, trigonometry, coordinate geometry, and weekly class tests." },
    { id: "c3", title: "Science & TLM Concept Lab", className: "Class 9", subject: "Science", fee: "Concept Batch", description: "Motion, force, atoms, and visual models connecting theory to everyday life." }
  ],
  videos: [
    { id: "v1", title: "Introduction to Computer Networks (LAN vs WAN)", className: "Class 8", subject: "Computer Science", topic: "Networking", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },
    { id: "v2", title: "Solving Quadratic Equations by Factorization", className: "Class 10", subject: "Mathematics", topic: "Quadratic Equations", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" }
  ],
  materials: [
    { id: "m1", title: "Chapter 4 — Quadratic Equations Formula Sheet", className: "Class 10", subject: "Mathematics", topic: "Algebra", description: "Key identities, discriminant rules, and solved examples.", fileName: "class10-quadratics.pdf", fileUrl: "#demo-pdf-class10-quadratics", createdAt: "2026-12-27" },
    { id: "m2", title: "Motion & Graphs Revision Notes", className: "Class 9", subject: "Science", topic: "Physics", description: "Velocity-time graphs and numerical practice set.", fileName: "class9-motion.pdf", fileUrl: "#demo-pdf-class9-motion", createdAt: "2026-12-27" }
  ],
  questions: [
    { id: "q1", className: "Class 7", subject: "Computer Science", topic: "Number System", description: "Binary, decimal, and conversion practice questions.", marks: "3 Marks", question: "Convert the decimal number 25 into binary.", answer: "Divide repeatedly by 2: 25 = 11001 in binary." },
    { id: "q2", className: "Class 8", subject: "Computer Science", topic: "Networking Concepts", description: "LAN, WAN, and school network examples.", marks: "3 Marks", question: "Differentiate between LAN and WAN with one school or classroom example.", answer: "LAN covers a small area like a school computer lab with high speed; WAN spans cities or countries (such as the Internet)." },
    { id: "q3", className: "Class 8", subject: "Mathematics", topic: "Linear Equations", description: "Word problems and algebraic simplification.", marks: "4 Marks", question: "Solve for x: 3x - 7 = 14.", answer: "Add 7 to both sides: 3x = 21, so x = 7." },
    { id: "q4", className: "Class 9", subject: "Science", topic: "Motion", description: "Graphical derivation and numericals.", marks: "5 Marks", question: "Derive the first equation of motion v = u + at using a velocity-time graph.", answer: "Slope of v-t graph equals acceleration a = (v - u)/t; rearranging gives v = u + at." }
  ],
  mcqs: [
    { id: "mcq1", className: "Class 7", subject: "Computer Science", topic: "Number System", description: "Core objective questions on binary & base-10.", question: "What is the base of the binary number system?", options: ["2", "8", "10", "16"], correctIndex: 0, explanation: "Binary uses only two digits: 0 and 1." },
    { id: "mcq2", className: "Class 8", subject: "Mathematics", topic: "Linear Equations", description: "Quick equation-solving check.", question: "If 2x + 5 = 15, what is the value of x?", options: ["4", "5", "10", "7.5"], correctIndex: 1, explanation: "2x = 10, therefore x = 5." },
    { id: "mcq3", className: "Class 8", subject: "Computer Science", topic: "Hardware", description: "Primary vs secondary memory.", question: "Which component primarily stores temporary data while a program runs?", options: ["ROM", "RAM", "DVD", "Hard Disk Enclosure"], correctIndex: 1, explanation: "RAM is volatile primary memory used for active instructions and data." },
    { id: "mcq4", className: "Class 10", subject: "Mathematics", topic: "Quadratic Equations", description: "Roots and factorization objective set.", question: "If x^2 - 5x + 6 = 0, what are the roots?", options: ["1 and 6", "2 and 3", "-2 and -3", "5 and 6"], correctIndex: 1, explanation: "(x - 2)(x - 3) = 0, so x = 2 or x = 3." }
  ],
  tests: [
    {
      id: "t1",
      title: "Class Test — Algebraic Expressions",
      className: "Class 7",
      subject: "Mathematics",
      topic: "Algebraic Expressions",
      duration: "40 mins",
      maxMarks: "20",
      instructions: "Attempt all questions. Show step-by-step simplification for full marks.",
      questions: [
        { marks: "2 Marks", q: "Identify the terms and their factors in the expression: 5xy - 3x^2.", ans: "Terms: 5xy (factors: 5, x, y) and -3x^2 (factors: -3, x, x)." },
        { marks: "3 Marks", q: "Simplify the expression and find its value if x = 2: 2(x^2 + 3x) + 5 - 4x.", ans: "2x^2 + 6x + 5 - 4x = 2x^2 + 2x + 5. At x = 2: 2(4) + 2(2) + 5 = 8 + 4 + 5 = 17." },
        { marks: "5 Marks", q: "Subtract (3a - 4b + 5c) from (7a + 2b - c).", ans: "(7a + 2b - c) - (3a - 4b + 5c) = 4a + 6b - 6c." }
      ]
    },
    {
      id: "t2",
      title: "Class Test — Quadratic Equations",
      className: "Class 10",
      subject: "Mathematics",
      topic: "Quadratic Equations",
      duration: "40 mins",
      maxMarks: "20",
      instructions: "Attempt all questions. Show step-by-step factorization.",
      questions: [
        { marks: "3 Marks", q: "Find the roots of x^2 - 5x + 6 = 0 by factorization.", ans: "(x - 2)(x - 3) = 0, so x = 2 or x = 3." },
        { marks: "4 Marks", q: "Find the discriminant of 2x^2 - 4x + 3 = 0 and state the nature of its roots.", ans: "D = b^2 - 4ac = (-4)^2 - 4(2)(3) = 16 - 24 = -8 < 0, so no real roots." }
      ]
    },
    {
      id: "t3",
      title: "Weekly Lab Check — Networking Concepts",
      className: "Class 8",
      subject: "Computer Science",
      topic: "Networking Concepts",
      duration: "30 mins",
      maxMarks: "15",
      instructions: "Answer short questions with clear examples.",
      questions: [
        { marks: "3 Marks", q: "Differentiate between LAN and WAN with one example each.", ans: "LAN covers a small area like a school computer lab; WAN spans cities or countries like the Internet." },
        { marks: "2 Marks", q: "What is the role of a router in a computer network?", ans: "A router connects multiple networks and forwards data packets between them." }
      ]
    }
  ],
  gallery: [
    { id: "g1", album: "ATL & Robotics", className: "Class 8", caption: "Smart Home Automation Prototype & Wiring Demo", imageData: svgPhotoData("ATL & Robotics", "Smart Home Prototype", "#154b35", "#d9b24c"), createdAt: "2026-12-27" },
    { id: "g2", album: "Classroom", className: "Class 10", caption: "Board Exam Doubt-Clearing & Revision Session", imageData: svgPhotoData("Classroom", "Class 10 Revision", "#1b5940", "#7ce0b2"), createdAt: "2026-12-27" },
    { id: "g3", album: "TLM Models", className: "Class 7", caption: "Water Cycle Interactive Model Exhibition", imageData: svgPhotoData("TLM Models", "Water Cycle TLM", "#123b2a", "#9ce8c5"), createdAt: "2026-12-27" }
  ],
  inquiries: [],
  aboutBlocks: [
    { id: "ab1", tag: "Postgraduate Degree", title: "M.Tech in Computer Science & Engineering", body: "Specialized training in computer science fundamentals, systems thinking, and problem solving that directly informs my classroom teaching." },
    { id: "ab2", tag: "Undergraduate Degree", title: "B.E. in Computer Engineering", body: "Strong engineering foundation across programming, hardware architecture, networking, and core analytical subjects." },
    { id: "ab3", tag: "National Qualification", title: "GATE Qualified", body: "Qualified the Graduate Aptitude Test in Engineering (GATE), reflecting strong mastery of core Computer Science and Mathematics." },
    { id: "ab4", tag: "Teaching Experience", title: "8 Years of Experience", body: "Eight years of teaching and mentoring students, including 4 years at Army Goodwill Public School, Pahalgam." },
    { id: "ab5", tag: "Hands-On Learning", title: "STEM, Robotics & TLM Builds", body: "Built Arduino & Bluetooth prototypes (smart home automation, robot car), MIT App Inventor Android apps (Water Cycle TLM, PIN vault), and interactive CS models." },
    { id: "ab6", tag: "EdTech & Web", title: "Digital Portals & Automation", body: "Designed dynamic GitHub Pages portals backed by Google Sheets and Apps Script, along with school website, UDISE, and exam-tech workflows." }
  ],
  contactInfo: {
    phone: "+91 9858829155",
    email: "feroztantray.edu@gmail.com",
    location: "Anantnag, Pahalgam & Kanelwan, Jammu & Kashmir"
  }
};

function svgPhotoData(album, caption, bg, accent) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'>
    <rect width='800' height='500' fill='${bg}'/>
    <circle cx='660' cy='110' r='120' fill='${accent}' opacity='0.18'/>
    <rect x='48' y='48' width='704' height='404' rx='20' fill='none' stroke='${accent}' stroke-opacity='0.45' stroke-width='3'/>
    <text x='80' y='130' fill='${accent}' font-family='system-ui,sans-serif' font-size='26' font-weight='700'>${escapeXml(album)}</text>
    <text x='80' y='245' fill='#eef7f2' font-family='system-ui,sans-serif' font-size='44' font-weight='800'>${escapeXml(caption)}</text>
    <text x='80' y='395' fill='#b7dac9' font-family='system-ui,sans-serif' font-size='22'>Educate • Feroz Tantray</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function escapeXml(s) {
  return String(s).replace(/[<>&'"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]));
}

function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
      return structuredClone(DEFAULT_DATA);
    }
    const parsed = JSON.parse(raw);
    return { ...structuredClone(DEFAULT_DATA), ...parsed };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function resetDbToDemo() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
  return structuredClone(DEFAULT_DATA);
}

function getBookmarks() {
  try { return JSON.parse(localStorage.getItem(BOOKMARK_KEY) || "[]"); } catch { return []; }
}

function toggleBookmark(id) {
  const list = new Set(getBookmarks());
  if (list.has(id)) list.delete(id); else list.add(id);
  localStorage.setItem(BOOKMARK_KEY, JSON.stringify([...list]));
  return [...list];
}

function waLink(text) {
  return `https://wa.me/${EDUCATE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function renderChrome(activePage) {
  const db = loadDb();
  const topNotice = db.notices[0];
  const tickerHtml = "";

  const links = [
    ["index.html", "Home", "home"],
    ["courses.html", "Courses", "courses"],
    ["videos.html", "Videos", "videos"],
    ["study-material.html", "Study Material", "materials"],
    ["tests.html", "Tests & Q&A", "tests"],
    ["gallery.html", "Photo Gallery", "gallery"],
    ["enroll.html", "Enquiry & Register", "enroll"],
    ["about.html", "About & Contact", "about"],
    ["admin.html", "Admin Login", "admin"]
  ];

  const navHtml = links.map(([href, label, key]) =>
    `<a href="${href}" class="${activePage === key ? "active" : ""} ${key === "admin" ? "admin-link" : ""}">${label}</a>`
  ).join("");

  document.body.insertAdjacentHTML("afterbegin", `
    ${tickerHtml}
    <header>
      <div class="nav-wrap">
        <a class="brand" href="index.html">
          <span class="brand-mark">FT</span>
          <span>Educate</span>
        </a>
        <nav>${navHtml}</nav>
      </div>
    </header>
  `);

  document.body.insertAdjacentHTML("beforeend", `
    <footer>
      <div class="footer-wrap">
        <div>
          <strong>${esc(EDUCATE_CONFIG.brandName)}</strong> • ${esc(EDUCATE_CONFIG.tagline)}<br/>
          WhatsApp: ${esc(EDUCATE_CONFIG.phoneDisplay)} • Email: ${esc(EDUCATE_CONFIG.email)}
        </div>
        <div>
          <a href="${waLink("Hello Sir, I would like to inquire about Classes 6-10 batches.")}" target="_blank" rel="noopener">WhatsApp Inquiry</a> •
          <a href="admin.html">Admin Console</a>
        </div>
      </div>
    </footer>
  `);
}

function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

async function syncWithAppsScriptIfConfigured() {
  if (!EDUCATE_CONFIG.appsScriptUrl) return null;
  const res = await fetch(EDUCATE_CONFIG.appsScriptUrl);
  if (!res.ok) throw new Error("Failed to reach Apps Script");
  const remote = await res.json();
  if (remote && typeof remote === "object") {
    const current = loadDb();
    const merged = {
      notices: remote.notices?.length ? remote.notices : current.notices,
      courses: remote.courses?.length ? remote.courses : current.courses,
      videos: remote.videos?.length ? remote.videos : current.videos,
      materials: remote.materials?.length ? remote.materials : current.materials,
      questions: remote.questions?.length ? remote.questions : current.questions,
      mcqs: remote.mcqs?.length ? remote.mcqs : current.mcqs,
      tests: remote.tests?.length ? remote.tests : current.tests,
      gallery: remote.gallery?.length ? remote.gallery : current.gallery
    };
    saveDb(merged);
    return merged;
  }
  return null;
}

async function pushToAppsScript(payload) {
  if (!EDUCATE_CONFIG.appsScriptUrl) return { synced: false };
  const res = await fetch(EDUCATE_CONFIG.appsScriptUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
  return await res.json();
}
function renderMasterHero(activePage, pageTitle = "", pageSubtitle = "") {
  const mainEl = document.querySelector("main");
  if (!mainEl) return;

  const isHome = activePage === "home";
  const belowPillsHtml = isHome
    ? `<div class="master-pills-below"><span class="pill">Educate Portal</span></div>`
    : "";

  const heroHtml = `
    <section class="master-hero">
      <div>
        <h1>Feroz Ahmad Tantray</h1>
        <div class="hero-subtitle">Teacher &amp; Mentor • Computer Science, Mathematics &amp; Science</div>
        <p>Welcome to the student dashboard. Access batch details, video lessons, downloadable study PDFs, interactive MCQs, class tests, and the photo gallery—all managed from one Admin Login console.</p>
        <div class="btn-row">
          <a class="btn primary" href="courses.html">Browse Courses</a>
          <a class="btn" href="tests.html">Tests &amp; Q&amp;A</a>
          <a class="btn gold" href="enroll.html">Enquire &amp; Register</a>
        </div>
        ${belowPillsHtml}
      </div>
      <div class="hero-photo-stage" aria-label="Feroz Ahmad Tantray">
        <div class="hero-photo-aura" aria-hidden="true"></div>
        <div class="hero-photo-ring" aria-hidden="true"></div>
        <img src="assets/teacher-photo.png" alt="Feroz Ahmad Tantray" class="hero-photo-anim" />
      </div>
    </section>
  `;

  const bannerHtml = !isHome && pageTitle
    ? `
      <div class="page-banner" aria-current="page">
        <h2>${esc(pageTitle)}</h2>
        <span>${esc(pageSubtitle || "Educate Portal")}</span>
      </div>
    `
    : "";

  mainEl.insertAdjacentHTML("afterbegin", heroHtml + bannerHtml);
}
