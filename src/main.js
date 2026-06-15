import { moodboardSources } from "./moodboardSources.js";

const state = {
  playbook: null,
  activeSection: "start",
  menuOpen: false,
  activeOutputByLesson: {},
  drawerLessonId: "",
  copiedKey: "",
  activeFormulaPart: "subject",
  paintingVersion: "v81",
  photoVersion: "v81",
  lightboxSrc: "",
  lightboxAlt: "",
  assetFilter: "all",
  carouselLessonId: "",
  carouselVersion: "",
  carouselIdx: 0,
};

const navSections = {
  general: [["model-guide", "Model Guide", "cpu"], ["start", "Start Here", "book"], ["formula", "Prompt Formula", "file"]],
  lessons: [["painting", "Painting", "palette"], ["drawing", "Drawing", "pentool"], ["photo", "Photo", "camera"]],
  reference: [["reference-systems", "Reference Systems", "layers"], ["training-script", "Training Script", "check"], ["asset-library", "Asset Library", "image"], ["cheat-sheet", "Cheat Sheet", "bookmark"]],
};

const lessonOrder = ["painting", "drawing", "photo"];

const lessonZips = {
  painting: [
    { key: "v81", version: "V8.1", label: "V8.1", file: "/assets/painting/painting-v81.zip" },
    { key: "v7",  version: "V7",   label: "V7",   file: "/assets/painting/painting-v7.zip" },
  ],
  drawing: [
    { key: "v81", version: "V8.1", label: "V8.1", file: "/assets/drawing/drawing-v81.zip" },
  ],
  photo: [
    { key: "v81", version: "V8.1", label: "V8.1",              file: "/assets/photo/photo-v81.zip" },
    { key: "v8",  version: "V8",   label: "V8 (Alpha)",        file: "/assets/photo/photo-v8.zip" },
    { key: "v7",  version: "V7",   label: "V7",                file: "/assets/photo/photo-v7.zip" },
  ],
};

const promptLabels = { minimal: "Minimal", better: "Better", structured: "Structured" };
const promptNumbers = { minimal: "01", better: "02", structured: "03" };
const promptColors = {
  minimal:    { bar: "#94a3b8", bg: "#f8fafc" },
  better:     { bar: "#60a5fa", bg: "#eff6ff" },
  structured: { bar: "#34d399", bg: "#f0fdf4" },
};

const formulaParts = [
  { id: "subject",     label: "Subject" },
  { id: "environment", label: "Environment" },
  { id: "details",     label: "Key Details" },
  { id: "medium",      label: "Medium/Style" },
  { id: "lighting",    label: "Lighting" },
  { id: "palette",     label: "Color Palette" },
  { id: "composition", label: "Composition" },
  { id: "mood",        label: "Mood/Texture" },
  { id: "ratio",       label: "Aspect Ratio" },
];

const formulaExamples = {
  subject:     [{ lane: "Painting", text: "a vintage floral still life, garden roses, ranunculus, and soft greenery" }, { lane: "Drawing", text: "a charming European street scene, old stone buildings with shuttered windows" }, { lane: "Photo", text: "a stylish woman sitting outside a small European cafe" }],
  environment: [{ lane: "Painting", text: "placed against a warm neutral background" }, { lane: "Drawing", text: "narrow cobblestone walkway, small cafe awnings, flower boxes" }, { lane: "Photo", text: "small round cafe table with coffee and a book, softly blurred street behind her" }],
  details:     [{ lane: "Painting", text: "arranged in an aged cream ceramic vase" }, { lane: "Drawing", text: "delicate linework, cross-hatching, soft smudged shadows, architectural detail" }, { lane: "Photo", text: "tailored wool coat, silk scarf, leather gloves, and low heels" }],
  medium:      [{ lane: "Painting", text: "expressive brushwork, layered oil paint texture" }, { lane: "Drawing", text: "ink and graphite, refined vintage travel sketch style" }, { lane: "Photo", text: "50mm lens, shallow depth of field, subtle film grain" }],
  lighting:    [{ lane: "Painting", text: "soft diffused window light" }, { lane: "Drawing", text: "warm ivory paper tone" }, { lane: "Photo", text: "natural afternoon light" }],
  palette:     [{ lane: "Painting", text: "muted blush, butter yellow, sage green, ivory, and warm taupe" }, { lane: "Drawing", text: "warm ivory paper tone" }, { lane: "Photo", text: "warm ivory, espresso brown, camel, black, and muted burgundy" }],
  composition: [{ lane: "Painting", text: "arranged in an aged cream ceramic vase, placed against a warm neutral background" }, { lane: "Drawing", text: "old stone buildings with shuttered windows, narrow cobblestone walkway" }, { lane: "Photo", text: "50mm lens, shallow depth of field" }],
  mood:        [{ lane: "Painting", text: "romantic traditional home decor aesthetic" }, { lane: "Drawing", text: "quiet romantic mood" }, { lane: "Photo", text: "elegant nostalgic mood, 1960s fashion photography influence" }],
  ratio:       [{ lane: "Painting", text: "--ar 4:5" }, { lane: "Drawing", text: "--ar 4:5" }, { lane: "Photo", text: "--ar 4:5" }],
};

const icons = {
  book:     `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  file:     `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  palette:  `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
  pentool:  `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,
  camera:   `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  layers:   `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  check:    `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  image:    `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
  menu:     `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  close:    `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  copy:     `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  arrow:    `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  download: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  sources:  `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  cpu:      `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
  bookmark: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
  zip:      `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/><line x1="9" y1="3" x2="9" y2="7"/><line x1="9" y1="5" x2="12" y2="5"/><line x1="12" y1="7" x2="15" y2="7"/></svg>`,
};

/* ─── Utilities ─────────────────────────────────────────── */
function assetUrl(p) { return p ? p.replace(/^\/+/, "") : ""; }

function escapeHtml(v) {
  return String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");
}
function escapeAttribute(v) { return escapeHtml(v).replaceAll("\n"," "); }

/* ─── State / init ──────────────────────────────────────── */
async function init() {
  const response = await fetch("./data/lessons.json");
  state.playbook = await response.json();
  state.activeOutputByLesson = Object.fromEntries(
    state.playbook.lessons.map((l) => [l.id, "prompt-only"])
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.lightboxSrc) setState({ lightboxSrc: "", lightboxAlt: "" });
      else if (state.carouselLessonId) setState({ carouselLessonId: "", carouselVersion: "", carouselIdx: 0 });
      else if (state.drawerLessonId) setState({ drawerLessonId: "" });
      else if (state.menuOpen) setState({ menuOpen: false });
    }
    if (state.carouselLessonId && !state.lightboxSrc) {
      if (e.key === "ArrowLeft")  carouselNav(-1);
      if (e.key === "ArrowRight") carouselNav(1);
    }
  });
  render();
}

function setState(patch) { Object.assign(state, patch); render(); }
function lessonById(id) { return state.playbook.lessons.find((l) => l.id === id); }
function navigate(id) { setState({ activeSection: id, menuOpen: false }); window.scrollTo({ top: 0, behavior: "smooth" }); }

function getCarouselSlides(lesson, version) {
  if (!lesson) return [];
  return lesson.outputs
    .filter(o => !(lesson.id === "photo" && version === "v8" && o.id === "image-ref"))
    .map(o => {
      let img;
      if (lesson.id === "painting") {
        img = (version === "v7" && o.comparisonImage) ? o.comparisonImage : o.image;
      } else if (lesson.id === "photo") {
        if (version === "v7" && o.imageV7) img = o.imageV7;
        else if (version === "v8" && o.imageV8) img = o.imageV8;
        else img = o.image;
      } else {
        img = o.image;
      }
      return { img, label: o.label, explanation: o.explanation, id: o.id };
    });
}

function carouselNav(dir) {
  const lesson = lessonById(state.carouselLessonId);
  const slides = getCarouselSlides(lesson, state.carouselVersion);
  if (!slides.length) return;
  const next = (state.carouselIdx + dir + slides.length) % slides.length;
  setState({ carouselIdx: next });
}
async function copyPrompt(key, value) {
  await navigator.clipboard.writeText(value);
  setState({ copiedKey: key });
  window.setTimeout(() => setState({ copiedKey: "" }), 1600);
}

/* ─── Render ────────────────────────────────────────────── */
function render() {
  const root = document.getElementById("root");
  if (!state.playbook) {
    root.innerHTML = `<div style="min-height:100vh;display:grid;place-items:center;background:#f0f0ec;color:#111;font-family:Inter,sans-serif">Loading…</div>`;
    return;
  }
  root.innerHTML = `
    ${mobileHeader()}
    ${sidebar()}
    <main class="main-content">
      ${topBar()}
      ${mainContent(lessonById(state.activeSection))}
    </main>
    ${state.drawerLessonId ? moodboardDrawer(lessonById(state.drawerLessonId)) : ""}
    ${state.carouselLessonId ? carousel() : ""}
    ${state.lightboxSrc ? lightbox() : ""}
  `;
  bindEvents(root);
}

/* ─── Mobile header ─────────────────────────────────────── */
function mobileHeader() {
  return `
    <header class="mobile-header">
      <img src="${assetUrl(state.playbook.site.logo)}" alt="Designs Direct" style="width:34px;height:34px;object-fit:contain">
      <span style="flex:1;margin:0 12px;font-weight:700;font-size:0.9rem;color:#111;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(state.playbook.site.title)}</span>
      <button type="button" data-action="toggle-menu" aria-label="Toggle navigation"
        style="width:38px;height:38px;display:flex;align-items:center;justify-content:center;background:#e8e8e4;border:1px solid #d8d8d2;border-radius:8px;color:#111;cursor:pointer">
        ${state.menuOpen ? icons.close : icons.menu}
      </button>
    </header>
  `;
}

/* ─── Sidebar ───────────────────────────────────────────── */
function navGroup(label, items) {
  return `
    <div style="margin-bottom:20px">
      <p style="padding:0 10px 7px;font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#b0b0a8">${label}</p>
      <div style="display:grid;gap:1px">
        ${items.map(([id, text, icon]) => {
          const active = state.activeSection === id;
          return `
            <button type="button" data-action="navigate" data-section="${id}"
              style="display:flex;align-items:center;gap:10px;width:100%;padding:8px 10px;border-radius:8px;text-align:left;font-size:0.875rem;cursor:pointer;
                     background:${active ? "#fef3c7" : "transparent"};
                     color:${active ? "#92400e" : "#4b5563"};
                     border-left:2px solid ${active ? "#d97706" : "transparent"};
                     font-weight:${active ? "600" : "400"};transition:all 120ms ease">
              <span style="color:${active ? "#d97706" : "#9ca3af"};flex-shrink:0">${icons[icon]}</span>
              <span>${text}</span>
            </button>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function sidebar() {
  return `
    <aside class="sidebar ${state.menuOpen ? "is-open" : ""}">
      <div style="display:flex;align-items:center;gap:10px;padding-bottom:20px;margin-bottom:20px;border-bottom:1px solid #e0e0da">
        <img src="${assetUrl(state.playbook.site.logo)}" alt="Designs Direct" style="width:64px;height:64px;object-fit:contain;flex-shrink:0">
        <div>
          <span style="display:block;font-size:0.65rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#9ca3af">Designs Direct</span>
          <strong style="display:block;font-size:0.95rem;font-weight:700;color:#111">Documentation</strong>
        </div>
      </div>
      <nav style="flex:1" aria-label="Primary navigation">
        ${navGroup("General", navSections.general)}
        ${navGroup("Lessons", navSections.lessons)}
        ${navGroup("Reference", navSections.reference)}
      </nav>
    </aside>
  `;
}

/* ─── Top bar ───────────────────────────────────────────── */
function topBar() {
  return `
    <div class="topbar-hide" style="display:flex;justify-content:space-between;align-items:center;gap:20px;min-height:40px;margin-bottom:32px;font-size:0.875rem;color:#6b7280">
      <span style="font-weight:700;color:#111">${escapeHtml(state.playbook.site.title)}</span>
      <div style="display:flex;gap:20px">
        <a href="https://www.midjourney.com" target="_blank" rel="noreferrer" style="color:#6b7280" onmouseover="this.style.color='#111'" onmouseout="this.style.color='#6b7280'">Midjourney Website</a>
        <a href="https://docs.midjourney.com/hc/en-us" target="_blank" rel="noreferrer" style="color:#6b7280" onmouseover="this.style.color='#111'" onmouseout="this.style.color='#6b7280'">Midjourney Docs</a>
      </div>
    </div>
  `;
}

/* ─── Router ────────────────────────────────────────────── */
function mainContent(activeLesson) {
  if (state.activeSection === "start")            return startHere();
  if (state.activeSection === "formula")          return promptFormula();
  if (state.activeSection === "model-guide")      return modelGuide();
  if (state.activeSection === "reference-systems") return referenceSystems();
  if (state.activeSection === "training-script")  return trainingScript();
  if (state.activeSection === "asset-library")    return assetLibrary();
  if (state.activeSection === "cheat-sheet")      return cheatSheet();
  if (activeLesson)                               return lessonPage(activeLesson);
  return startHere();
}

/* ─── Shared primitives ─────────────────────────────────── */
function breadcrumbs(section, title) {
  return `
    <nav style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:18px;font-size:0.85rem;color:#9ca3af">
      <button type="button" data-action="navigate" data-section="start" style="color:#9ca3af;background:transparent;cursor:pointer;padding:0" onmouseover="this.style.color='#111'" onmouseout="this.style.color='#9ca3af'">Midjourney</button>
      <span>/</span>
      <button type="button" data-action="navigate" data-section="${state.activeSection}" style="color:#9ca3af;background:transparent;cursor:pointer;padding:0" onmouseover="this.style.color='#111'" onmouseout="this.style.color='#9ca3af'">${escapeHtml(section)}</button>
      ${title && title !== section ? `<span>/</span><span style="color:#374151">${escapeHtml(title)}</span>` : ""}
    </nav>
  `;
}

function pageHeader(eyebrow, title, body) {
  return `
    <section style="max-width:820px;margin-bottom:28px">
      <p style="font-size:0.7rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#d97706;margin:0 0 10px">${escapeHtml(eyebrow)}</p>
      <h1 class="text-page-title" style="font-weight:800;color:#111;margin:0 0 10px">${escapeHtml(title)}</h1>
      <p style="font-size:1rem;color:#6b7280;line-height:1.7;margin:0">${escapeHtml(body)}</p>
    </section>
  `;
}

function coreLine() {
  return `
    <div style="display:inline-flex;align-items:center;gap:10px;padding:10px 16px;margin-bottom:32px;background:#fef3c7;border:1px solid rgba(217,119,6,0.25);border-radius:999px;font-size:0.875rem;color:#92400e;max-width:100%">
      <span style="width:6px;height:6px;border-radius:50%;background:#d97706;flex-shrink:0"></span>
      <span>${escapeHtml(state.playbook.site.coreLine)}</span>
    </div>
  `;
}

/* ─── Start / Hero ──────────────────────────────────────── */
function startHere() {
  const lanes = state.playbook.lessons.map((lesson) => `
    <button type="button" data-action="navigate" data-section="${lesson.id}"
      style="display:flex;align-items:flex-start;gap:16px;width:100%;padding:16px;background:#fff;border:1px solid #e5e7eb;border-radius:14px;text-align:left;cursor:pointer;transition:all 160ms;position:relative"
      onmouseover="this.style.borderColor='#d97706';this.style.transform='translateY(-2px)';this.style.boxShadow='0 6px 20px rgba(0,0,0,0.08)'"
      onmouseout="this.style.borderColor='#e5e7eb';this.style.transform='';this.style.boxShadow=''">
      <img src="${assetUrl(lesson.outputs[0].image)}" alt="${escapeAttribute(lesson.title)}"
        style="width:88px;flex-shrink:0;border-radius:8px;border:1px solid #e5e7eb;object-fit:contain;background:#f5f5f2">
      <div style="min-width:0;flex:1">
        <span style="display:block;font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#9ca3af;margin-bottom:4px">${escapeHtml(lesson.title)}</span>
        <strong style="display:block;font-size:1rem;font-weight:700;color:#111;margin-bottom:6px;line-height:1.3">${escapeHtml(lesson.subtitle)}</strong>
        <p style="font-size:0.875rem;color:#6b7280;line-height:1.55;margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${escapeHtml(lesson.teachingGoal)}</p>
      </div>
      <span style="color:#d1d5db;flex-shrink:0;margin-top:2px">${icons.arrow}</span>
    </button>
  `).join("");

  return `
    <section style="max-width:760px;margin-bottom:36px">
      <p style="font-size:0.7rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#d97706;margin:0 0 12px">${escapeHtml(state.playbook.site.tagline)}</p>
      <h1 class="text-hero" style="font-weight:800;color:#111;margin:0 0 14px">Learn Reference<br>Systems</h1>
      <p style="font-size:1.05rem;color:#6b7280;line-height:1.7;max-width:520px;margin:0">Choose a lane. Follow the prompt progression — minimal to structured. Then see what changes when you add Image Reference, SREF, or a Moodboard.</p>
    </section>
    ${coreLine()}
    <section style="margin-bottom:36px">
      <h2 style="font-size:0.85rem;font-weight:700;color:#374151;margin:0 0 12px;text-transform:uppercase;letter-spacing:0.05em">Choose a lane</h2>
      <div style="display:grid;gap:12px;max-width:680px">${lanes}</div>
    </section>
    <section style="max-width:820px;background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:28px">
      <h2 style="font-size:1rem;font-weight:700;color:#111;margin:0 0 20px">How to use this playbook</h2>
      <div class="how-to-cols" style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px">
        ${howToCard("01","Build the prompt","Run minimal, better, and structured versions to see how specifics change the result.","#d97706")}
        ${howToCard("02","Add one reference","Test Image Reference, SREF, and Moodboard one at a time to isolate what each controls.","#3b82f6")}
        ${howToCard("03","Name what changed","Look for shifts in subject, style, consistency, and whether the result is print-ready.","#10b981")}
      </div>
    </section>
  `;
}

function howToCard(num, title, body, color) {
  return `
    <article>
      <span style="font-size:1.6rem;font-weight:800;color:${color};opacity:0.35;line-height:1">${num}</span>
      <h3 style="font-size:0.9rem;font-weight:700;color:#111;margin:8px 0 6px">${escapeHtml(title)}</h3>
      <p style="font-size:0.85rem;color:#6b7280;line-height:1.6;margin:0">${escapeHtml(body)}</p>
    </article>
  `;
}

function generationStrip(lessonId, style = "") {
  const zips = lessonZips[lessonId] ?? [];
  if (!zips.length) return "";
  return `
    <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;${style}">
      <span style="font-size:0.7rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#9ca3af;flex-shrink:0">Browse generation</span>
      ${zips.map(z => `
        <button type="button" data-action="open-carousel" data-lesson="${lessonId}" data-version="${z.key}"
          style="display:inline-flex;align-items:center;gap:6px;padding:6px 14px;font-size:0.8rem;font-weight:600;color:#374151;background:#f3f4f6;border:1px solid #e5e7eb;border-radius:999px;cursor:pointer;transition:all 120ms"
          onmouseover="this.style.background='#111';this.style.color='#fff';this.style.borderColor='#111'"
          onmouseout="this.style.background='#f3f4f6';this.style.color='#374151';this.style.borderColor='#e5e7eb'">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          ${escapeHtml(z.label)}
        </button>
      `).join("")}
    </div>
  `;
}

/* ─── Lesson page ───────────────────────────────────────── */
function lessonPage(lesson) {
  const hasPainting = lesson.outputs.some(o => o.comparisonImage);
  const hasPhotoVersions = lesson.outputs.some(o => o.imageV8);
  const paintVer = state.paintingVersion;
  const photoVer = state.photoVersion;
  const idx = lessonOrder.indexOf(lesson.id);
  const nextId = idx >= 0 && idx < lessonOrder.length - 1 ? lessonOrder[idx + 1] : null;
  const nextLesson = nextId ? lessonById(nextId) : null;

  return `
    ${breadcrumbs(lesson.title, lesson.subtitle)}
    <section style="max-width:820px;margin-bottom:28px">
      <p style="font-size:0.7rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#d97706;margin:0 0 8px">${escapeHtml(lesson.title)}</p>
      <h1 class="text-page-title" style="font-weight:800;color:#111;margin:0 0 8px">${escapeHtml(lesson.subtitle)}</h1>
      <p style="font-size:1rem;color:#6b7280;line-height:1.7;margin:0">${escapeHtml(lesson.teachingGoal)}</p>
    </section>

    <!-- 1. Reference system images — shown first as the hook -->
    <section style="margin-bottom:40px">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:16px">
        <div>
          <h2 style="font-size:1rem;font-weight:700;color:#111;margin:0 0 2px">Reference System Results</h2>
          <p style="font-size:0.85rem;color:#9ca3af;margin:0">All four outputs use the structured prompt. Each column adds a different reference control.</p>
        </div>
        ${hasPainting ? `
          <div style="display:flex;gap:6px;background:#f3f4f6;padding:4px;border-radius:10px;flex-shrink:0">
            ${["v81","v7"].map(v => `
              <button type="button" data-action="set-version" data-lesson="painting" data-version="${v}"
                style="padding:6px 14px;border-radius:7px;font-size:0.8rem;font-weight:600;cursor:pointer;transition:all 140ms;
                       background:${paintVer===v?"#111":"transparent"};color:${paintVer===v?"#fff":"#6b7280"}">
                ${v==="v81"?"V8.1":"V7 Baseline"}
              </button>`).join("")}
          </div>` : ""}
        ${hasPhotoVersions ? `
          <div style="display:flex;gap:6px;background:#f3f4f6;padding:4px;border-radius:10px;flex-shrink:0">
            ${["v81","v8","v7"].map(v => `
              <button type="button" data-action="set-version" data-lesson="photo" data-version="${v}"
                style="padding:6px 14px;border-radius:7px;font-size:0.8rem;font-weight:600;cursor:pointer;transition:all 140ms;
                       background:${photoVer===v?"#111":"transparent"};color:${photoVer===v?"#fff":"#6b7280"}">
                ${v==="v81"?"V8.1":v==="v8"?"V8 ⚡":"V7"}
              </button>`).join("")}
          </div>` : ""}
      </div>
      ${hasPhotoVersions && photoVer === "v8" ? `
        <div style="display:flex;align-items:center;gap:12px;padding:10px 16px;margin-bottom:14px;background:#fffbeb;border:1px solid #fde68a;border-radius:10px;flex-wrap:wrap">
          <span style="font-size:0.8rem;font-weight:700;padding:2px 9px;background:#f59e0b;color:#fff;border-radius:999px;flex-shrink:0">Alpha only</span>
          <p style="font-size:0.82rem;color:#92400e;margin:0;flex:1;line-height:1.5">V8 is only available in the Midjourney Alpha web interface — not in Discord. Image Reference is not supported in V8.</p>
          <a href="https://alpha.midjourney.com" target="_blank" rel="noreferrer"
            style="font-size:0.8rem;font-weight:600;color:#d97706;white-space:nowrap;flex-shrink:0;text-decoration:underline"
            onmouseover="this.style.color='#92400e'" onmouseout="this.style.color='#d97706'">Open Midjourney Alpha →</a>
        </div>` : ""}
      <div class="ref-grid-4col" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px">
        ${lesson.outputs.map(o => refImageCard(lesson, o, paintVer, photoVer)).join("")}
      </div>
    </section>

    <!-- 2. Prompt progression — after images so context makes sense -->
    <section style="margin-bottom:40px">
      <h2 style="font-size:1rem;font-weight:700;color:#111;margin:0 0 4px">Prompt Progression</h2>
      <p style="font-size:0.85rem;color:#9ca3af;margin:0 0 16px">Build from minimal to structured. Each level adds more formula parts — watch what changes.</p>
      <div class="lesson-prompt-grid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px">
        ${["minimal","better","structured"].map(t => promptCard(lesson, t)).join("")}
      </div>
    </section>

    <!-- 3. Downloads -->
    ${lessonZips[lesson.id]?.length ? `
    <div style="padding:14px 18px;background:#fff;border:1px solid #e5e7eb;border-radius:12px;margin-bottom:20px">
      ${generationStrip(lesson.id)}
    </div>` : ""}

    <!-- 4. What to notice -->
    <section style="background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:24px;margin-bottom:28px">
      <h2 style="font-size:1rem;font-weight:700;color:#111;margin:0 0 16px">What to notice</h2>
      <div class="notice-cols" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px">
        ${lesson.whatToNotice.map(item => `
          <div style="display:flex;gap:10px;align-items:flex-start;padding:12px 14px;background:#fafafa;border:1px solid #f0f0ec;border-radius:10px">
            <span style="color:#d97706;flex-shrink:0;margin-top:1px">${icons.check}</span>
            <span style="font-size:0.875rem;color:#374151;line-height:1.55">${escapeHtml(item)}</span>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- 4. Next lesson CTA -->
    ${nextLesson ? `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:20px 24px;background:#fff;border:1px solid #e5e7eb;border-radius:14px;gap:16px;flex-wrap:wrap">
        <div>
          <p style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#9ca3af;margin:0 0 3px">Next lesson</p>
          <p style="font-size:1rem;font-weight:700;color:#111;margin:0">${escapeHtml(nextLesson.subtitle)}</p>
        </div>
        <button type="button" data-action="navigate" data-section="${nextLesson.id}"
          style="display:inline-flex;align-items:center;gap:8px;padding:10px 20px;background:#111;color:#fff;border-radius:10px;font-size:0.9rem;font-weight:600;cursor:pointer;flex-shrink:0;transition:opacity 140ms"
          onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='1'">
          ${nextLesson.title} ${icons.arrow}
        </button>
      </div>` : `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:20px 24px;background:#fef3c7;border:1px solid rgba(217,119,6,0.2);border-radius:14px;gap:16px;flex-wrap:wrap">
        <div>
          <p style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#d97706;margin:0 0 3px">You've seen all three lanes</p>
          <p style="font-size:1rem;font-weight:700;color:#92400e;margin:0">Ready to go deeper?</p>
        </div>
        <button type="button" data-action="navigate" data-section="reference-systems"
          style="display:inline-flex;align-items:center;gap:8px;padding:10px 20px;background:#d97706;color:#fff;border-radius:10px;font-size:0.9rem;font-weight:600;cursor:pointer;flex-shrink:0;transition:opacity 140ms"
          onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='1'">
          Explore Reference Systems ${icons.arrow}
        </button>
      </div>`}
  `;
}

function refImageCard(lesson, output, paintVer, photoVer) {
  /* V8 photo has no Image Reference support — show a placeholder card */
  if (lesson.id === "photo" && photoVer === "v8" && output.id === "image-ref") {
    return `
      <article style="display:flex;flex-direction:column;gap:10px">
        <div style="width:100%;aspect-ratio:4/5;background:#f5f5f2;border:1px dashed #d1d5db;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:16px;text-align:center">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>
          <p style="font-size:0.78rem;font-weight:600;color:#9ca3af;margin:0">Not available in V8</p>
          <p style="font-size:0.72rem;color:#d1d5db;margin:0;line-height:1.4">Image Reference requires V8.1 or V7</p>
        </div>
        <div>
          <strong style="display:block;font-size:0.82rem;font-weight:700;color:#111;margin-bottom:4px">${escapeHtml(output.label)}</strong>
          <p style="font-size:0.78rem;color:#9ca3af;line-height:1.55;margin:0">V8 (Alpha) does not support Image Reference. Switch to V8.1 or V7 to see this output.</p>
        </div>
      </article>
    `;
  }

  let imgSrc;
  if (lesson.id === "painting") {
    imgSrc = (paintVer === "v7" && output.comparisonImage) ? output.comparisonImage : output.image;
  } else if (lesson.id === "photo") {
    if (photoVer === "v7" && output.imageV7) imgSrc = output.imageV7;
    else if (photoVer === "v8" && output.imageV8) imgSrc = output.imageV8;
    else imgSrc = output.image;
  } else {
    imgSrc = output.image;
  }
  const url = assetUrl(imgSrc);
  const alt = escapeAttribute(`${lesson.title} ${output.label}`);
  return `
    <article style="display:flex;flex-direction:column;gap:10px">
      <div class="img-wrap">
        <img src="${url}" alt="${alt}" class="img-natural img-zoomable"
          data-action="lightbox" data-src="${url}" data-alt="${alt}" style="cursor:zoom-in">
        <a href="${url}" download class="dl-btn">${icons.download} Download</a>
      </div>
      <div>
        <strong style="display:block;font-size:0.82rem;font-weight:700;color:#111;margin-bottom:4px">${escapeHtml(output.label)}</strong>
        <p style="font-size:0.78rem;color:#6b7280;line-height:1.55;margin:0">${escapeHtml(output.explanation)}</p>
        ${output.id === "moodboard" ? `
          <button type="button" data-action="open-drawer" data-lesson="${lesson.id}"
            style="display:inline-flex;align-items:center;gap:6px;margin-top:8px;padding:5px 12px;font-size:0.78rem;font-weight:600;color:#d97706;background:#fef3c7;border:1px solid rgba(217,119,6,0.25);border-radius:999px;cursor:pointer">
            ${icons.sources} View sources
          </button>` : ""}
      </div>
    </article>
  `;
}

function promptCard(lesson, type) {
  const key = `${lesson.id}-${type}`;
  const copied = state.copiedKey === key;
  const prompt = lesson.prompts[type];
  const coverage = lesson.formulaCoverage?.[type] ?? [];
  const c = promptColors[type];
  return `
    <article style="background:#fff;border:1px solid #e5e7eb;border-top:3px solid ${c.bar};border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;align-items:center;gap:8px">
        <span style="font-size:1.1rem;font-weight:800;color:${c.bar};opacity:0.5;line-height:1">${promptNumbers[type]}</span>
        <span style="font-size:0.7rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#6b7280">${promptLabels[type]}</span>
      </div>
      <p style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:0.8rem;color:#1f2937;line-height:1.65;margin:0;white-space:pre-wrap;word-break:break-word">${escapeHtml(prompt)}</p>
      <div style="display:flex;flex-wrap:wrap;gap:4px">
        ${formulaParts.map(part => {
          const has = coverage.includes(part.id);
          return `<span style="font-size:0.68rem;padding:2px 8px;border-radius:999px;font-weight:${has?"600":"400"};background:${has?c.bg:"transparent"};color:${has?c.bar:"#d1d5db"};border:1px solid ${has?c.bar+"50":"#e5e7eb"}">${has?"✓":"○"} ${part.label}</span>`;
        }).join("")}
      </div>
      <button type="button" data-action="copy" data-copy-key="${key}" data-copy-value="${escapeAttribute(prompt)}"
        style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;width:fit-content;font-size:0.78rem;font-weight:600;border-radius:999px;cursor:pointer;transition:all 140ms;background:${copied?"#d1fae5":"#f3f4f6"};border:1px solid ${copied?"#6ee7b7":"#e5e7eb"};color:${copied?"#065f46":"#374151"}">
        ${copied?icons.check:icons.copy} ${copied?"Copied!":"Copy prompt"}
      </button>
    </article>
  `;
}

/* ─── Prompt formula page ───────────────────────────────── */
function promptFormula() {
  const active = state.activeFormulaPart;
  const activePart = formulaParts.find(p => p.id === active);
  const examples = formulaExamples[active] ?? [];

  const partText = {
    subject:"A [subject]", environment:"in/with [environment]", details:"featuring [key details]",
    medium:"made in [medium/style]", lighting:"illuminated by [lighting]", palette:"using [color palette]",
    composition:"composed as [composition]", mood:"with [mood/texture]", ratio:"--ar [ratio]",
  };

  const chips = formulaParts.map(p => {
    const isActive = p.id === active;
    return `
      <button type="button" role="tab" aria-selected="${isActive}" data-action="formula" data-formula="${p.id}"
        style="padding:8px 14px;border-radius:999px;font-size:0.85rem;cursor:pointer;transition:all 140ms;
               background:${isActive?"#d97706":"#fff"};color:${isActive?"#fff":"#6b7280"};
               border:1px solid ${isActive?"#d97706":"#e5e7eb"};font-weight:${isActive?"700":"400"}">
        ${escapeHtml(p.label)}
      </button>
    `;
  }).join("");

  const fullFormula = formulaParts.map(p =>
    `<span style="color:${p.id===active?"#d97706":"#9ca3af"};font-weight:${p.id===active?"600":"400"}">${escapeHtml(partText[p.id])}</span>`
  ).join(" ");

  return `
    ${pageHeader("Prompt Formula","A practical way to diagnose weak prompts","The formula is a checklist — spot what's missing, fix it, then test reference systems one at a time.")}
    <div style="display:grid;gap:16px;max-width:900px;margin-bottom:20px">
      <div style="display:flex;flex-wrap:wrap;gap:8px" role="tablist">${chips}</div>
      <div style="padding:28px;background:#111110;border-radius:14px;min-height:160px;display:flex;flex-direction:column;gap:8px">
        <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.3)">Selected part</span>
        <strong style="font-size:2rem;font-weight:800;color:#fff;line-height:1.15">${escapeHtml(activePart?.label ?? "")}</strong>
        <p style="font-size:0.8rem;color:rgba(255,255,255,0.35);line-height:1.7;margin:0 0 0 auto">${escapeHtml(state.playbook.promptFormula)}</p>
      </div>
    </div>
    <div style="max-width:900px;padding:18px 20px;background:#fff;border:1px solid #e5e7eb;border-radius:12px;margin-bottom:20px">
      <p style="font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#9ca3af;margin:0 0 10px">Full formula — tap a part above to highlight</p>
      <p style="font-size:0.875rem;line-height:2.1;margin:0">${fullFormula}</p>
    </div>
    ${examples.length ? `
      <div style="max-width:900px;margin-bottom:20px">
        <p style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#9ca3af;margin:0 0 10px">
          See <strong style="color:#d97706">${escapeHtml(activePart?.label ?? "")}</strong> in the lesson prompts
        </p>
        <div class="ref-cols" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
          ${examples.map(ex => `
            <div style="padding:14px 16px;background:#fff;border:1px solid #e5e7eb;border-left:3px solid #d97706;border-radius:10px">
              <p style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#d97706;margin:0 0 6px">${escapeHtml(ex.lane)}</p>
              <p style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:0.82rem;color:#374151;line-height:1.6;margin:0">"${escapeHtml(ex.text)}"</p>
            </div>
          `).join("")}
        </div>
      </div>` : ""}
    <section style="max-width:900px;padding:24px;background:#fff;border:1px solid #e5e7eb;border-radius:14px">
      <h2 style="font-size:0.95rem;font-weight:700;color:#111;margin:0 0 10px">Beginner read</h2>
      <p style="font-size:0.875rem;color:#6b7280;line-height:1.7;margin:0">If the result feels random, ask which part is vague. Is the subject too broad? Is the medium missing? Did you forget palette, light, texture, or camera view? Fix the missing part, then test reference systems one at a time.</p>
    </section>
  `;
}

/* ─── Reference systems page ────────────────────────────── */
function referenceSystems() {
  const mechanics = [
    { title: "Image Reference", how: "Upload an image alongside your prompt in Discord or the web app. Midjourney reads it as a visual subject or composition guide.", flag: "--iw [0.5–3]", tip: "Higher --iw weight pulls harder toward the reference image. Start at 1 and adjust." },
    { title: "SREF — Style Reference", how: "Add --sref followed by an image URL or a saved SREF code. The image's style, finish, and palette influence the output without changing the subject.", flag: "--sref [URL or code]", tip: "SREF codes are reusable — save ones you like and share them with students for consistent results." },
    { title: "Moodboard", how: "Upload multiple images as a combined reference (drag several into the Discord prompt field or use the web uploader). Midjourney blends their shared aesthetic.", flag: "Multiple image URLs before your text", tip: "The images don't need to be identical in subject — they should share a mood, palette, or finish you want to capture." },
  ];

  return `
    ${pageHeader("Reference Systems","Pick the control that matches the problem","Use the reference system that solves the specific weakness you see in the result.")}
    ${coreLine()}

    <!-- What is a reference system -->
    <section style="max-width:900px;padding:24px 28px;background:#111110;border-radius:16px;margin-bottom:28px">
      <p style="font-size:0.7rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:rgba(255,255,255,0.35);margin:0 0 10px">What is a reference system?</p>
      <p style="font-size:1.05rem;font-weight:600;color:#fff;line-height:1.6;margin:0 0 12px">Your text prompt says <em style="color:#fbbf24">what</em> to generate. A reference system is a second signal you add alongside it — an image, a style code, or a collection — that says <em style="color:#fbbf24">how</em> it should look or feel.</p>
      <p style="font-size:0.9rem;color:rgba(255,255,255,0.5);line-height:1.7;margin:0">Think of it like giving a creative director both a brief <em>(the text)</em> and a visual example <em>(the reference)</em>. The brief defines the content. The reference defines the quality target. Midjourney uses both simultaneously — the reference doesn't replace your prompt, it sharpens the output in a specific direction.</p>
    </section>

    <!-- Which one to use -->
    <div class="ref-cols" style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;max-width:900px;margin-bottom:28px">
      ${[
        { tagline:"Controls what it is", title:"Image Reference", body:"Best when the subject, layout, pose, object shape, or composition needs to stay closer to a visual example. Use it when the subject keeps drifting from your intent." },
        { tagline:"Controls how it looks", title:"SREF — Style Reference", body:"Best when the subject is fine, but the lighting, finish, palette, material feel, or visual style needs direction. Does not change what the image is — only how it feels." },
        { tagline:"Controls collection feel", title:"Moodboard", body:"Best when you're building a series and need multiple outputs to share a consistent taste level. Especially powerful for print or product collections." },
      ].map(c => `
        <article style="padding:24px;background:#fff;border:1px solid #e5e7eb;border-radius:14px">
          <p style="font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#d97706;margin:0 0 6px">${escapeHtml(c.tagline)}</p>
          <h2 style="font-size:1rem;font-weight:700;color:#111;margin:0 0 10px">${escapeHtml(c.title)}</h2>
          <p style="font-size:0.875rem;color:#6b7280;line-height:1.65;margin:0">${escapeHtml(c.body)}</p>
        </article>
      `).join("")}
    </div>

    <!-- How to add each one -->
    <section style="max-width:900px;margin-bottom:12px">
      <h2 style="font-size:1rem;font-weight:700;color:#111;margin:0 0 14px">How to add each reference type</h2>
      <div class="ref-cols" style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">
        ${mechanics.map(m => `
          <article style="padding:20px;background:#fff;border:1px solid #e5e7eb;border-radius:14px;display:flex;flex-direction:column;gap:12px">
            <h3 style="font-size:0.9rem;font-weight:700;color:#111;margin:0">${escapeHtml(m.title)}</h3>
            <p style="font-size:0.84rem;color:#4b5563;line-height:1.65;margin:0">${escapeHtml(m.how)}</p>
            <code style="display:block;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:0.8rem;padding:8px 12px;background:#f3f4f6;border-radius:7px;color:#374151">${escapeHtml(m.flag)}</code>
            <p style="font-size:0.8rem;color:#d97706;font-style:italic;line-height:1.55;margin:0;padding-top:4px;border-top:1px solid #f3f4f6">💡 ${escapeHtml(m.tip)}</p>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

/* ─── Training script ───────────────────────────────────── */
function trainingScript() {
  const steps = [
    "Run the minimal prompt and name what feels vague.",
    "Run the better prompt and look for subject and setting improvements.",
    "Run the structured prompt and check medium, light, palette, and composition.",
    "Add image reference and compare subject or layout control.",
    "Add SREF and compare finish, surface, lighting, and palette.",
    "Add moodboard and compare collection consistency.",
    "Record what changed and which reference system solved the actual problem.",
  ];
  return `
    ${pageHeader("Training Script","Teach the comparison in one steady pass","Change one variable at a time. Let students name what got clearer before moving on.")}
    <div style="display:grid;gap:10px;max-width:820px">
      ${steps.map((step, i) => `
        <article style="display:flex;align-items:center;gap:20px;padding:16px 20px;background:#fff;border:1px solid #e5e7eb;border-radius:12px;transition:all 140ms"
          onmouseover="this.style.borderColor='rgba(217,119,6,0.4)';this.style.background='#fffbf0'"
          onmouseout="this.style.borderColor='#e5e7eb';this.style.background='#fff'">
          <span style="font-size:1.4rem;font-weight:800;color:#d97706;opacity:0.35;width:36px;flex-shrink:0;text-align:right">${String(i+1).padStart(2,"0")}</span>
          <p style="font-size:0.9rem;color:#374151;line-height:1.55;margin:0">${escapeHtml(step)}</p>
        </article>
      `).join("")}
    </div>
  `;
}

/* ─── Asset library ─────────────────────────────────────── */
function assetLibrary() {
  const outputTypes = [
    { id: "all",        label: "All" },
    { id: "prompt-only",label: "Prompt Only" },
    { id: "image-ref",  label: "Image Ref" },
    { id: "sref",       label: "SREF" },
    { id: "moodboard",  label: "Moodboard" },
  ];
  const filter = state.assetFilter;

  const filterBar = `
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:24px">
      ${outputTypes.map(t => `
        <button type="button" data-action="set-asset-filter" data-filter="${t.id}"
          style="padding:7px 16px;border-radius:999px;font-size:0.85rem;cursor:pointer;transition:all 140ms;
                 background:${filter===t.id?"#111":"#fff"};color:${filter===t.id?"#fff":"#6b7280"};
                 border:1px solid ${filter===t.id?"#111":"#e5e7eb"};font-weight:${filter===t.id?"600":"400"}">
          ${t.label}
        </button>
      `).join("")}
    </div>
  `;

  let content;
  if (filter === "all") {
    content = state.playbook.lessons.map(lesson => {
      const allOutputs = [...lesson.outputs, { id:"moodboard-compiled", label:"Moodboard (compiled)", image:lesson.moodboard.image }];
      const srcData = moodboardSources[lesson.id] ?? {};
      const srefSrc = srcData.srefSource ?? null;
      return `
        <article style="background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:22px;margin-bottom:20px">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:18px;flex-wrap:wrap">
            <div>
              <h2 style="font-size:1rem;font-weight:700;color:#111;margin:0 0 2px">${escapeHtml(lesson.title)}</h2>
              <p style="font-size:0.85rem;color:#9ca3af;margin:0">${escapeHtml(lesson.subtitle)}</p>
            </div>
            <button type="button" data-action="open-drawer" data-lesson="${lesson.id}"
              style="display:inline-flex;align-items:center;gap:7px;padding:7px 14px;font-size:0.82rem;font-weight:600;color:#d97706;background:#fef3c7;border:1px solid rgba(217,119,6,0.25);border-radius:999px;cursor:pointer;flex-shrink:0">
              ${icons.sources} Moodboard sources
            </button>
          </div>
          <div class="asset-dl-grid" style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px">
            ${allOutputs.map(o => assetFigure(lesson, o)).join("")}
          </div>
          ${srefSrc ? `
            <div style="margin-top:16px;padding-top:16px;border-top:1px solid #f0f0ec;display:flex;align-items:flex-start;gap:16px;flex-wrap:wrap">
              <div class="img-wrap" style="flex-shrink:0;width:110px">
                <img src="${assetUrl(srefSrc)}" alt="${escapeAttribute(lesson.title+' SREF source')}" class="img-natural img-zoomable"
                  data-action="lightbox" data-src="${assetUrl(srefSrc)}" data-alt="${escapeAttribute(lesson.title+' SREF source')}"
                  style="cursor:zoom-in;background:#f5f5f2">
                <a href="${assetUrl(srefSrc)}" download class="dl-btn">${icons.download} Download</a>
              </div>
              <div style="padding-top:2px">
                <p style="font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#d97706;margin:0 0 3px">SREF Source</p>
                <p style="font-size:0.82rem;font-weight:600;color:#111;margin:0 0 4px">Style Reference Image</p>
                <p style="font-size:0.8rem;color:#6b7280;line-height:1.55;margin:0;max-width:420px">The image used as the style reference (--sref) for this lane. Drop this into Midjourney alongside your prompt to recreate the look.</p>
              </div>
            </div>
          ` : ""}
          ${lessonZips[lesson.id]?.length ? `
            <div style="margin-top:16px;padding-top:16px;border-top:1px solid #f0f0ec">
              ${generationStrip(lesson.id)}
            </div>
          ` : ""}
        </article>
      `;
    }).join("");
  } else {
    const rows = state.playbook.lessons.map(lesson => {
      const output = lesson.outputs.find(o => o.id === filter);
      if (!output) return "";
      return `
        <div style="display:flex;flex-direction:column;gap:8px">
          <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#9ca3af">${escapeHtml(lesson.title)}</span>
          ${assetFigure(lesson, output)}
        </div>
      `;
    }).join("");
    content = `
      <div>
        <p style="font-size:0.875rem;color:#6b7280;margin:0 0 16px">Showing <strong style="color:#111">${outputTypes.find(t=>t.id===filter)?.label}</strong> across all lanes — compare what this reference type does to different subjects.</p>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px" class="ref-cols">${rows}</div>
      </div>
    `;
  }

  return `
    ${pageHeader("Asset Library","All visual examples by lane","Hover any image to download. Use the filter to compare the same reference type across all lanes.")}
    ${filterBar}
    ${content}
  `;
}

function assetFigure(lesson, output) {
  const url = assetUrl(output.image);
  const alt = escapeAttribute(`${lesson.title} ${output.label}`);
  return `
    <figure style="margin:0">
      <div class="img-wrap">
        <img src="${url}" alt="${alt}" class="img-natural img-zoomable"
          data-action="lightbox" data-src="${url}" data-alt="${alt}" style="cursor:zoom-in;background:#f5f5f2">
        <a href="${url}" download="${url.split("/").pop()}" class="dl-btn">${icons.download} Download</a>
      </div>
      <figcaption style="margin-top:6px;font-size:0.78rem;color:#9ca3af">${escapeHtml(output.label)}</figcaption>
    </figure>
  `;
}

/* ─── Cheat Sheet ───────────────────────────────────────── */
function cheatSheet() {
  const refSystems = [
    { name: "Image Reference", rule: "Controls what it is", when: "Subject, layout, or composition is drifting from intent", flag: "--iw [weight]" },
    { name: "SREF", rule: "Controls how it looks", when: "Style, finish, palette, or lighting needs direction", flag: "--sref [URL/code]" },
    { name: "Moodboard", rule: "Controls collection feel", when: "Multiple outputs need to share a consistent aesthetic", flag: "Multiple image URLs" },
  ];

  const scriptSteps = ["Run minimal prompt — name what's vague","Run better prompt — look for subject/setting gains","Run structured prompt — check medium, light, palette, comp","Add Image Reference — compare subject/layout control","Add SREF — compare finish, surface, lighting, palette","Add Moodboard — compare collection consistency","Record which reference solved the actual problem"];

  const formulaText = "A [subject] in/with [environment], featuring [key details], made in [medium/style], illuminated by [lighting], using [color palette], composed as [composition], with [mood/texture] --ar [ratio]";

  return `
    ${pageHeader("Cheat Sheet","Everything in one place","The core rules, formula, and training steps — scan it, share it, print it.")}
    <div style="display:grid;gap:20px;max-width:960px">

      <!-- Core rule -->
      <div style="padding:22px 26px;background:#111110;border-radius:16px">
        <p style="font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.3);margin:0 0 10px">The Core Rule</p>
        <p style="font-size:1.1rem;font-weight:600;color:#fff;line-height:1.65;margin:0">${escapeHtml(state.playbook.site.coreLine)}</p>
      </div>

      <!-- Reference systems -->
      <div>
        <h2 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#6b7280;margin:0 0 12px">Reference Systems</h2>
        <div class="ref-cols" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
          ${refSystems.map(r => `
            <div style="padding:18px;background:#fff;border:1px solid #e5e7eb;border-radius:12px">
              <p style="font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#d97706;margin:0 0 4px">${escapeHtml(r.rule)}</p>
              <p style="font-size:0.9rem;font-weight:700;color:#111;margin:0 0 8px">${escapeHtml(r.name)}</p>
              <p style="font-size:0.82rem;color:#6b7280;line-height:1.55;margin:0 0 10px">${escapeHtml(r.when)}</p>
              <code style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:0.78rem;padding:4px 10px;background:#f3f4f6;border-radius:5px;color:#374151;display:inline-block">${escapeHtml(r.flag)}</code>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Prompt formula -->
      <div style="padding:22px 24px;background:#fff;border:1px solid #e5e7eb;border-radius:14px">
        <h2 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#6b7280;margin:0 0 12px">Prompt Formula</h2>
        <p style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:0.88rem;color:#374151;line-height:1.9;margin:0 0 14px">${escapeHtml(formulaText)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${formulaParts.map(p => `<span style="font-size:0.75rem;padding:3px 10px;background:#f3f4f6;border:1px solid #e5e7eb;border-radius:999px;color:#374151">${p.label}</span>`).join("")}
        </div>
      </div>

      <!-- Models -->
      <div style="padding:22px 24px;background:#fff;border:1px solid #e5e7eb;border-radius:14px">
        <h2 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#6b7280;margin:0 0 14px">Model Quick Reference</h2>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;font-size:0.85rem">
            <thead>
              <tr style="border-bottom:2px solid #f3f4f6">
                <th style="padding:8px 14px;text-align:left;color:#9ca3af;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em">Model</th>
                <th style="padding:8px 14px;text-align:left;color:#6b7280;font-weight:700">V7</th>
                <th style="padding:8px 14px;text-align:left;color:#2563eb;font-weight:700">V8</th>
                <th style="padding:8px 14px;text-align:left;color:#059669;font-weight:700">V8.1 ✦</th>
              </tr>
            </thead>
            <tbody>
              ${[["Reference control","Basic","Strong","Best in class"],["Art quality","Solid","Rich","Rich + consistent"],["Best for","Teaching baseline","Production art","Production + collections"]].map((row,i)=>`
                <tr style="border-bottom:1px solid #f9fafb;background:${i%2===0?"#fff":"#fafafa"}">
                  <td style="padding:9px 14px;color:#374151;font-weight:500">${row[0]}</td>
                  <td style="padding:9px 14px;color:#6b7280">${row[1]}</td>
                  <td style="padding:9px 14px;color:#374151">${row[2]}</td>
                  <td style="padding:9px 14px;color:#065f46;font-weight:600">${row[3]}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Training steps -->
      <div style="padding:22px 24px;background:#fff;border:1px solid #e5e7eb;border-radius:14px">
        <h2 style="font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#6b7280;margin:0 0 14px">7-Step Training Script</h2>
        <div style="display:grid;gap:8px">
          ${scriptSteps.map((s,i) => `
            <div style="display:flex;align-items:baseline;gap:14px;padding:10px 14px;background:#fafafa;border-radius:8px">
              <span style="font-size:0.8rem;font-weight:800;color:#d97706;opacity:0.5;flex-shrink:0;width:20px">${i+1}</span>
              <span style="font-size:0.875rem;color:#374151;line-height:1.5">${escapeHtml(s)}</span>
            </div>
          `).join("")}
        </div>
      </div>

    </div>
  `;
}

/* ─── Model guide ───────────────────────────────────────── */
function modelGuide() {
  const models = [
    { name:"V7", badge:"Familiar baseline", badgeColor:"#6b7280", badgeBg:"#f3f4f6", bestFor:"Teaching, drafts, traditional painting styles", accent:"#6b7280", accentBg:"#f9fafb", border:"#e5e7eb",
      traits:[{label:"Prompt adherence",v:3},{label:"Artistic detail",v:3},{label:"Reference control",v:2},{label:"Realism",v:3},{label:"Style consistency",v:3}],
      summary:"V7 was a significant leap in prompt adherence and photorealism. Predictable, well-understood behavior makes it ideal for teaching — students can see exactly what a model does without reference systems. Use it as your before/after baseline.",
      strengths:["Predictable and teachable","Strong with traditional painting styles","Draft Mode for rapid iteration","Good photorealism and human anatomy"],
      limitations:["Less nuanced style response","Reference control less precise than V8+"],
      tip:"Run the same structured prompt in V7 and V8.1 side by side. The gap becomes the lesson — students immediately understand that model choice is a variable before a single reference is added." },
    { name:"V8", badge:"Architectural leap", badgeColor:"#1d4ed8", badgeBg:"#eff6ff", bestFor:"Production art, complex compositions, editorial work", accent:"#2563eb", accentBg:"#eff6ff", border:"#bfdbfe",
      traits:[{label:"Prompt adherence",v:4},{label:"Artistic detail",v:5},{label:"Reference control",v:4},{label:"Realism",v:4},{label:"Style consistency",v:4}],
      summary:"V8 was a major architectural upgrade. Complex prompts are handled with more nuance, artistic detail is richer, and SREF/Image Reference work more reliably. The gap between a minimal and structured prompt is more dramatic here — ideal for showing how specificity pays off.",
      strengths:["Dramatically better artistic detail","More reliable SREF and Image Reference response","Better at nuanced style language","Mixed media (ink, oil, watercolor) with real texture"],
      limitations:["Less predictable with very short prompts","Slower than V7 Draft Mode for quick iteration"],
      tip:"V8 is where detailed prompts start earning their investment. Show students the minimal prompt in V7 vs the structured prompt in V8 — two levers, both matter." },
    { name:"V8.1", badge:"Current standard", badgeColor:"#065f46", badgeBg:"#d1fae5", bestFor:"Production output, editorial photography, print collections", accent:"#059669", accentBg:"#ecfdf5", border:"#6ee7b7",
      traits:[{label:"Prompt adherence",v:5},{label:"Artistic detail",v:5},{label:"Reference control",v:5},{label:"Realism",v:5},{label:"Style consistency",v:5}],
      summary:"V8.1 is a checkpoint refinement of V8 — same architecture, better aesthetic judgment. More consistent across a run, cleaner moodboard response, and outputs feel intentionally designed. For the lanes in this playbook, V8.1 is the production standard.",
      strengths:["Best reference system response","Most consistent across multi-image runs","Strongest editorial photography and print quality","Palette and mood language produces the most controlled results"],
      limitations:["Overkill for quick concept sketches","Can over-refine intentionally raw styles"],
      tip:"Default to V8.1 for any serious output. Keep V7 available when you want to show students how much the model itself contributes to quality — independent of the prompt." },
  ];

  function bar(v) {
    return `<div style="flex:1;height:6px;background:#f0f0ec;border-radius:3px;overflow:hidden"><div style="width:${v*20}%;height:100%;background:currentColor;border-radius:3px"></div></div>`;
  }

  return `
    ${pageHeader("Model Guide","V7 vs V8 vs V8.1 — what actually changes","Each version responds to prompts and reference systems differently. Knowing which to use saves time and sets the right expectations.")}
    <div class="ref-cols" style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:32px">
      ${models.map(m => `
        <article style="background:#fff;border:1px solid ${m.border};border-top:4px solid ${m.accent};border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:18px">
          <div>
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:8px">
              <h2 style="font-size:2rem;font-weight:900;color:#111;margin:0;letter-spacing:-0.03em">${m.name}</h2>
              <span style="font-size:0.7rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;padding:4px 10px;border-radius:999px;background:${m.badgeBg};color:${m.badgeColor};white-space:nowrap;flex-shrink:0">${m.badge}</span>
            </div>
            <p style="font-size:0.8rem;color:#9ca3af;margin:0">Best for: <span style="color:#374151;font-weight:500">${escapeHtml(m.bestFor)}</span></p>
          </div>
          <div style="display:flex;flex-direction:column;gap:7px;color:${m.accent}">
            ${m.traits.map(t => `
              <div>
                <div style="display:flex;justify-content:space-between;margin-bottom:3px"><span style="font-size:0.78rem;color:#6b7280">${t.label}</span><span style="font-size:0.75rem;font-weight:700;color:${m.accent}">${t.v}/5</span></div>
                <div style="display:flex;align-items:center;gap:8px;color:${m.accent}">${bar(t.v)}</div>
              </div>`).join("")}
          </div>
          <p style="font-size:0.875rem;color:#4b5563;line-height:1.7;margin:0">${escapeHtml(m.summary)}</p>
          <div style="display:grid;gap:5px">
            <p style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#9ca3af;margin:0">Strengths</p>
            ${m.strengths.map(s=>`<div style="display:flex;gap:8px;align-items:flex-start"><span style="color:${m.accent};flex-shrink:0">${icons.check}</span><span style="font-size:0.84rem;color:#374151;line-height:1.5">${escapeHtml(s)}</span></div>`).join("")}
          </div>
          <div style="display:grid;gap:5px">
            <p style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#9ca3af;margin:0">Watch out for</p>
            ${m.limitations.map(l=>`<div style="display:flex;gap:8px;align-items:flex-start"><span style="font-size:0.85rem;color:#d1d5db;flex-shrink:0">—</span><span style="font-size:0.84rem;color:#6b7280;line-height:1.5">${escapeHtml(l)}</span></div>`).join("")}
          </div>
          <div style="padding:14px 16px;background:${m.accentBg};border:1px solid ${m.border};border-radius:10px">
            <p style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${m.accent};margin:0 0 5px">Teaching tip</p>
            <p style="font-size:0.84rem;color:#374151;line-height:1.6;margin:0">${escapeHtml(m.tip)}</p>
          </div>
        </article>
      `).join("")}
    </div>
    <section style="background:#fff;border:1px solid #e5e7eb;border-radius:16px;overflow:hidden;margin-bottom:10px">
      <div style="padding:18px 24px;border-bottom:1px solid #f3f4f6"><h2 style="font-size:1rem;font-weight:700;color:#111;margin:0">Side-by-side comparison</h2></div>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:0.875rem">
          <thead><tr style="border-bottom:2px solid #f3f4f6">
            <th style="padding:12px 20px;text-align:left;font-size:0.72rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#9ca3af">Feature</th>
            <th style="padding:12px 16px;text-align:left;font-weight:700;color:#6b7280">V7</th>
            <th style="padding:12px 16px;text-align:left;font-weight:700;color:#2563eb">V8</th>
            <th style="padding:12px 16px;text-align:left;font-weight:700;color:#059669">V8.1 ✦</th>
          </tr></thead>
          <tbody>
            ${[["Prompt adherence","Good","Excellent","Excellent"],["Artistic detail","Solid","Rich","Rich + consistent"],["SREF / style reference","Basic","Strong","Best in class"],["Image reference control","Moderate","Strong","Best in class"],["Moodboard consistency","Moderate","Good","Best in class"],["Photorealism","Strong","Very strong","Very strong"],["Speed","Fast (Draft Mode)","Moderate","Moderate"],["Best use case","Teaching baseline / drafts","Production art","Production + collections"]].map((row,i)=>`
              <tr style="border-bottom:1px solid #f9fafb;background:${i%2===0?"#fff":"#fafafa"}">
                <td style="padding:11px 20px;color:#374151;font-weight:500">${row[0]}</td>
                <td style="padding:11px 16px;color:#6b7280">${row[1]}</td>
                <td style="padding:11px 16px;color:#374151">${row[2]}</td>
                <td style="padding:11px 16px;color:#065f46;font-weight:600">${row[3]}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </section>
    <p style="font-size:0.8rem;color:#9ca3af;margin:0">✦ V8.1 is the default for all lesson lanes in this playbook.</p>
  `;
}

/* ─── Generation carousel ───────────────────────────────── */
function carousel() {
  const lesson = lessonById(state.carouselLessonId);
  if (!lesson) return "";
  const slides = getCarouselSlides(lesson, state.carouselVersion);
  const idx = Math.max(0, Math.min(state.carouselIdx, slides.length - 1));
  const slide = slides[idx];
  if (!slide) return "";

  const zipEntry = (lessonZips[lesson.id] ?? []).find(z => z.key === state.carouselVersion);
  const vLabel = zipEntry ? zipEntry.version : state.carouselVersion.toUpperCase();

  const dot = (i) => `
    <button type="button" data-action="carousel-dot" data-idx="${i}"
      style="width:${i===idx?20:6}px;height:6px;border-radius:3px;cursor:pointer;transition:all 200ms;
             background:${i===idx?"#fff":"rgba(255,255,255,0.25)"}">
    </button>`;

  const navBtn = (action, icon) => `
    <button type="button" data-action="${action}"
      style="width:48px;height:48px;display:flex;align-items:center;justify-content:center;flex-shrink:0;
             background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:50%;
             color:rgba(255,255,255,0.7);cursor:pointer;transition:all 140ms"
      onmouseover="this.style.background='rgba(255,255,255,0.18)';this.style.color='#fff'"
      onmouseout="this.style.background='rgba(255,255,255,0.08)';this.style.color='rgba(255,255,255,0.7)'">
      ${icon}
    </button>`;

  const prevIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`;
  const nextIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;

  const url = assetUrl(slide.img);
  const alt = escapeAttribute(`${lesson.title} ${slide.label}`);

  return `
    <div data-action="close-carousel" style="position:fixed;inset:0;z-index:40;background:rgba(10,10,10,0.97);display:flex;flex-direction:column;overflow:hidden">

      <!-- Header -->
      <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 20px;border-bottom:1px solid rgba(255,255,255,0.07);flex-shrink:0">
        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-size:0.9rem;font-weight:700;color:#fff">${escapeHtml(lesson.title)}</span>
          <span style="font-size:0.75rem;font-weight:600;padding:2px 10px;background:rgba(255,255,255,0.1);border-radius:999px;color:rgba(255,255,255,0.6)">${escapeHtml(vLabel)}</span>
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <span style="font-size:0.78rem;color:rgba(255,255,255,0.3)">${escapeHtml(vLabel)}</span>
          <button type="button" data-action="close-carousel" aria-label="Close"
            style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.1);border-radius:8px;color:rgba(255,255,255,0.6);cursor:pointer">
            ${icons.close}
          </button>
        </div>
      </div>

      <!-- Image area -->
      <div style="flex:1;min-height:0;display:flex;align-items:center;justify-content:center;gap:16px;padding:16px 20px">
        ${slides.length > 1 ? navBtn("carousel-prev", prevIcon) : `<div style="width:48px"></div>`}
        <img src="${url}" alt="${alt}"
          data-action="lightbox" data-src="${url}" data-alt="${alt}"
          style="max-width:100%;max-height:100%;object-fit:contain;border-radius:8px;cursor:zoom-in;box-shadow:0 16px 60px rgba(0,0,0,0.6)">
        ${slides.length > 1 ? navBtn("carousel-next", nextIcon) : `<div style="width:48px"></div>`}
      </div>

      <!-- Info card -->
      <div style="flex-shrink:0;padding:0 20px 16px;max-width:900px;width:100%;margin:0 auto">

        <!-- Slide dots + counter -->
        <div style="display:flex;align-items:center;gap:6px;justify-content:center;margin-bottom:14px">
          ${slides.map((_, i) => dot(i)).join("")}
          <span style="margin-left:8px;font-size:0.72rem;color:rgba(255,255,255,0.3)">${idx + 1} / ${slides.length}</span>
        </div>

        <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:16px 20px;display:grid;gap:10px">
          <div style="display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:8px">
            <strong style="font-size:0.95rem;font-weight:700;color:#fff">${escapeHtml(slide.label)}</strong>
            <a href="${url}" download style="display:inline-flex;align-items:center;gap:4px;font-size:0.75rem;font-weight:600;color:rgba(255,255,255,0.4);text-decoration:none;transition:color 140ms" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='rgba(255,255,255,0.4)'">${icons.download} Download image</a>
          </div>
          <p style="font-size:0.84rem;color:rgba(255,255,255,0.55);line-height:1.6;margin:0">${escapeHtml(slide.explanation)}</p>
          <div style="padding-top:10px;border-top:1px solid rgba(255,255,255,0.07)">
            <p style="font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.25);margin:0 0 6px">Prompt used (structured)</p>
            <p style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:0.8rem;color:rgba(255,255,255,0.65);line-height:1.7;margin:0">${escapeHtml(lesson.prompts.structured)}</p>
          </div>
        </div>

        <p style="text-align:center;font-size:0.7rem;color:rgba(255,255,255,0.2);margin:10px 0 0">← → arrow keys to navigate &nbsp;·&nbsp; click image to zoom &nbsp;·&nbsp; Esc to close</p>
      </div>
    </div>
  `;
}

/* ─── Moodboard drawer ──────────────────────────────────── */
function moodboardDrawer(lesson) {
  const srcData = moodboardSources[lesson.id] ?? {};
  const sources = srcData.sources ?? [];
  const srefSrc = srcData.srefSource ?? null;
  return `
    <div style="position:fixed;inset:0;z-index:30;display:flex;justify-content:flex-end;background:rgba(0,0,0,0.5)" data-action="close-drawer" role="presentation">
      <aside style="width:min(780px,100%);height:100%;display:flex;flex-direction:column;background:#111110;overflow:hidden;box-shadow:-20px 0 60px rgba(0,0,0,0.4)"
        role="dialog" aria-modal="true" aria-labelledby="drawer-title">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 24px;border-bottom:1px solid rgba(255,255,255,0.07);flex-shrink:0">
          <div>
            <p style="font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.3);margin:0 0 4px">Moodboard Sources</p>
            <h2 id="drawer-title" style="font-size:1.3rem;font-weight:800;color:#fff;margin:0">${escapeHtml(lesson.title)}</h2>
          </div>
          <button type="button" data-action="close-drawer" aria-label="Close"
            style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.1);border-radius:8px;color:rgba(255,255,255,0.7);cursor:pointer">
            ${icons.close}
          </button>
        </div>
        <div style="flex:1;overflow-y:auto;padding:24px">
          <figure style="margin:0 0 24px">
            <img src="${assetUrl(lesson.moodboard.image)}" alt="${escapeAttribute(lesson.title+' compiled moodboard')}"
              data-action="lightbox" data-src="${assetUrl(lesson.moodboard.image)}" data-alt="${escapeAttribute(lesson.title+' compiled moodboard')}"
              style="width:100%;max-height:280px;object-fit:contain;border-radius:12px;border:1px solid rgba(255,255,255,0.08);background:#1a1a18;display:block;cursor:zoom-in">
            <figcaption style="margin-top:8px;font-size:0.8rem;color:rgba(255,255,255,0.35)">Compiled moodboard</figcaption>
          </figure>
          ${srefSrc ? `
            <div style="margin-bottom:24px;padding:16px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-left:3px solid #d97706;border-radius:10px">
              <p style="font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#fbbf24;margin:0 0 10px">SREF Source — Style Reference Image</p>
              <div style="display:flex;align-items:flex-start;gap:14px;flex-wrap:wrap">
                <div class="img-wrap" style="flex-shrink:0;width:120px">
                  <img src="${assetUrl(srefSrc)}" alt="${escapeAttribute(lesson.title+' SREF source')}" loading="lazy"
                    data-action="lightbox" data-src="${assetUrl(srefSrc)}" data-alt="${escapeAttribute(lesson.title+' SREF source')}"
                    style="width:100%;border-radius:8px;border:1px solid rgba(255,255,255,0.1);background:#1e1e1c;display:block;cursor:zoom-in">
                  <a href="${assetUrl(srefSrc)}" download class="dl-btn">${icons.download} Download</a>
                </div>
                <p style="font-size:0.82rem;color:rgba(255,255,255,0.5);line-height:1.6;margin:0;flex:1;min-width:180px">This is the image used as the style reference (--sref) for all SREF outputs in this lane. Drop it into your Midjourney prompt to recreate the look.</p>
              </div>
            </div>
          ` : ""}
          <p style="font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.3);margin:0 0 12px">Moodboard Source Images</p>
          <div class="drawer-src-cols" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px">
            ${sources.map((src, i) => {
              const url = assetUrl(src);
              const alt = escapeAttribute(`${lesson.title} source ${i+1}`);
              return `
                <div class="img-wrap">
                  <img src="${url}" alt="${alt}" loading="lazy" data-action="lightbox" data-src="${url}" data-alt="${alt}"
                    style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;border:1px solid rgba(255,255,255,0.1);background:#1e1e1c;display:block;cursor:zoom-in">
                  <a href="${url}" download class="dl-btn">${icons.download} Download</a>
                </div>`;
            }).join("")}
          </div>
        </div>
      </aside>
    </div>
  `;
}

/* ─── Lightbox ──────────────────────────────────────────── */
function lightbox() {
  return `
    <div data-action="close-lightbox" style="position:fixed;inset:0;z-index:50;background:rgba(0,0,0,0.92);overflow:hidden;cursor:zoom-out">
      <button type="button" data-action="close-lightbox" aria-label="Close"
        style="position:fixed;top:12px;right:12px;width:40px;height:40px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);border-radius:999px;color:#fff;cursor:pointer;z-index:51">
        ${icons.close}
      </button>
      <div id="lb-stage" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;overflow:hidden">
        <img src="${state.lightboxSrc}" alt="${escapeAttribute(state.lightboxAlt)}" data-lightbox-img data-action="lightbox-stop"
          style="max-width:92vw;max-height:92vh;width:auto;height:auto;object-fit:contain;border-radius:6px;box-shadow:0 24px 80px rgba(0,0,0,0.6);display:block;user-select:none;-webkit-user-drag:none;cursor:default;transform-origin:center center">
      </div>
      <p style="position:fixed;bottom:14px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:0.72rem;color:rgba(255,255,255,0.28);pointer-events:none;margin:0">
        Scroll to zoom &nbsp;·&nbsp; drag to pan &nbsp;·&nbsp; double-click to reset
      </p>
    </div>
  `;
}

/* ─── Events ────────────────────────────────────────────── */
function bindEvents(root) {
  root.querySelectorAll("[data-action]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const a = el.dataset.action;
      if (a === "navigate")          navigate(el.dataset.section);
      if (a === "toggle-menu")       setState({ menuOpen: !state.menuOpen });
      if (a === "formula")           setState({ activeFormulaPart: el.dataset.formula });
      if (a === "set-version")       el.dataset.lesson === "photo" ? setState({ photoVersion: el.dataset.version }) : setState({ paintingVersion: el.dataset.version });
      if (a === "set-asset-filter")  setState({ assetFilter: el.dataset.filter });
      if (a === "copy")              copyPrompt(el.dataset.copyKey, el.dataset.copyValue);
      if (a === "open-drawer")       setState({ drawerLessonId: el.dataset.lesson });
      if (a === "close-drawer")      setState({ drawerLessonId: "" });
      if (a === "open-carousel")     setState({ carouselLessonId: el.dataset.lesson, carouselVersion: el.dataset.version, carouselIdx: 0 });
      if (a === "close-carousel")    setState({ carouselLessonId: "", carouselVersion: "", carouselIdx: 0 });
      if (a === "carousel-prev")     { e.stopPropagation(); carouselNav(-1); return; }
      if (a === "carousel-next")     { e.stopPropagation(); carouselNav(1); return; }
      if (a === "carousel-dot")      { e.stopPropagation(); setState({ carouselIdx: Number(el.dataset.idx) }); return; }
      if (a === "lightbox")          setState({ lightboxSrc: el.dataset.src, lightboxAlt: el.dataset.alt ?? "" });
      if (a === "close-lightbox")    setState({ lightboxSrc: "", lightboxAlt: "" });
      if (a === "lightbox-stop")     { /* noop — prevents backdrop close when clicking image */ }
      e.stopPropagation();
    });
  });
  const drawer = root.querySelector("[role='dialog']");
  if (drawer) drawer.addEventListener("click", (e) => e.stopPropagation());

  /* ── Lightbox zoom / pan ─────────────────────────────── */
  const lbImg = root.querySelector("[data-lightbox-img]");
  if (lbImg) {
    let scale = 1, tx = 0, ty = 0, dragging = false, lastX = 0, lastY = 0;
    const stage = document.getElementById("lb-stage");

    const apply = () => {
      lbImg.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      lbImg.style.cursor = scale > 1 ? (dragging ? "grabbing" : "grab") : "default";
    };

    stage.addEventListener("wheel", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
      scale = Math.max(0.8, Math.min(10, scale * factor));
      if (scale < 1.05) { scale = 1; tx = 0; ty = 0; }
      apply();
    }, { passive: false });

    lbImg.addEventListener("mousedown", (e) => {
      if (scale > 1) {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        e.preventDefault();
        apply();
      }
    });

    const onMove = (e) => {
      if (!dragging) return;
      tx += e.clientX - lastX;
      ty += e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      apply();
    };
    const onUp = () => { if (dragging) { dragging = false; apply(); } };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);

    lbImg.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      scale = 1; tx = 0; ty = 0;
      apply();
    });
  }
}

init().catch((err) => {
  document.getElementById("root").innerHTML = `
    <div style="min-height:100vh;display:grid;place-items:center;padding:32px;background:#f0f0ec;font-family:Inter,sans-serif">
      <div><h1 style="margin:0 0 8px;font-size:1.5rem;color:#111">Could not load the playbook.</h1><p style="color:#6b7280">${escapeHtml(err.message)}</p></div>
    </div>
  `;
});
