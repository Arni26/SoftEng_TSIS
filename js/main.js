// Contact links shown on contact.html (leave a value empty to hide it).
const CONTACT = { email: "a_adilkhan@kbtu.kz", telegram: "https://t.me/Arni_210", github: "https://github.com/Arni26" };
const LABELS = { email: "Email", telegram: "Telegram", github: "GitHub" };
const SUPPORTED = ["kk", "ru", "en"];
const page = document.body.dataset.page;

function getSaved() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }
function save(l) { try { localStorage.setItem("lang", l); } catch (e) {} }

function setLang(lang) {
  if (!SUPPORTED.includes(lang)) lang = "en";
  const t = TRANSLATIONS[lang];
  document.documentElement.lang = lang;
  document.title = page === "home" ? t.meta_title : t["nav_" + page] + " — " + t.name;
  document.querySelector('meta[name="description"]').content = t.meta_desc;
  document.querySelectorAll("[data-i18n]").forEach(el => { const v = t[el.dataset.i18n]; if (v !== undefined) el.textContent = v; });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { const v = t[el.dataset.i18nAlt]; if (v !== undefined) el.alt = v; });
  document.querySelectorAll(".langs button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  save(lang);
}

function renderContacts() {
  const ul = document.getElementById("links");
  if (!ul) return;
  for (const k in CONTACT) {
    const v = CONTACT[k].trim();
    if (!v) continue;
    const li = document.createElement("li"), a = document.createElement("a");
    a.href = k === "email" ? "mailto:" + v : v;
    a.textContent = LABELS[k];
    if (k !== "email") { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    li.appendChild(a); ul.appendChild(li);
  }
}

document.querySelectorAll("nav a").forEach(a => { if (a.dataset.page === page) a.setAttribute("aria-current", "page"); });
document.querySelectorAll(".langs button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
renderContacts();
const nav = (navigator.language || "en").slice(0, 2);
setLang(getSaved() || (SUPPORTED.includes(nav) ? nav : "en"));
