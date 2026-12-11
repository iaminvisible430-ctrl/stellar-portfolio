const d = window.PORTFOLIO;
const $ = (id) => document.getElementById(id);
const el = (tag, text, parent) => {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  parent.append(n);
  return n;
};

$("intro").textContent = d.intro;
$("bio").textContent = d.bio;
d.skills.forEach((s) => el("li", s, $("skills")));

d.projects.forEach((p) => {
  const row = el(p.url ? "a" : "article", "", $("projects"));
  row.className = "project";
  if (p.url) row.href = p.url;
  row.style.setProperty("--c", p.color);
  const copy = el("div", "", row);
  el("h3", p.title, copy);
  el("p", p.text, copy);
  el("div", "", row).className = "art";
});

$("email").textContent = d.email;
$("email").href = "mailto:" + d.email;
Object.entries(d.links).forEach(([label, url]) => (el("a", label, $("links")).href = url));

// Hero: letters swell as the pointer gets close.
const h1 = $("name");
h1.setAttribute("aria-label", d.name);
const letters = [];
d.name.split(" ").forEach((word) => {
  const line = el("span", "", h1);
  line.className = "word";
  line.setAttribute("aria-hidden", "true");
  [...word].forEach((c) => letters.push(el("span", c, line)));
});

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addEventListener("pointermove", (e) => {
    letters.forEach((l) => {
      const r = l.getBoundingClientRect();
      const dist = Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2);
      const near = Math.max(0, 1 - dist / 350);
      l.style.fontVariationSettings = `"wght" ${800 - near * 560}, "wdth" ${100 - near * 25}`;
    });
  });
}
