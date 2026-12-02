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

function card(p) {
  const c = el("article", "card");
  const m = el("div", p.shot === "mobile" ? "media mobile" : "media");
  if (p.real) m.append(el("span", "badge", "Proyecto real"));
  m.append(el("b", "", p.title.charAt(0)));
  if (p.img) {
    const i = el("img");
    i.src = p.img;
    i.alt = "Captura de " + p.title;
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
  if (p.demo) l.append(link(p.demo, p.demoLabel || "Ver demo", "go"));
  if (p.code) l.append(link(p.code, "Código"));
  b.append(l);
  c.append(m, b);
  return c;
}

let active = "Todos";
function render() {
  const g = $("#grid");
  g.replaceChildren();
  PROJECTS.filter(
    (p) => active === "Todos" || p.types.includes(active),
  ).forEach((p) => g.append(card(p)));
}
function filters() {
  const f = $("#filters");
  const types = ["Todos", ...new Set(PROJECTS.flatMap((p) => p.types))];
  types.forEach((t) => {
    const b = el("button", "chip", t);
    b.type = "button";
    b.setAttribute("aria-pressed", t === active);
    b.onclick = () => {
      active = t;
      f.querySelectorAll(".chip").forEach((x) =>
        x.setAttribute("aria-pressed", x.textContent === t),
      );
      render();
    };
    f.append(b);
  });
}
filters();
render();

$("#copy").onclick = async () => {
  const msg = $("#copied");
  try {
    await navigator.clipboard.writeText("solagustina.pr@gmail.com");
    msg.textContent = "¡Mail copiado!";
  } catch (e) {
    msg.textContent = "solagustina.pr@gmail.com";
  }
};
