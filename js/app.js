/* ---- All content comes from personal-details.json ---- */
const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const url = (u) => (/^(https?:|mailto:|tel:)/i.test(u || "") ? esc(u) : "#");
const P = {
  github:
    '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  linkedin:
    '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>',
  medium:
    '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7"/>',
  up: '<path d="M7 7h10v10M7 17 17 7"/>',
  ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  back: '<path d="m12 19-7-7 7-7M19 12H5"/>',
  shield:
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/>',
  globe:
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
  smartphone:
    '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  monitor:
    '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
};
const ic = (n, s = 18) =>
  `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.code}</svg>`;

/* ---- Projects (from personal-details.json) ---- */
const slug = (p) => p.slug?.current || p.slug || "";
const getProjects = (d) =>
  [...(d.projects || [])].sort(
    (a, b) => (a.order ?? 9999) - (b.order ?? 9999) || String(b.year || "").localeCompare(String(a.year || "")),
  );
const getProject = (d, s) => getProjects(d).find((p) => slug(p) === s);
function img(i) {
  if (!i) return "";
  if (typeof i === "string") return /^(https?:|\/|assets\/|images\/)/i.test(i) ? i : "";
  return "";
}

/* ---- Shared: nav (dark theme only) ---- */
function chrome(d, links) {
  $("#nav").innerHTML =
    `<div class="wrap"><a class="logo" href="index.html" title="Home">${esc(d.name[0])}.</a><nav class="links" id="links">${links.map((l) => `<a href="index.html#${l[0]}">${l[1]}</a>`).join("")}<a class="btn" href="index.html#contact">Hire me</a></nav><button class="burger" aria-label="Menu" id="burger">${ic("menu", 22)}</button></div>`;
  $("#burger").onclick = () => $("#links").classList.toggle("open");
  $("#links").onclick = (e) =>
    e.target.closest("a") && $("#links").classList.remove("open");
  const on = () => $("#nav").classList.toggle("scrolled", scrollY > 50);
  addEventListener("scroll", on);
  on();
  document.documentElement.dataset.theme = "dark";
  document.title = `${d.name} | ${d.role}`;
}
const foot = (d) =>
  `<footer class="wrap rule" style="padding-top: 10px; padding-bottom: 15px;"><p class="mono" style="letter-spacing:.1em">© ${new Date().getFullYear()} ${esc(d.name)}. All rights reserved.</p></footer>`;
const fail = (m) => {
  $("#app").innerHTML =
    `<section class="wrap"><p class="chapter-marker">${m}</p></section>`;
};

/* ---- Home ---- */
let n = 0;
const ch = (t) =>
  `<p class="chapter-marker">Chapter ${String(++n).padStart(2, "0")} — ${t}</p>`;
const card = (p, i) => {
  const s = slug(p),
    c = img(p.image, 800),
    l = p.links || {},
    go = l.live || l.demo || l.github,
    g = /^(linear|radial)-gradient\([^;{}]*\)$/.test(p.gradient || "")
      ? p.gradient
      : "";
  return `<article class="card" style="animation-delay:${i * 70}ms"><div class="cover" style="${c ? `background-image:url('${c}')` : g ? `background-image:${esc(g)}` : ""}"><small>${String(i + 1).padStart(2, "0")}</small></div><div class="cbody"><div>${p.subtitle ? `<span class="cl">${esc(p.subtitle)}</span>` : ""}<h3>${esc(p.title)}</h3></div><p>${esc(p.description)}</p><div class="tags">${(
    p.tags || []
  )
    .slice(0, 4)
    .map((t) => `<span class="tag">${esc(t)}</span>`)
    .join(
      "",
    )}${(p.tags || []).length > 4 ? `<span class="tag">+${p.tags.length - 4}</span>` : ""}</div><div class="acts">${go ? `<a class="btn" target="_blank" rel="noopener" href="${url(go)}">${ic("ext", 12)}View live</a>` : `<span class="btn">${ic("ext", 12)}View live</span>`}<a class="btn" href="project.html?slug=${encodeURIComponent(s)}">Case study ${ic("up", 12)}</a></div></div></article>`;
};

async function home(d) {
  const nav = [
    ["work", "Work"],
    ["clients", "Clients"],
    ["services", "Services"],
    ["skills", "Skills"],
    ["experience", "Experience"],
    ["contact", "Contact"],
  ];
  chrome(d, nav);
  const cl = d.clients || [],
    soc = [
      ["github", "GitHub"],
      ["linkedin", "LinkedIn"],
      ["medium", "Medium"],
    ].filter((s) => d[s[0]]);
  const marq = cl.map((c) => `<span>${esc(c.name)}</span>`).join("");
  let h = `<section class="hero"><div class="wrap"><div>${d.availability ? `<span class="pill">${esc(d.availability)}</span>` : ""}<div class="clip"><h1>${esc(d.name)}</h1></div><p class="sub">${esc(d.headline)}<b>${esc(d.stack)}</b></p><p class="sub" style="font-size:1rem;margin-top:1rem">${esc(d.pitch)}</p><div class="row"><a class="btn solid" href="#contact">Get in touch</a><a class="btn ghost" href="#work">See my work</a></div><div class="soc">${soc.map((s) => `<a href="${url(d[s[0]])}" target="_blank" rel="noopener" aria-label="${s[1]}">${ic(s[0], 21)}</a>`).join("")}</div></div><img class="fire" src="assets/campfire.gif" alt="" width="250" height="250"></div></section>`;
  if (cl.length)
    h += `<div class="strip"><p class="chapter-marker" style="margin-bottom:1.25rem;text-align:center">Trusted by</p><div class="track">${marq + marq}</div></div>`;
  const a = d.about || {};
  h += `<section id="about" class="about"><div class="wrap">${ch("The Story")}<div class="grid2"><div><h2 class="h2" style="margin-bottom:2rem">${esc(a.title)}</h2>${(a.paragraphs || []).map((t) => `<p>${esc(t)}</p>`).join("")}</div><div><div class="photo"><img src="assets/profile.jpg" alt="Portrait of ${esc(d.name)}" width="600" height="600"></div><div class="stats" id="stats"></div></div></div></div></section>
 <section id="work"><div class="wrap">${ch("The Archive")}<h2 class="h2">Selected projects.</h2><div class="cards" id="cards"><p class="mono">Loading projects</p></div></div></section>`;
  if (cl.length)
    // h += `<section id="clients"><div class="wrap">${ch("The Clients")}<h2 class="h2">People I’ve built for.</h2><div id="clist">${cl.map((c) => `<div class="r"><div><p class="mono">${esc(c.year)}</p><p class="mono">${esc(c.industry)}</p></div><div><h3>${esc(c.name)}</h3><p>${esc(c.work)}</p><span class="cs" data-c="${esc(c.name.toLowerCase())}">${c.url ? `<a class="more" href="${url(c.url)}" target="_blank" rel="noopener">Visit site ${ic("ext", 12)}</a>` : ""}</span></div></div>`).join("")}</div>${(d.testimonials || []).map((t) => `<blockquote style="margin-top:3rem"><p>“${esc(t.quote)}”</p><cite>${esc(t.name)}${t.role ? ", " + esc(t.role) : ""}</cite></blockquote>`).join("")}</div></section>`;
  if ((d.services || []).length)
    h += `<section id="services"><div class="wrap">${ch("The Services")}<h2 class="h2">What I can build<br>for you.</h2><div class="svc">${d.services.map((s) => `<div>${ic(s.icon, 24)}<h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("")}</div></div></section>`;
  h += `<section id="skills"><div class="wrap">${ch("The Arsenal")}<h2 class="h2">Tools of<br>the trade.</h2>${(d.skills || []).map((s) => `<div class="r"><p class="mono">${esc(s.category)}</p><div class="chips">${s.items.map((i) => `<span>${esc(i)}</span>`).join("")}</div></div>`).join("")}${d.skillsNote ? `<div class="note">${ic("shield", 20)}<p>${esc(d.skillsNote)}</p></div>` : ""}</div></section>`;
  if ((d.experience || []).length)
    h += `<section id="experience"><div class="wrap">${ch("The Journey")}<h2 class="h2">Experience.</h2>${d.experience.map((e) => `<div class="r"><p class="mono">${esc(e.period)}</p><div><h3>${esc(e.title)}</h3><p style="margin-bottom:.75rem">${esc(e.company)}</p><p>${esc(e.description)}</p></div></div>`).join("")}</div></section>`;
  h += `<section id="contact" class="contact"><div class="wrap">${ch("The Next Chapter")}<h2>Let’s build something together.</h2><p style="color:var(--mut);max-width:36rem">I’m open to project enquiries and recruiter messages. Reach out by email or connect on LinkedIn.</p>
 <div class="row" style="animation:none"><a class="btn solid" href="mailto:${esc(d.email)}">${ic("mail", 16)}${esc(d.email)}</a>${d.linkedin ? `<a class="btn ghost" href="${url(d.linkedin)}" target="_blank" rel="noopener">${ic("linkedin", 16)}LinkedIn</a>` : ""}</div></div></section>${foot(d)}`;
  $("#app").innerHTML = h;
  const ps = getProjects(d);
  $("#cards").innerHTML = ps.length
    ? ps.map(card).join("")
    : '<p class="mono">No projects added yet. Add them to personal-details.json.</p>';
  $("#stats").innerHTML = (d.stats || [])
    .map((s) => {
      const v =
        s.type == "projects"
          ? ps.length + (s.offset || 0) + "+"
          : s.type == "clients"
            ? cl.length
            : s.value;
      return `<div class="stat"><b>${esc(v)}</b><span>${esc(s.label)}</span></div>`;
    })
    .join("");
  document.querySelectorAll(".cs").forEach((el) => {
    const hits = ps
      .filter((p) => (p.subtitle || "").toLowerCase().includes(el.dataset.c))
      .slice(0, 3);
    el.insertAdjacentHTML(
      "afterbegin",
      hits
        .map(
          (p) =>
            `<a class="more" href="project.html?slug=${encodeURIComponent(slug(p))}">${esc(p.title)} ${ic("up", 12)}</a>`,
        )
        .join(""),
    );
  });
}

/* ---- Project detail ---- */
function project(d) {
  chrome(d, [
    ["work", "Work"],
    ["clients", "Clients"],
    ["contact", "Contact"],
  ]);
  const s = new URLSearchParams(location.search).get("slug");
  const all = getProjects(d);
  const p = getProject(d, s);
  if (!p)
    return fail(
      'Project not found. <a href="index.html#work" style="color:var(--pri)">Back to all work</a>',
    );
  const i = all.findIndex((x) => slug(x) == s),
    nx = all.length > 1 ? all[(i + 1) % all.length] : null,
    l = p.links || {},
    c = img(p.image);
  document.title = `${p.title} | ${d.name}`;
  document.querySelector("meta[name=description]").content =
    p.description || "";
  const list = (t, a) =>
    a?.length
      ? `<h2 style="font-size:1.6rem;margin:3rem 0 1.25rem">${t}</h2>${a.map((x) => `<div class="q">${esc(x)}</div>`).join("")}`
      : "";
  $("#app").innerHTML =
    `<a class="back" href="index.html#work">${ic("back", 14)}Back</a><section class="ph"><div class="wrap"><p class="chapter-marker">Case study ${String(i + 1).padStart(2, "0")}</p><h1>${esc(p.title)}</h1><p class="s">${esc(p.subtitle || "")}</p>${p.year ? `<p class="mono" style="margin-top:1.5rem">${esc(p.year)}</p>` : ""}</div></section>
 ${c ? `<div class="hero-img"><img src="${c}" alt="${esc(p.title)} cover" style="width:100%;max-height:60vh;object-fit:contain"></div>` : ""}
 <div class="narrow"><div class="tags" style="margin-bottom:2.5rem">${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>${(
   p.longDescription || [p.description]
 )
   .filter(Boolean)
   .map((t) => `<p>${esc(t)}</p>`)
   .join("")}
 ${(p.screenshots || []).map((x) => (img(x) ? `<img class="shot" loading="lazy" src="${img(x)}" alt="${esc(p.title)} screenshot">` : "")).join("")}${list("Challenges", p.challenges)}${list("Key learnings", p.learnings)}
 <div class="row" style="animation:none">${l.live ? `<a class="btn solid" target="_blank" rel="noopener" href="${url(l.live)}">View live ${ic("up", 14)}</a>` : ""}${l.github ? `<a class="btn" target="_blank" rel="noopener" href="${url(l.github)}">GitHub ${ic("up", 14)}</a>` : ""}${l.demo ? `<a class="btn" target="_blank" rel="noopener" href="${url(l.demo)}">Demo ${ic("up", 14)}</a>` : ""}</div>
 <div class="cta"><h3>Need something like this built?</h3><div class="row" style="animation:none;margin-top:1rem"><a class="btn solid" href="mailto:${esc(d.email)}?subject=${encodeURIComponent("Project enquiry: similar to " + p.title)}">${ic("mail", 14)}Email me</a>${d.linkedin ? `<a class="btn ghost" href="${url(d.linkedin)}" target="_blank" rel="noopener">${ic("linkedin", 14)}LinkedIn</a>` : ""}</div></div></div>
 ${nx ? `<div class="next"><div class="wrap"><p class="mono">Next project</p><a href="project.html?slug=${encodeURIComponent(slug(nx))}"><h2>${esc(nx.title)} ${ic("up", 32)}</h2></a></div></div>` : ""}${foot(d)}`;
}

fetch("personal-details.json")
  .then((r) => {
    if (!r.ok) throw 0;
    return r.json();
  })
  .then((d) => (document.body.dataset.page == "project" ? project(d) : home(d)))
  .catch(() =>
    fail(
      location.protocol == "file:"
        ? "Run a local server (for example: npx serve) so personal-details.json can load."
        : "Could not load personal-details.json.",
    ),
  );
