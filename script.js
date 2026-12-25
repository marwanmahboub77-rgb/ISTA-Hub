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
  { day: "الثلاثاء", time: "11:00 - 18:30", module: "Développement Web & Ateliers", room: "Salle / Bloc" },
  { day: "الخميس", time: "مساءً", module: "Projet de Synthèse", room: "Remote" }
];

const navButtons = document.querySelectorAll(".nav__btn");
const panels = document.querySelectorAll(".panel");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;
    navButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
    panels.forEach((p) => p.classList.toggle("is-active", p.id === `tab-${target}`));
  });
});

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

renderArchive();
renderSchedule();
