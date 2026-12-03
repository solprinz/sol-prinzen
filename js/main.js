/* LÓGICA DEL PORTFOLIO: arma las tarjetas, los filtros, el botón de copiar mail y la flecha de volver arriba.
   Usa la lista PROJECTS de projects.js. Funciona en español e inglés: elige el idioma según <html lang="..."> de cada página. */

const LANG = document.documentElement.lang === "en" ? "en" : "es";
const TXT = {
  es: {
    all: "Todos",
    real: "Proyecto real",
    demo: "Ver demo",
    code: "Código",
    shot: "Captura de ",
    copied: "¡Mail copiado!",
  },
  en: {
    all: "All",
    real: "Real project",
    demo: "View demo",
    code: "Code",
    shot: "Screenshot of ",
    copied: "Email copied!",
  },
}[LANG];

/* En la página en inglés, cada proyecto usa los textos de su bloque en:{...} (si no lo tiene, queda en español). */
const tr = (p) => (LANG === "en" && p.en ? { ...p, ...p.en } : p);

const $ = (s) => document.querySelector(s);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
};
const link = (href, label, cls) => {
  const a = el("a", cls, label);
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
};

function card(raw) {
  const p = tr(raw);
  const c = el("article", "card");
  const m = el("div", p.shot === "mobile" ? "media mobile" : "media");
  if (p.real) m.append(el("span", "badge", TXT.real));
  m.append(el("b", "", p.title.charAt(0)));
  if (p.img) {
    const i = el("img");
    i.src = p.img;
    i.alt = TXT.shot + p.title;
    i.loading = "lazy";
    i.onerror = () => i.remove();
    i.onload = () => {
      if (p.shot === "mobile") m.querySelector("b")?.remove();
    };
    m.append(i);
  }
  const b = el("div", "body");
  b.append(el("h3", "", p.title), el("p", "", p.desc));
  if (p.role) b.append(el("p", "role-line", p.role));
  if (p.note) b.append(el("p", "note", p.note));
  const t = el("div", "tags");
  (p.stack || []).forEach((s) => t.append(el("span", "", s)));
  b.append(t);
  const l = el("div", "links");
  if (p.demo) l.append(link(p.demo, p.demoLabel || TXT.demo, "go"));
  if (p.code) l.append(link(p.code, TXT.code));
  b.append(l);
  c.append(m, b);
  return c;
}

let active = "all";
function render() {
  const g = $("#grid");
  g.replaceChildren();
  PROJECTS.filter((p) => active === "all" || p.types.includes(active)).forEach(
    (p) => g.append(card(p)),
  );
}
function filters() {
  const f = $("#filters");
  const types = ["all", ...new Set(PROJECTS.flatMap((p) => p.types))];
  types.forEach((t) => {
    const b = el("button", "chip", t === "all" ? TXT.all : t);
    b.type = "button";
    b.dataset.type = t;
    b.setAttribute("aria-pressed", t === active);
    b.onclick = () => {
      active = t;
      f.querySelectorAll(".chip").forEach((x) =>
        x.setAttribute("aria-pressed", x.dataset.type === t),
      );
      render();
    };
    f.append(b);
  });
}
filters();
render();

/* Botón de copiar mail (solo si existe en la página) */
const copyBtn = $("#copy");
if (copyBtn)
  copyBtn.onclick = async () => {
    const msg = $("#copied");
    try {
      await navigator.clipboard.writeText("solagustina.pr@gmail.com");
      msg.textContent = TXT.copied;
    } catch (e) {
      msg.textContent = "solagustina.pr@gmail.com";
    }
  };

/* Flecha de volver arriba: aparece al bajar un poco */
const toTop = $(".to-top");
if (toTop)
  addEventListener("scroll", () =>
    toTop.classList.toggle("show", scrollY > 400),
  );
