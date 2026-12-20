/* =====================================================================
   PART 1: YOUR CONTENT. Edit everything in this part.
   ===================================================================== */
const CONFIG = {
  email: "muhammad.awaiss1132@gmail.com",          // shown in the contact section
  photo: "picture.png",                                // e.g. "images/awais.jpg"
  links: { linkedin: "https://www.linkedin.com/in/muhammad-awais-9020aa43b", github: "https://github.com/itx-awxis", facebook: "https://www.facebook.com/itxawxis" },   // paste full URLs
  githubUser: "",                           // e.g. "yourname" to list real public repos
  formEndpoint: "https://formspree.io/f/xppryzzr",                         // e.g. a Formspree URL, see README note in chat
  interests: ["Data Science", "Programming", "Technology", "Web Development", "Learning New Technologies"]
};

// Add a skill: add { name, icon } to a category. Add a category: add a new object.
const SKILLS = [
  { category: "Programming", items: [{ name: "C++", icon: "C++" }] },
  { category: "Web Development", items: [
    { name: "HTML", icon: "</>" }, { name: "CSS", icon: "CSS" },
    { name: "JavaScript", icon: "JS" }, { name: "WordPress", icon: "WP" }
  ] }
];

// Placeholder projects. Replace them, and set image/repo/live to real URLs.
const PROJECTS = [
  { title: "Aspire University", description: "A website for Aspire University, showcasing its programs and services.", tech: ["HTML", "CSS", "JavaScript"], image: "uni.png", repo: "https://itx-awxis.github.io/Demo-University-Website/", live: "https://itx-awxis.github.io/Demo-University-Website/", sample: true },
  { title: "Harbor Light Hotel", description: "A website for Harbor Light Hotel, showcasing its amenities and services.", tech: ["WordPress"], image: "hotel.png", repo: "https://itx-awxis.github.io/AICT-Project/", live: "https://itx-awxis.github.io/AICT-Project/", sample: true },
  { title: "Explore Pakistan", description: "A website for exploring the beauty of Pakistan.", tech: ["WordPress"], image: "explore-pakistan.png", repo: "https://itx-awxis.github.io/explore-pakistan/", live: "https://itx-awxis.github.io/explore-pakistan/", sample: true }
];

// Blog posts. To add one, copy an object, change the slug (unique, no spaces) and write your text.
// In "content": a normal string is a paragraph, a string starting with "## " is a heading.
// category must be: "Data Science", "Programming", "Technology" or "Personal Experiences".
const SAMPLE_TEXT = [
  "This is a sample article. Replace this text with your own writing.",
  "## A section heading",
  "Write your paragraphs here. Each string in the content list becomes one paragraph, so keep them short and easy to read.",
  "Share what you learned, what you tried, and what you would do differently next time."
];
const POSTS = [
  { slug: "sample-data-science", title: "Sample article: your first Data Science post", category: "Data Science", date: "2026-12-01", featured: true, sample: true, excerpt: "A placeholder for an article about data science.", content: SAMPLE_TEXT },
  { slug: "sample-programming", title: "Sample article: something you learned in programming", category: "Programming", date: "2026-11-20", featured: true, sample: true, excerpt: "A placeholder for an article about programming.", content: SAMPLE_TEXT },
  { slug: "sample-technology", title: "Sample article: a technology you are curious about", category: "Technology", date: "2026-11-10", sample: true, excerpt: "A placeholder for an article about technology.", content: SAMPLE_TEXT },
  { slug: "sample-experience", title: "Sample article: a personal experience", category: "Personal Experiences", date: "2026-11-01", sample: true, excerpt: "A placeholder for a personal story.", content: SAMPLE_TEXT },
  { slug: "sample-wordpress", title: "Sample article: building with WordPress", category: "Programming", date: "2026-10-15", sample: true, excerpt: "A placeholder for an article about WordPress.", content: SAMPLE_TEXT }
];

// Education. Edit dates and add earlier education as new items.
const EDUCATION = [
  { title: "BS Data Science", place: "University of the Punjab, Pakistan", date: "2026 – Present", status: "Current student", now: true },
  { title: "Intermediate in Computer Science (ICS)", place: "Aspire College Jhang", date: "2024 - 2026", status: "Completed", placeholder: true }
];

/* =====================================================================
   PART 2: SITE CODE. You normally don't need to change anything below.
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const BASE_TITLE = document.title;

// A link without a URL becomes a visibly disabled placeholder instead of a broken link.
function setLink(a, url) {
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; }
  else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); a.classList.add("is-placeholder"); a.title = "Add this link in script.js"; }
}

/* ---------- Scroll reveal and tilt ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
function watch(root = document) { $$(".reveal:not(.in)", root).forEach(el => reduce ? el.classList.add("in") : io.observe(el)); }
function tilt(root = document) {
  if (!fine || reduce) return;
  $$(".tilt", root).forEach(el => {
    if (el.dataset.tilt) return; el.dataset.tilt = 1;
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-4px)`;
    });
    el.addEventListener("mouseleave", () => el.style.transform = "");
  });
}
const refresh = root => { watch(root); tilt(root); };

/* ---------- Socials, photo, email ---------- */
const SOCIALS = [["linkedin", "LinkedIn", "in"], ["github", "GitHub", "gh"], ["facebook", "Facebook", "f"]];
$$(".socials").forEach(box => {
  box.innerHTML = SOCIALS.map(([, n, t]) => `<a class="soc" aria-label="${n}">${t}</a>`).join("");
  $$("a", box).forEach((a, i) => setLink(a, CONFIG.links[SOCIALS[i][0]]));
});
if (CONFIG.photo) $("#photo").innerHTML = `<img src="${esc(CONFIG.photo)}" alt="Portrait of Muhammad Awais" width="340" height="425" fetchpriority="high">`;
const mail = $("#emailLink"); mail.textContent = CONFIG.email; mail.href = "mailto:" + CONFIG.email;
$("#year").textContent = new Date().getFullYear();

/* ---------- Skills, projects, education ---------- */
$("#skillsGrid").innerHTML = SKILLS.map(g => `
  <div class="cat"><h3 class="reveal">${esc(g.category)}</h3><div class="cards three">
  ${g.items.map((s, i) => `<article class="card skill tilt reveal" style="--d:${i * 70}ms"><span class="ico" aria-hidden="true">${esc(s.icon)}</span><h4>${esc(s.name)}</h4></article>`).join("")}
  </div></div>`).join("");

$("#projectGrid").innerHTML = PROJECTS.map((p, i) => `
  <article class="card project tilt reveal" style="--d:${i * 80}ms">
    <div class="shot">${p.image ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy">` : "<span>Screenshot placeholder</span>"}</div>
    ${p.sample ? '<span class="badge">Placeholder project</span>' : ""}
    <h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
    <ul class="tags">${p.tech.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
    <div class="row" style="margin:0"><a class="btn small ghost" data-k="repo">GitHub</a><a class="btn small primary" data-k="live">Live Preview</a></div>
  </article>`).join("");
$$("#projectGrid .project").forEach((card, i) => $$("[data-k]", card).forEach(a => setLink(a, PROJECTS[i][a.dataset.k])));

$("#timeline").innerHTML = EDUCATION.map((e, i) => `
  <li class="card reveal${e.now ? " now" : ""}" style="--d:${i * 120}ms">
    ${e.placeholder ? '<span class="badge">Placeholder</span>' : ""}
    <h3>${esc(e.title)}</h3><p>${esc(e.place)}</p>
    <p class="meta"><span>${esc(e.date)}</span>${e.status ? `<span>${esc(e.status)}</span>` : ""}</p>
  </li>`).join("");

/* ---------- GitHub (real repos only when a username is set) ---------- */
setLink($("#ghProfile"), CONFIG.links.github);
(async function () {
  const box = $("#repos");
  if (!CONFIG.githubUser) { box.innerHTML = '<p class="note reveal">Set CONFIG.githubUser in script.js to list your real public repositories here.</p>'; return refresh(box); }
  try {
    const r = await fetch(`https://api.github.com/users/${encodeURIComponent(CONFIG.githubUser)}/repos?sort=updated&per_page=9`);
    if (!r.ok) throw 0;
    const list = (await r.json()).filter(x => !x.fork).slice(0, 6);
    box.innerHTML = list.length ? list.map((x, i) => `
      <a class="card tilt reveal" style="--d:${i * 70}ms" href="${esc(x.html_url)}" target="_blank" rel="noopener noreferrer">
        <h3>${esc(x.name)}</h3><p>${esc(x.description || "No description yet.")}</p>
        <p class="meta">${x.language ? `<span>${esc(x.language)}</span>` : ""}<span>${x.stargazers_count} stars</span></p></a>`).join("")
      : '<p class="note">No public repositories yet.</p>';
  } catch { box.innerHTML = '<p class="note">Could not load repositories from GitHub right now.</p>'; }
  refresh(box);
})();

/* ---------- Blog: search, filters, featured, article pages ---------- */
const CATS = ["All", "Data Science", "Programming", "Technology", "Personal Experiences"];
const state = { q: "", cat: "All" };
const fmt = d => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const mins = p => Math.max(1, Math.ceil(p.content.join(" ").split(/\s+/).length / 200));
const byDate = (a, b) => b.date.localeCompare(a.date);

$("#filters").innerHTML = CATS.map(c => `<button class="chip${c === "All" ? " on" : ""}" data-cat="${c}" aria-pressed="${c === "All"}">${c}</button>`).join("");

const postCard = (p, feat, i) => `
  <a class="card post tilt reveal${feat ? " feat" : ""}" style="--d:${i * 70}ms" href="#post/${esc(p.slug)}">
    ${p.sample ? '<span class="badge">Sample article</span> ' : ""}<span class="badge">${esc(p.category)}</span>
    <h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p>
    <p class="meta"><time datetime="${p.date}">${fmt(p.date)}</time><span>${mins(p)} min read</span></p>
  </a>`;

function renderBlog() {
  const q = state.q.trim().toLowerCase();
  const list = POSTS.filter(p => (state.cat === "All" || p.category === state.cat) &&
    (!q || (p.title + " " + p.excerpt + " " + p.category).toLowerCase().includes(q))).sort(byDate);
  const showFeat = !q && state.cat === "All";
  const feat = showFeat ? list.filter(p => p.featured) : [];
  const rest = list.filter(p => !feat.includes(p));
  $("#featured").innerHTML = feat.map((p, i) => postCard(p, true, i)).join("");
  $("#postGrid").innerHTML = rest.length || feat.length ? rest.map((p, i) => postCard(p, false, i)).join("")
    : '<p class="note">No articles match. Try a different search or category.</p>';
  $("#count").textContent = `${list.length} article${list.length === 1 ? "" : "s"} shown`;
  refresh($("#blog"));
}
$("#q").addEventListener("input", e => { state.q = e.target.value; renderBlog(); });
$("#filters").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  state.cat = b.dataset.cat;
  $$(".chip").forEach(c => { const on = c === b; c.classList.toggle("on", on); c.setAttribute("aria-pressed", on); });
  renderBlog();
});

function showPost(p) {
  document.body.classList.add("reading");
  const related = [...POSTS.filter(x => x !== p && x.category === p.category), ...POSTS.filter(x => x !== p && x.category !== p.category)].slice(0, 3);
  const a = $("#article"); a.hidden = false;
  a.innerHTML = `<div class="wrap read">
    <a class="back" href="#blog">Back to blog</a>
    <p>${p.sample ? '<span class="badge">Sample article</span> ' : ""}<span class="badge">${esc(p.category)}</span></p>
    <h1>${esc(p.title)}</h1>
    <p class="meta"><time datetime="${p.date}">${fmt(p.date)}</time><span>${mins(p)} min read</span></p>
    <div style="margin-top:28px">${p.content.map(t => t.startsWith("## ") ? `<h2>${esc(t.slice(3))}</h2>` : `<p>${esc(t)}</p>`).join("")}</div>
    <div class="related"><h2>Related articles</h2><div class="cards" style="margin-top:16px">${related.map((r, i) => postCard(r, false, i)).join("")}</div></div>
  </div>`;
  document.title = `${p.title} | Muhammad Awais`;
  scrollTo(0, 0); refresh(a);
}

/* Simple hash router: #post/slug opens an article, any other hash goes back to the page. */
let wasReading = false;
function route() {
  const h = location.hash;
  if (h.startsWith("#post/")) {
    const p = POSTS.find(x => x.slug === h.slice(6));
    if (p) { wasReading = true; return showPost(p); }
  }
  document.body.classList.remove("reading"); $("#article").hidden = true; document.title = BASE_TITLE;
  const t = h.length > 1 && document.getElementById(h.slice(1));
  if (wasReading) { wasReading = false; setTimeout(() => t ? t.scrollIntoView() : scrollTo(0, 0), 0); }
}
addEventListener("hashchange", route);

/* ---------- Navigation ---------- */
const nav = $("#nav"), links = $("#links"), burger = $("#burger");
addEventListener("scroll", () => nav.classList.toggle("solid", scrollY > 40), { passive: true });
const setMenu = open => { links.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu"); };
burger.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$(".links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("section.page").forEach(s => spy.observe(s));
$("#top").addEventListener("click", () => { if (location.hash) history.replaceState(null, "", location.pathname); scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); if (document.body.classList.contains("reading")) { location.hash = "#home"; } });

/* ---------- Theme toggle ---------- */
const themeBtn = $("#theme");
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
  $('meta[name="theme-color"]').content = t === "dark" ? "#080810" : "#F6F6FB";
  try { localStorage.setItem("theme", t); } catch {}
}
let saved = "dark"; try { saved = localStorage.getItem("theme") || "dark"; } catch {}
setTheme(saved);
themeBtn.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

/* ---------- Typing line in the hero ---------- */
(function () {
  const out = $("#typed"), words = CONFIG.interests;
  if (reduce) { out.textContent = words.join(", "); return; }
  let w = 0, c = 0, del = false;
  (function tick() {
    const word = words[w];
    out.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 80);
  })();
})();

/* ---------- Background particles ---------- */
(function () {
  if (reduce) return;
  const cv = $("#bg"), ctx = cv.getContext("2d"); let W, H;
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  size(); addEventListener("resize", size);
  const ps = Array.from({ length: innerWidth < 700 ? 20 : 45 }, () => ({
    x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + .4,
    vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, c: Math.random() < .5 ? "139,92,246" : "59,130,246"
  }));
  (function loop() {
    if (!document.hidden) {
      ctx.clearRect(0, 0, W, H);
      ps.forEach(p => {
        p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
        ctx.fillStyle = `rgba(${p.c},.55)`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      });
    }
    requestAnimationFrame(loop);
  })();
})();

/* ---------- Mouse glow and custom cursor (desktop only) ---------- */
if (fine && !reduce) {
  const g = $(".glow"), c = $(".cursor"); let tx = 0, ty = 0, cx = 0, cy = 0;
  addEventListener("mousemove", e => { tx = e.clientX; ty = e.clientY; g.style.opacity = 1; c.style.opacity = 1; }, { passive: true });
  (function f() {
    cx += (tx - cx) * .18; cy += (ty - cy) * .18;
    g.style.transform = `translate(${tx}px,${ty}px)`; c.style.transform = `translate(${cx}px,${cy}px)`;
    requestAnimationFrame(f);
  })();
  document.addEventListener("mouseover", e => c.classList.toggle("big", !!e.target.closest("a,button,input,textarea")));
}

/* ---------- Contact form ---------- */
const form = $("#form"), status = $("#status");
const rules = {
  name: v => v.trim().length >= 2 || "Enter your name.",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter a valid email address.",
  subject: v => v.trim().length >= 3 || "Add a subject (at least 3 characters).",
  message: v => v.trim().length >= 10 || "Write a message of at least 10 characters."
};
function check(f) {
  const r = rules[f.name](f.value), ok = r === true;
  f.parentElement.querySelector(".err").textContent = ok ? "" : r;
  f.setAttribute("aria-invalid", !ok); return ok;
}
const say = (type, msg) => { status.className = "status " + type; status.textContent = msg; };
$$("input,textarea", form).forEach(f => f.addEventListener("blur", () => check(f)));
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (!$$("input,textarea", form).map(check).every(Boolean)) return say("error", "Fix the highlighted fields and try again.");
  const d = Object.fromEntries(new FormData(form));
  if (!CONFIG.formEndpoint) {   // No backend connected: be honest, offer email instead.
    const href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message + "\n\n" + d.name + " (" + d.email + ")")}`;
    status.className = "status info";
    status.innerHTML = `Nothing was sent: this form isn't connected to an email service yet. <a href="${esc(href)}">Send it from your email app</a> instead.`;
    return;
  }
  const b = $("button", form), lbl = $(".lbl", b);
  b.classList.add("loading"); b.disabled = true; lbl.textContent = "Sending"; say("info", "");
  try {
    const r = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
    if (!r.ok) throw 0;
    say("success", "Message sent. Thank you!"); form.reset();
  } catch { say("error", "The message could not be sent. Try again, or email me directly."); }
  finally { b.classList.remove("loading"); b.disabled = false; lbl.textContent = "Send Message"; }
});

/* ---------- Start ---------- */
renderBlog(); refresh(); route();
