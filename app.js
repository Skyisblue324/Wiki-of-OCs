const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const DEPTH = typeof DEPTHS === "undefined" ? [] : DEPTHS; // the seven exclusive characters
const DP = typeof DEPTHS_PAGE === "undefined" ? {} : DEPTHS_PAGE;
DEPTH.forEach(c => { c._depth = true; });
const byId = Object.fromEntries([...CHARACTERS, ...DEPTH].map(c => [c.id, c])); // everyone, so [[links]] work everywhere
const href = c => (c._depth ? `#/depths/${c.id}` : `#/c/${c.id}`);
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];
// [[id]] becomes a link to that character
const rich = t => esc(t).replace(/\[\[(.+?)\]\]/g, (m, id) => byId[id] ? `<a href="${href(byId[id])}">${esc(byId[id].name)}</a>` : esc(id));
const plain = t => esc(String(t).replace(/\[\[(.+?)\]\]/g, (m, id) => byId[id] ? byId[id].name : id));
const state = { q: "", cat: "All", sort: "name" };
const updates = [...UPDATES].sort((a, b) => b.date.localeCompare(a.date));
const cats = [...new Set([...Object.keys(CATEGORIES), ...CHARACTERS.map(c => c.category).filter(Boolean)])];
const tint = k => esc(CATEGORIES[k] || "#9b9ba6");
const tintOf = c => (c._depth ? esc(c.color || "#b0a0a8") : tint(c.category));
const fmtDate = d => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const goRandom = () => { location.hash = "#/c/" + CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)].id; };
const seed = id => [...id].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 3;
const form = (c, alt) => (alt && c.alter ? { ...c, ...c.alter } : c); // alter ego overrides the main form
const sorters = {
  name: (a, b) => a.name.localeCompare(b.name),
  category: (a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name),
  status: (a, b) => a.status.localeCompare(b.status) || a.name.localeCompare(b.name),
};

const FX = ["nature", "galactic", "celestial", "tech", "pride", "greed", "lust", "envy", "gluttony", "wrath", "sloth"]; // each category can have its own motion
// Optional: a CATEGORY_FX = { "My Category": "tech" } object in characters.js maps your own categories to an effect
const fxOf = k => { const o = typeof CATEGORY_FX !== "undefined" ? CATEGORY_FX : {}; const v = o[k] || String(k).toLowerCase(); return FX.includes(v) ? v : ""; };
const fxFor = c => { if (!c._depth) return fxOf(c.category); const v = String(c.sin).toLowerCase(); return FX.includes(v) ? v : ""; };
const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });

const gate = () => DEPTH.length ? `<div class="depth-gate"><a class="descend" href="#/depths">${esc(DP.button || "Descend")}<i class="chev"></i></a></div>` : "";

/* ---------- shared pieces ---------- */
const frame = (c, inner = "", hl = false) => { const fx = fxFor(c); return `<div class="frame g${seed(c.id)}${hl ? " hl" : ""}${fx ? " fx-" + fx : ""}${c.status === "Deceased" ? " is-gone" : ""}"><span class="geo"><i></i><i></i><i></i></span>${c.image ? `<img src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy" decoding="async" onload="this.classList.add('ok')" onerror="this.remove()">` : ""}${c.special || c._depth ? `<span class="shine"></span>` : ""}${fx ? `<span class="fxl"></span>` : ""}${inner}</div>`; };
const tile = (c, cls = "") => `
  <a class="tile ${cls}${c.special ? " special" : ""}" href="#/c/${c.id}" style="--tint:${tint(c.category)}">
    ${frame(c, `<div class="tops"><span><span class="chip"><i class="dot"></i>${esc(c.category)}</span></span>
      <span>${c.status !== "Alive" || c.alter ? `<span class="chip s">${c.status !== "Alive" ? esc(c.status) : "Alter ego"}</span>` : ""}${c.new ? `<span class="chip new">New</span>` : ""}</span></div>
      <div class="lab"><b>${esc(c.name)}</b><span>${esc(c.title)}</span><p>${plain(c.summary)}</p></div>`, true)}
  </a>`;
// link is optional: no link = plain info card. new: true adds a "New" label
const upCard = u => `
  <article class="up">
    <div class="meta"><span class="tagc">${esc(u.tag || "Update")}</span>${u.new ? `<span class="tagc new">New</span>` : ""}<time>${fmtDate(u.date)}</time></div>
    <h3>${esc(u.title)}</h3><p>${esc(u.text)}</p>
    ${u.link ? `<a href="${esc(u.link)}">Read more</a>` : ""}
  </article>`;

/* ---------- header ---------- */
function initHeader() {
  const logo = WIKI.logo ? `<img class="logo" src="${esc(WIKI.logo)}" alt="" onerror="this.remove()">` : "";
  $("#brand").innerHTML = `${logo}<span>${esc(WIKI.title)}</span>`;
  if (WIKI.logo) { const ic = document.createElement("link"); ic.rel = "icon"; ic.href = WIKI.logo; document.head.appendChild(ic); }
}
function setNav(page) {
  document.querySelectorAll("header nav a").forEach(a => a.dataset.p === page ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
}

/* ---------- home ---------- */
function renderHome() {
  document.title = WIKI.title;
  setNav("home");
  const top = updates[0], more = updates.slice(1, 4);
  const base = [...CHARACTERS].sort(sorters.name);
  const cast = Array.from({ length: Math.max(1, Math.ceil(8 / base.length)) }, () => base).flat(); // repeat so the loop never runs out
  $("#app").innerHTML = `
    <section class="hero${WIKI.banner ? "" : " nobanner"}">
      <div class="hero-img" id="himg"></div>
      <div class="hero-in">
        <div>
          <h1 class="hero-title">${esc(WIKI.title)}</h1>
          <p class="lede">${esc(WIKI.tagline)}</p>
          <div class="actions">
            <a class="btn solid" href="#/characters">Meet the characters</a>
            <button class="btn" id="rand2" type="button">Random</button>
            ${WIKI.subscribeUrl ? `<a class="btn" href="${esc(WIKI.subscribeUrl)}" target="_blank" rel="noopener">Subscribe</a>` : ""}
          </div>
        </div>
        ${top ? upCard(top) : ""}
      </div>
    </section>
    <div class="wrap">
      <section class="sec">
        <div class="sec-h"><h2 class="t">The cast</h2><a href="#/characters">See everyone</a></div>
        <div class="marquee" style="--dur:${Math.max(40, cast.length * 5)}s"><div class="track">
          ${cast.map(c => tile(c, "mini")).join("")}
          <span class="dup" aria-hidden="true">${cast.map(c => tile(c, "mini").replace("<a ", '<a tabindex="-1" ')).join("")}</span>
        </div></div>
      </section>
      <section class="sec">
        <div class="sec-h"><h2 class="t">Where they come from</h2></div>
        <div class="cats">${cats.map(k => { const n = CHARACTERS.filter(c => c.category === k).length;
          const fx = fxOf(k);
          return `<a class="cat${fx ? " fx-" + fx : ""}" href="#/characters" data-f="${esc(k)}" style="--tint:${tint(k)}">${fx ? `<span class="fxl"></span>` : ""}<b>${esc(k)}</b><span>${n} ${n === 1 ? "character" : "characters"}</span></a>`; }).join("")}</div>
      </section>
      ${more.length ? `<section class="sec"><div class="sec-h"><h2 class="t">Earlier updates</h2><a href="#/updates">All updates</a></div><div class="ups">${more.map(upCard).join("")}</div></section>` : ""}
      <p class="foot">${CHARACTERS.length} characters in ${cats.length} categories${top ? `. Last updated ${fmtDate(top.date)}.` : "."}</p>
      ${gate()}
    </div>`;
  const cols = Object.values(CATEGORIES);
  const mix = (c, p) => `color-mix(in srgb,${c} ${p}%,transparent)`;
  const fallback = `radial-gradient(50% 65% at 14% 28%,${mix(cols[0] || "#555", 42)},transparent),radial-gradient(45% 60% at 86% 14%,${mix(cols[1] || "#444", 38)},transparent),radial-gradient(50% 70% at 68% 96%,${mix(cols[2] || "#666", 30)},transparent)`;
  $("#himg").style.setProperty("--banner-bg", WIKI.banner ? `url("${WIKI.banner}"), ${fallback}` : fallback);
  if (WIKI.bannerPosition) $("#himg").style.setProperty("--banner-pos", WIKI.bannerPosition); // optional, e.g. "right center"
  if (WIKI.bannerMobile) $("#himg").style.setProperty("--banner-bg-m", `url("${WIKI.bannerMobile}"), ${fallback}`); // optional phone version
  $("#rand2").onclick = goRandom;
  document.querySelectorAll(".cat").forEach(a => a.onclick = () => { state.cat = a.dataset.f; state.q = ""; $("#q").value = ""; });
}

/* ---------- updates ---------- */
function renderUpdates() {
  document.title = `Updates | ${WIKI.title}`;
  setNav("updates");
  $("#app").innerHTML = `<div class="wrap page"><h1 class="t">Updates</h1>
    <div class="ups col">${updates.length ? updates.map(upCard).join("") : `<p class="empty">No updates yet.</p>`}</div></div>`;
}

/* ---------- directory ---------- */
function filtered() {
  const q = state.q.trim().toLowerCase();
  return CHARACTERS
    .filter(c => state.cat === "All" || c.category === state.cat)
    .filter(c => !q || [c.name, c.title, c.category, c.summary, c.alter?.name, ...Object.values(c.info || {}), ...(c.tags || [])].join(" ").toLowerCase().includes(q))
    .sort(sorters[state.sort]);
}
function renderList() {
  document.title = `Characters | ${WIKI.title}`;
  setNav("characters");
  const list = filtered();
  $("#app").innerHTML = `
    <div class="wrap page">
      <h1 class="t">Characters</h1>
      <div class="tabs" role="group" aria-label="Filter by category">
        ${["All", ...cats].map(k => `<button type="button" data-f="${esc(k)}" style="--tint:${k === "All" ? "#9b9ba6" : tint(k)}" aria-pressed="${k === state.cat}">${esc(k)}</button>`).join("")}
      </div>
      <div class="tools">
        <span>${list.length} of ${CHARACTERS.length}</span>
        <label>Sort by <select id="sort">${["name", "category", "status"].map(s => `<option value="${s}" ${s === state.sort ? "selected" : ""}>${s}</option>`).join("")}</select></label>
      </div>
      ${list.length ? `<div class="grid">${list.map(c => tile(c)).join("")}</div>` : `<p class="empty">Nothing matches “${esc(state.q)}”. Try another word or pick All.</p>`}
      ${gate()}
    </div>`;
  document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => { state.cat = b.dataset.f; renderList(); });
  $("#sort").onchange = e => { state.sort = e.target.value; renderList(); };
}

/* ---------- character page ---------- */
function section(s) {
  const paras = [].concat(s.text || []).map(p => `<p>${rich(p)}</p>`).join("");
  const list = s.list ? `<ul>${s.list.map(i => `<li>${rich(i)}</li>`).join("")}</ul>` : "";
  const quote = s.quote ? `<blockquote>${rich(s.quote)}${s.by ? `<cite>${esc(s.by)}</cite>` : ""}</blockquote>` : "";
  const tl = s.timeline ? `<dl class="tl">${s.timeline.map(([w, e]) => `<div class="ev"><dt>${esc(w)}</dt><dd>${rich(e)}</dd></div>`).join("")}</dl>` : "";
  return `<section class="card-s"><h2>${esc(s.h)}</h2><div class="body">${paras}${list}${quote}${tl}</div></section>`;
}
function renderChar(id, alt, depth = false) {
  setNav(depth ? "" : "characters");
  const base = byId[id];
  if (!base || !!base._depth !== depth) return renderNotFound(`No character with the id “${id}” yet.`);
  const hasAlt = !!base.alter, isAlt = hasAlt && alt, c = form(base, isAlt);
  document.title = `${c.name} | ${WIKI.title}`;
  document.documentElement.style.setProperty("--sb", (c._depth ? c.color : CATEGORIES[c.category]) || "#4a4a57");
  const sorted = depth ? [...DEPTH] : [...CHARACTERS].sort(sorters.name);
  const i = sorted.indexOf(base), prev = sorted[i - 1], next = sorted[i + 1];
  const rel = (c.relations || []).filter(r => byId[r.id]);
  $("#app").innerHTML = `
    <div class="wrap page">
      ${depth ? `<a class="back" href="#/depths">Back to the Depths</a>` : `<a class="back" href="#/characters">All characters</a>`}
      <div class="sheet" style="--tint:${tintOf(c)}">
        ${c._depth ? `<div class="ghost" aria-hidden="true">${esc(String(c.sin || "").charAt(0))}</div>` : ""}
        <div class="left live ${c.special || c._depth ? "special" : ""}">${frame(c)}</div>
        <article>
          ${hasAlt ? `<div class="switch" role="group" aria-label="Form">
            <a href="${href(base)}" ${!isAlt ? 'aria-current="true"' : ""}>${esc(base.name)}</a>
            <a href="${href(base)}/alter" ${isAlt ? 'aria-current="true"' : ""}>${esc(base.alter.label || base.alter.name || "Alter ego")}</a></div>` : ""}
          <div class="badges"><span class="badge"><i class="dot"></i>${esc(c._depth ? c.sin : c.category)}</span><span class="badge n">${esc(c.status)}</span>${c.new ? `<span class="badge new">New</span>` : ""}</div>
          <h1 class="name">${esc(c.name)}</h1>
          <p class="role">${esc(c.title)}</p>
          <p class="lead">${rich(c.summary)}</p>
          ${Object.keys(c.info || {}).length ? `<div class="stats">${Object.entries(c.info).map(([k, v]) => `<div class="stat"><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join("")}</div>` : ""}
          ${(c.sections || []).map(section).join("")}
          ${rel.length ? `<div class="side"><h3>Relations</h3><div class="rels">${rel.map(r => `<a href="${href(byId[r.id])}">${esc(byId[r.id].name)}<small>${esc(r.label)}</small></a>`).join("")}</div></div>` : ""}
          ${(c.tags || []).length ? `<div class="side"><h3>Tags</h3><div class="tags">${c.tags.map(t => `<a href="#/characters" data-tag="${esc(t)}">#${esc(t)}</a>`).join("")}</div></div>` : ""}
          <div class="pn">
            ${prev ? `<a class="pill" href="${href(prev)}">Previous: ${esc(prev.name)}</a>` : "<span></span>"}
            ${next ? `<a class="pill" href="${href(next)}">Next: ${esc(next.name)}</a>` : ""}
          </div>
        </article>
      </div>
    </div>`;
  document.querySelectorAll("[data-tag]").forEach(a => a.onclick = () => { state.q = a.dataset.tag; state.cat = "All"; $("#q").value = state.q; });
}

/* ---------- the depths ---------- */
function renderDepths() {
  document.title = `${DP.title || "The Depths"} | ${WIKI.title}`;
  setNav("");
  const back = `<a class="ascend" href="#/"><i class="chev rise"></i>${esc(DP.back || "Ascend")}</a>`;
  $("#app").innerHTML = `
    <div class="wrap page">
      <div class="d-head">
        <h1 class="t">${esc(DP.title || "The Depths")}</h1>
        ${DP.text ? `<p>${esc(DP.text)}</p>` : ""}
        ${back}
      </div>
      <div class="ladder">${DEPTH.map((c, i) => `
        <a class="rung special" href="${href(c)}" style="--tint:${tintOf(c)};--n:${i}">
          <span class="num">${ROMAN[i] || i + 1}</span>
          <span><small>${esc(c.sin)}</small><b>${esc(c.name)}</b><em>${esc(c.title)}</em></span>
          ${frame(c)}
        </a>`).join("")}</div>
      <div class="depth-gate">${back}</div>
    </div>`;
}

/* ---------- about ---------- */
function renderAbout() {
  const A = typeof ABOUT === "undefined" ? {} : ABOUT;
  document.title = `${A.title || "About"} | ${WIKI.title}`;
  setNav("about");
  const links = (A.links || []).filter(l => /^(https?:|mailto:)/.test(l.url));
  $("#app").innerHTML = `
    <div class="wrap page about">
      <div class="txt">
        <h1 class="t">${esc(A.title || "About me")}</h1>
        ${[].concat(A.text || []).map(p => `<p>${rich(p)}</p>`).join("")}
        ${links.length ? `<div class="links">${links.map(l => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>` : ""}
      </div>
      <div class="about-img"><div class="frame g1"><span class="geo"><i></i><i></i><i></i></span>${A.image ? `<img src="${esc(A.image)}" alt="" decoding="async" onload="this.classList.add('ok')" onerror="this.remove()">` : ""}</div></div>
    </div>`;
}

/* ---------- not found ---------- */
function nfFallback(img) { const d = document.createElement("div"); d.className = "nf-geo"; d.innerHTML = "<i></i><i></i><i></i>"; img.replaceWith(d); }
function renderNotFound(msg) {
  document.title = `Not found | ${WIKI.title}`;
  setNav("");
  const src = WIKI.notFoundImage ?? "img/404.png";
  $("#app").innerHTML = `
    <div class="wrap page nf">
      ${src ? `<img class="nf-img" src="${esc(src)}" alt="" onerror="nfFallback(this)">` : `<div class="nf-geo"><i></i><i></i><i></i></div>`}
      <h1 class="nf-t">Page not found</h1>
      <p class="nf-m">${esc(WIKI.notFoundMessage || msg)}</p>
      <div class="actions"><a class="btn solid" href="#/">Back home</a><a class="btn" href="#/characters">Browse characters</a></div>
    </div>`;
}

/* ---------- router & events ---------- */
let lastChar = "";
function route() {
  const h = location.hash, m = h.match(/^#\/c\/([^/]+)(?:\/(alter))?$/);
  if (m) {
    const id = decodeURIComponent(m[1]);
    renderChar(id, !!m[2]);
    if (id !== lastChar) toTop(); // switching form keeps your scroll position
    lastChar = id;
    return;
  }
  const d = h.match(/^#\/depths\/([^/]+)(?:\/(alter))?$/);
  if (d) {
    const id = decodeURIComponent(d[1]);
    renderChar(id, !!d[2], true);
    if (id !== lastChar) toTop();
    lastChar = id;
    return;
  }
  lastChar = "";
  document.documentElement.style.removeProperty("--sb");
  if (h === "#/characters") renderList();
  else if (h === "#/updates") { renderUpdates(); toTop(); }
  else if (h === "#/depths" && DEPTH.length) { renderDepths(); toTop(); }
  else if (h === "#/about") { renderAbout(); toTop(); }
  else if (["", "#", "#/"].includes(h)) { renderHome(); toTop(); }
  else { renderNotFound("That page doesn't exist."); toTop(); }
}
let qTimer;
$("#q").addEventListener("input", e => {
  state.q = e.target.value;
  clearTimeout(qTimer);
  qTimer = setTimeout(() => { if (location.hash === "#/characters") renderList(); else location.hash = "#/characters"; }, 90);
});
$("#rand").onclick = goRandom;
document.addEventListener("keydown", e => {
  const typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
  if (e.key === "/" && !typing) { e.preventDefault(); $("#q").focus(); }
  if (e.key === "Escape") document.activeElement.blur();
});
/* ---------- page transitions & scroll reveals ---------- */
const app = $("#app");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const RV_GROUPS = ".grid, .ladder, .cats, .ups, .sheet article, .about .txt, .nf"; // children appear one after another
const RV_SOLO = ".d-head, .page > h1.t, .page > .tabs, .page > .tools, .sec-h, .marquee, .foot, .left, .about-img";
let io, animateNext = false, navTok = 0;
function reveal() {
  io?.disconnect();
  if (!animateNext || !("IntersectionObserver" in window)) return;
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const el = e.target; el.classList.add("in-view"); io.unobserve(el); setTimeout(() => { el.removeAttribute("data-rv"); el.classList.remove("in-view"); el.style.removeProperty("--i"); }, 1300); } }), { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
  const add = (el, i = 0) => { el.setAttribute("data-rv", ""); el.style.setProperty("--i", Math.min(i, 8)); io.observe(el); };
  document.querySelectorAll(RV_GROUPS).forEach(g => [...g.children].forEach((c, i) => add(c, i)));
  document.querySelectorAll(RV_SOLO).forEach(el => add(el));
}
const isDepthHash = h => /^#\/depths(\/|$)/.test(h);
let traveling = false, renderedHash = "";
let aio;
function watchAnim() {
  aio?.disconnect();
  if (!("IntersectionObserver" in window)) return;
  aio = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("is-off", !e.isIntersecting)), { rootMargin: "80px" });
  document.querySelectorAll(".shine, .cat, .nf-img, .nf-geo").forEach(el => aio.observe(el));
}
function render(swap, mode) {
  animateNext = !swap && !reduce.matches;
  document.body.classList.toggle("depths", isDepthHash(location.hash));
  route();
  reveal();
  watchAnim();
  animateNext = false;
  renderedHash = location.hash;
  app.classList.remove("out", "in", "swap", "arrive-down", "arrive-up");
  if (!reduce.matches) { void app.offsetWidth; app.classList.add(mode || (swap ? "swap" : "in")); }
}
app.addEventListener("animationend", e => { if (e.target === app) app.classList.remove("in", "swap", "arrive-down", "arrive-up"); });

/* descending into / ascending out of the Depths: a veil sweeps across the screen */
const veil = document.createElement("div");
veil.id = "veil";
document.body.appendChild(veil);
function travel(down) {
  traveling = true;
  const root = document.documentElement;
  veil.className = ""; void veil.offsetWidth;
  veil.className = down ? "down" : "up";
  root.classList.add(down ? "falling" : "rising");
  setTimeout(() => { root.classList.remove("falling", "rising"); render(false, down ? "arrive-down" : "arrive-up"); }, 700);
  setTimeout(() => { veil.className = ""; traveling = false; if (renderedHash !== location.hash) go(); }, 1500);
}
function go() {
  if (traveling) return;
  const nextDepth = isDepthHash(location.hash);
  if (nextDepth !== document.body.classList.contains("depths") && !reduce.matches) return travel(nextDepth);
  const tok = ++navTok;
  const next = decodeURIComponent((location.hash.match(/^#\/(?:c|depths)\/([^/]+)/) || [])[1] || "");
  const same = !!lastChar && next === lastChar; // switching alter ego: no page exit, just a soft crossfade
  if (same || reduce.matches) return render(same);
  app.classList.add("out"); // exit, then render the next page
  setTimeout(() => { if (tok === navTok) render(false); }, 150);
}
window.addEventListener("hashchange", go);
const fitHeader = () => document.documentElement.style.setProperty("--hh", $("header").offsetHeight + "px");
let fhFrame;
window.addEventListener("resize", () => { cancelAnimationFrame(fhFrame); fhFrame = requestAnimationFrame(fitHeader); });
initHeader();
fitHeader();
document.fonts?.ready.then(fitHeader);
render(false);
