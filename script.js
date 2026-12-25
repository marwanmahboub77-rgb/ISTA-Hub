const BRANCHES = [
  {
    code: "DD",
    name: "Développement Digital",
    level: "Technicien Spécialisé",
    modules: ["HTML / CSS / JS", "Bases de données", "Mobile / API", "Projet de synthèse"],
    desc: "برمجة مواقع الويب والتطبيقات المحمولة وإدارة قواعد البيانات."
  },
  {
    code: "ID",
    name: "Infrastructure Digitale",
    level: "Technicien Spécialisé",
    modules: ["Réseaux & Subnetting", "Systèmes Linux", "Sécurité", "Cloud"],
    desc: "إعداد الشبكات، السيرفرات، وأمن الأنظمة المعلوماتية."
  },
  {
    code: "GE",
    name: "Gestion des Entreprises",
    level: "Technicien Spécialisé",
    modules: ["Comptabilité", "Marketing", "RH", "Fiscalité"],
    desc: "تسيير المقاولات، المحاسبة، والتدبير المالي والإداري."
  },
  {
    code: "CG",
    name: "Commerce & Gestion",
    level: "Technicien",
    modules: ["Techniques de vente", "Bureautique", "Communication", "Logistique"],
    desc: "مهارات البيع، التواصل التجاري، وتدبير الزبناء."
  }
];

const TIMETABLES = {
  "DD-1": [
    { day: "الإثنين", period: "صباحاً", time: "08:30 - 11:00", module: "Algorithmique", room: "Salle 12", mode: "حضوري" },
    { day: "الإثنين", period: "صباحاً", time: "11:00 - 13:30", module: "Sites Web Statiques (HTML/CSS)", room: "Salle Info 3", mode: "حضوري" },
    { day: "الثلاثاء", period: "مساءً", time: "13:30 - 18:30", module: "JavaScript & DOM", room: "Salle Info 1", mode: "حضوري" },
    { day: "الخميس", period: "مساءً", time: "14:00 - 16:30", module: "Culture Digitale", room: "Teams / Remote", mode: "عن بُعد" }
  ],
  "DD-2": [
    { day: "الثلاثاء", period: "صباحاً/مساءً", time: "11:00 - 18:30", module: "Développement Mobile & API", room: "Salle 27", mode: "حضوري" },
    { day: "الأربعاء", period: "صباحاً", time: "08:30 - 13:30", module: "Base de données & Backend", room: "Salle 5", mode: "حضوري" },
    { day: "الخميس", period: "مساءً", time: "14:00 - 17:00", module: "Projet de Synthèse", room: "Remote", mode: "عن بُعد" },
    { day: "الجمعة", period: "مساءً", time: "15:00 - 17:30", module: "Préparation PFE / Soft Skills", room: "Remote", mode: "عن بُعد" }
  ],
  "ID-1": [
    { day: "الإثنين", period: "صباحاً", time: "08:30 - 13:30", module: "Fondamentaux des Réseaux", room: "Labo Réseau", mode: "حضوري" },
    { day: "الأربعاء", period: "مساءً", time: "13:30 - 18:30", module: "Administration Linux", room: "Salle 9", mode: "حضوري" },
    { day: "الجمعة", period: "صباحاً", time: "08:30 - 11:00", module: "Bureautique & Outils", room: "Remote", mode: "عن بُعد" }
  ],
  "ID-2": [
    { day: "الثلاثاء", period: "صباحاً", time: "08:30 - 13:30", module: "Sécurité des Systèmes", room: "Labo 2", mode: "حضوري" },
    { day: "الخميس", period: "صباحاً", time: "08:30 - 13:30", module: "Virtualisation & Cloud", room: "Labo 4", mode: "حضوري" },
    { day: "السبت", period: "صباحاً", time: "09:00 - 11:30", module: "Suivi Projet", room: "Remote", mode: "عن بُعد" }
  ],
  "GE-1": [
    { day: "الإثنين", period: "صباحاً", time: "08:30 - 13:30", module: "Comptabilité Générale", room: "Salle 14", mode: "حضوري" },
    { day: "الأربعاء", period: "صباحاً", time: "08:30 - 11:00", module: "Droit & Entreprise", room: "Salle 8", mode: "حضوري" },
    { day: "الخميس", period: "مساءً", time: "14:00 - 16:30", module: "Communication Pro", room: "Remote", mode: "عن بُعد" }
  ],
  "GE-2": [
    { day: "الثلاثاء", period: "صباحاً", time: "08:30 - 13:30", module: "Fiscalité & Paie", room: "Salle 18", mode: "حضوري" },
    { day: "الجمعة", period: "صباحاً", time: "08:30 - 11:30", module: "Contrôle de Gestion", room: "Salle 11", mode: "حضوري" }
  ]
};

const ARCHIVE_ITEMS = [
  {
    id: 1,
    title: "EFM Développement Web — HTML/CSS/JS",
    branch: "DD",
    type: "EFM",
    year: "السنة 1",
    desc: "نموذج امتحان جهوي مع تصحيح مقترح وتمارين DOM."
  },
  {
    id: 2,
    title: "EFF Application Mobile — React Native / API",
    branch: "DD",
    type: "EFF",
    year: "السنة 2",
    desc: "دراسة حالة متكاملة مع المصادقة وإدارة الحالة."
  },
  {
    id: 3,
    title: "ملخص الشبكات — Subnetting & VLAN",
    branch: "ID",
    type: "Résumé",
    year: "السنة 1",
    desc: "ورقة مراجعة سريعة قبل الامتحان."
  },
  {
    id: 4,
    title: "EFM Comptabilité Générale",
    branch: "GE",
    type: "EFM",
    year: "السنة 1",
    desc: "تمارين تطبيقية على القيود والميزانية."
  },
  {
    id: 5,
    title: "ملخص تقنيات البيع والتفاوض",
    branch: "CG",
    type: "Résumé",
    year: "السنة 1",
    desc: "نقاط مركزة حول معالجة الاعتراضات وإغلاق الصفقة."
  }
];

const PROJECT_ITEMS = [
  {
    title: "منصة تتبع حافلات محلية",
    stack: "HTML • CSS • JS • Firebase",
    desc: "خرائط تفاعلية، توقيت تقريبي، وواجهة متعددة اللغات."
  },
  {
    title: "نظام حجز مواعيد لعيادة أو ورشة",
    stack: "REST API • Auth • Dashboard",
    desc: "إدارة الطلبات، حالات الحجز، وتصدير لائحة يومية."
  },
  {
    title: "متجر إلكتروني خفيف للمنتجات الرقمية",
    stack: "Frontend • JSON • Admin View",
    desc: "سلة شراء فورية وتصفية حسب الفئة والسعر."
  }
];

const STORAGE_KEY = "ista_hub_schedule_v1";

const DEFAULT_SCHEDULE = [
  { day: "الثلاثاء", time: "11:00 - 18:30", module: "Développement Mobile & Web", room: "Salle 27" },
  { day: "الخميس", time: "مساءً", module: "Projet de Synthèse", room: "Remote" }
];

// تبديل التبويبات
const navButtons = document.querySelectorAll(".nav__btn");
const panels = document.querySelectorAll(".panel");

function switchTab(target) {
  navButtons.forEach((b) => b.classList.toggle("is-active", b.dataset.tab === target));
  panels.forEach((p) => p.classList.toggle("is-active", p.id === `tab-${target}`));
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// عرض الشعب
const branchesGrid = document.getElementById("branchesGrid");
branchesGrid.innerHTML = BRANCHES.map(
  (b) => `
  <article class="card">
    <div class="card__meta">
      <span class="badge">${b.code}</span>
      <span>${b.level}</span>
    </div>
    <h3 class="card__title">${b.name}</h3>
    <p class="card__desc">${b.desc}</p>
    <p class="card__desc"><strong>أبرز الوحدات:</strong> ${b.modules.join(" • ")}</p>
    <div class="card__actions">
      <button class="btn-outline" data-go-archive="${b.code}" type="button">الأرشيف</button>
      ${TIMETABLES[`${b.code}-1`] ? `<button class="btn-outline" data-go-tt="${b.code}" type="button">استعمال الزمن</button>` : ""}
    </div>
  </article>
`
).join("");

branchesGrid.addEventListener("click", (e) => {
  const archBtn = e.target.closest("[data-go-archive]");
  if (archBtn) {
    branchSelect.value = archBtn.dataset.goArchive;
    renderArchive();
    switchTab("archive");
    return;
  }
  const ttBtn = e.target.closest("[data-go-tt]");
  if (ttBtn) {
    ttBranchSelect.value = ttBtn.dataset.goTt;
    renderTimetable();
    switchTab("timetables");
  }
});

// عرض الأرشيف
const searchInput = document.getElementById("searchInput");
const branchSelect = document.getElementById("branchSelect");
const typeSelect = document.getElementById("typeSelect");
const archiveGrid = document.getElementById("archiveGrid");

function renderArchive() {
  const q = searchInput.value.trim().toLowerCase();
  const branch = branchSelect.value;
  const type = typeSelect.value;

  const filtered = ARCHIVE_ITEMS.filter((item) => {
    const matchQuery = !q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
    const matchBranch = branch === "all" || item.branch === branch;
    const matchType = type === "all" || item.type === type;
    return matchQuery && matchBranch && matchType;
  });

  if (!filtered.length) {
    archiveGrid.innerHTML = `<p class="muted">لا توجد نتائج مطابقة حالياً.</p>`;
    return;
  }

  archiveGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="card">
        <div class="card__meta">
          <span class="badge">${item.type}</span>
          <span>${item.branch} • ${item.year}</span>
        </div>
        <h3 class="card__title">${item.title}</h3>
        <p class="card__desc">${item.desc}</p>
      </article>
    `
    )
    .join("");
}

[searchInput, branchSelect, typeSelect].forEach((el) => el.addEventListener("input", renderArchive));

// عرض استعمالات الزمن النموذجية
const ttBranchSelect = document.getElementById("ttBranchSelect");
const ttYearSelect = document.getElementById("ttYearSelect");
const timetableBody = document.getElementById("timetableBody");

function renderTimetable() {
  const key = `${ttBranchSelect.value}-${ttYearSelect.value}`;
  const rows = TIMETABLES[key] || [];

  if (!rows.length) {
    timetableBody.innerHTML = `<tr><td colspan="6" class="muted">ما كاينش نموذج مسجل لهادي حالياً.</td></tr>`;
    return;
  }

  timetableBody.innerHTML = rows
    .map(
      (r) => `
      <tr>
        <td>${r.day}</td>
        <td>${r.period}</td>
        <td>${r.time}</td>
        <td>${r.module}</td>
        <td>${r.room}</td>
        <td><span class="badge ${r.mode === "عن بُعد" ? "badge--remote" : ""}">${r.mode}</span></td>
      </tr>
    `
    )
    .join("");
}

[ttBranchSelect, ttYearSelect].forEach((el) => el.addEventListener("change", renderTimetable));

// عرض المشاريع
const projectsGrid = document.getElementById("projectsGrid");
projectsGrid.innerHTML = PROJECT_ITEMS.map(
  (proj) => `
  <article class="card">
    <div class="card__meta">
      <span class="badge">مشروع</span>
      <span>${proj.stack}</span>
    </div>
    <h3 class="card__title">${proj.title}</h3>
    <p class="card__desc">${proj.desc}</p>
  </article>
`
).join("");

// جدولي الخاص (localStorage)
const scheduleForm = document.getElementById("scheduleForm");
const scheduleBody = document.getElementById("scheduleBody");

function getSchedule() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_SCHEDULE;
  } catch {
    return DEFAULT_SCHEDULE;
  }
}

function saveSchedule(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function renderSchedule() {
  const list = getSchedule();
  scheduleBody.innerHTML = list
    .map(
      (row, idx) => `
      <tr>
        <td>${row.day}</td>
        <td>${row.time}</td>
        <td>${row.module}</td>
        <td>${row.room}</td>
        <td><button class="btn-del" data-index="${idx}" type="button">حذف</button></td>
      </tr>
    `
    )
    .join("");
}

scheduleForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entry = {
    day: document.getElementById("dayInput").value.trim(),
    time: document.getElementById("timeInput").value.trim(),
    module: document.getElementById("moduleInput").value.trim(),
    room: document.getElementById("roomInput").value.trim()
  };
  const list = getSchedule();
  list.push(entry);
  saveSchedule(list);
  renderSchedule();
  scheduleForm.reset();
});

scheduleBody.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-del");
  if (!btn) return;
  const idx = Number(btn.dataset.index);
  const list = getSchedule();
  list.splice(idx, 1);
  saveSchedule(list);
  renderSchedule();
});

// تشغيل أولي
renderArchive();
renderTimetable();
renderSchedule();
