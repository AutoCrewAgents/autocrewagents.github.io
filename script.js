// Fills the page from config.js. You should not need to edit this file.
{
  const S = window.SITE || {};
  const isPh = (s) => typeof s === "string" && s.startsWith("EDIT:");
  const raw = (s) => (isPh(s) ? s.slice(5) : s == null ? "" : String(s));
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // Text: placeholders get a dashed outline
  const txt = (s) => (isPh(s) ? `<span class="ph" title="Placeholder: edit in config.js">${esc(raw(s))}</span>` : esc(raw(s)));
  const ext = (s) => (!s || String(s).startsWith("#") ? "" : ' target="_blank" rel="noopener"');
  const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  const hasEmail = !!S.email && !isPh(S.email);
  document.documentElement.classList.toggle("has-email", hasEmail);

  // Name, tab title, tagline
  document.querySelectorAll("[data-name]").forEach((el) => (el.innerHTML = txt(S.name)));
  document.title = `${raw(S.name)} | AI chatbots, agents and automation`;
  document.querySelectorAll("[data-field]").forEach((el) => (el.innerHTML = txt(S[el.dataset.field])));

  // Links (Get a quote, Upwork, GitHub, Email)
  document.querySelectorAll("[data-link]").forEach((el) => {
    const v = S[el.dataset.link];
    if (el.hasAttribute("data-mailto")) {
      el.href = hasEmail ? `mailto:${raw(v)}` : "#";
      if (!el.textContent.trim()) el.innerHTML = txt(v);
    } else {
      el.href = isPh(v) || !v ? "#" : raw(v);
      if (!isPh(v) && v && !String(v).startsWith("#")) { el.target = "_blank"; el.rel = "noopener"; }
    }
    if (isPh(v)) el.classList.add("ph-link");
  });

  // Hero facts
  set("hero-facts", (S.heroFacts || []).map((f) => `<li>${txt(f)}</li>`).join(""));
  set("hero-rating", txt(S.heroRating || ""));

  // Services
  const icons = {
    chat: '<path d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-6l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01"/>',
    agent: '<rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9.5 15h5M2 12h3M19 12h3"/>',
    flow: '<rect x="3" y="4" width="6" height="5" rx="1.5"/><rect x="15" y="4" width="6" height="5" rx="1.5"/><rect x="9" y="15" width="6" height="5" rx="1.5"/><path d="M9 6.5h6M6 9v3a2 2 0 0 0 2 2h1M18 9v3a2 2 0 0 1-2 2h-1"/>',
    model: '<path d="M4 19V5M4 19h16"/><path d="M7 15l4-4 3 3 5-6"/><circle cx="19" cy="8" r="1.2"/>',
  };
  const icon = (k) => `<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[k] || icons.agent}</svg></span>`;
  set("services-grid", (S.services || [])
    .map((s) => `<article class="card service">
        ${icon(s.icon)}
        <h3>${txt(s.title)}</h3>
        <p>${txt(s.text)}</p>
        ${(s.points || []).length ? `<ul class="points">${s.points.map((p) => `<li>${txt(p)}</li>`).join("")}</ul>` : ""}
        <p class="price">${txt(s.price)}</p>
      </article>`)
    .join(""));
  set("tools", (S.tools || []).map((t) => `<span>${esc(raw(t))}</span>`).join(""));

  // Demos
  const media = (m, title) => {
    if (!m || isPh(m)) return `<div class="media empty"><span>Add a GIF or video<br><code>demos/your-file.gif</code></span></div>`;
    const src = esc(m);
    return /\.(mp4|webm)$/i.test(m)
      ? `<div class="media"><video src="${src}" muted loop autoplay playsinline></video></div>`
      : `<div class="media"><img src="${src}" alt="${esc(raw(title))}: example screen" loading="lazy"></div>`;
  };
  const linkBtn = (href, label, cls) =>
    href && !isPh(href)
      ? `<a class="btn btn-small ${cls}" href="${esc(href)}"${ext(href)}>${label}</a>`
      : "";
  set("demos-grid", (S.demos || [])
    .map((d) => {
      const code = linkBtn(d.repo, "Code on GitHub", "btn-line");
      const live = linkBtn(d.live, "Try it live", "btn-accent");
      return `<article class="card demo">
        <div class="media-wrap">${media(d.media, d.title)}${d.live && !isPh(d.live) ? '<span class="live-badge"><span class="live-dot"></span>Live demo</span>' : ""}</div>
        <div class="demo-body">
          <p class="tags">${(d.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}</p>
          <h3>${txt(d.title)}</h3>
          <p>${txt(d.problem)}</p>
          <p class="row">${code}${live}${code || live ? "" : '<span class="soon">Code coming soon</span>'}</p>
        </div>
      </article>`;
    })
    .join(""));

  // Proof
  set("stats", (S.stats || [])
    .map((s) => `<div class="stat"><strong><span class="num" data-to="${esc(raw(s.value))}">${txt(s.value)}</span>${s.unit ? `<small>${esc(s.unit)}</small>` : ""}</strong><span>${txt(s.label)}</span></div>`)
    .join(""));
  // Numbers count up once when the strip comes into view
  const countUp = (el) => {
    const t = el.dataset.to || "";
    const m = t.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
    if (!m) return;
    const end = parseFloat(m[2].replace(/,/g, ""));
    const dec = (m[2].split(".")[1] || "").length;
    const comma = m[2].includes(",");
    const fmt = (v) => (comma ? Math.round(v).toLocaleString("en-US") : v.toFixed(dec));
    const t0 = performance.now(), dur = 1300;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = m[1] + fmt(end * e) + m[3];
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const statsEl = document.getElementById("stats");
  if (statsEl && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const so = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { statsEl.querySelectorAll(".num").forEach(countUp); so.disconnect(); }
    }, { threshold: 0.4 });
    so.observe(statsEl);
  }
  // Client reviews (word for word from Upwork and Freelancer.com)
  const reviews = S.reviews || [];
  const PF = { upwork: ["pf-up", "Upwork"], freelancer: ["pf-fl", "Freelancer.com"] };
  const person = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 19.5c1.3-3.3 4-5 7.2-5s5.9 1.7 7.2 5"/></svg>';
  const card = (r) => {
    const [pc, pn] = PF[r.source] || PF.upwork;
    const named = !!r.name;
    const who = named ? esc(raw(r.name)) : `${pn} client`;
    const cc = String(r.cc || "").toLowerCase().replace(/[^a-z]/g, "");
    const flag = cc ? `<img class="flag" src="https://flagcdn.com/w40/${cc}.png" width="20" height="15" alt="" loading="lazy">` : "";
    const where = r.country ? `<span>${flag}${esc(raw(r.country))}</span>` : "";
    const av = named ? `<span class="av av-${(who.charCodeAt(0) || 0) % 4}">${esc(raw(r.name).charAt(0).toUpperCase())}</span>` : `<span class="av av-anon">${person}</span>`;
    return `<figure class="review" data-src="${esc(r.source || "upwork")}">
        <div class="r-top"><span class="stars sm" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="r-score">${esc(raw(r.score))}</span><span class="pf ${pc}">${pn}</span></div>
        <blockquote>${esc(raw(r.text)).replace(/\n/g, "<br>")}</blockquote>
        <figcaption class="r-who">${av}<span class="r-meta"><b>${who}</b>${where}</span></figcaption>
      </figure>`;
  };
  // Featured review, shown large beside the rating summary
  const feat = reviews.find((r) => r.featured);
  const sumRow = (x) => {
    const [pc, pn] = PF[x.source] || PF.upwork;
    return `<li><span class="pf ${pc}">${pn}</span><span class="rs-score"><b>${esc(x.score)}</b><span class="stars sm" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></span><span class="rs-note">${esc(x.note)}</span></li>`;
  };
  if (feat) {
    const [fpc, fpn] = PF[feat.source] || PF.upwork;
    const fcc = String(feat.cc || "").toLowerCase().replace(/[^a-z]/g, "");
    set("r-spot", `<figure class="spot-quote">
        <span class="spot-mark" aria-hidden="true">“</span>
        <blockquote>${esc(raw(feat.text)).replace(/\n/g, " ")}</blockquote>
        <figcaption class="r-who">${feat.name ? `<span class="av av-0">${esc(raw(feat.name).charAt(0).toUpperCase())}</span>` : `<span class="av av-anon">${person}</span>`}<span class="r-meta"><b>${feat.name ? esc(raw(feat.name)) : `${fpn} client`}</b>${feat.country ? `<span>${fcc ? `<img class="flag" src="https://flagcdn.com/w40/${fcc}.png" width="20" height="15" alt="" loading="lazy">` : ""}${esc(raw(feat.country))}</span>` : ""}</span><span class="pf ${fpc}">${fpn}</span></figcaption>
      </figure>
      <aside class="spot-sum"><p class="spot-label">Client ratings</p><ul>${(S.reviewSummary || []).map(sumRow).join("")}</ul></aside>`);
  } else document.getElementById("r-spot")?.remove();
  const gridReviews = reviews.filter((r) => !r.featured);
  const count = (f) => reviews.filter((r) => f === "all" || r.source === f).length;
  ["all", "upwork", "freelancer"].forEach((f) => set(`n-${f}`, String(count(f))));
  const rgrid = document.getElementById("reviews-grid");
  const rsec = document.getElementById("reviews");
  let rfilter = "all", rcols = 0;
  // Fixed columns, filled left to right, so cards never jump when the list opens
  const layoutReviews = (force) => {
    if (!rgrid || !reviews.length) return;
    const w = window.innerWidth;
    const n = w > 1000 ? 3 : w > 640 ? 2 : 1;
    if (n === rcols && !force) return;
    rcols = n;
    const list = gridReviews.filter((r) => rfilter === "all" || r.source === rfilter).map(card);
    const cols = Array.from({ length: n }, () => []);
    list.forEach((c, i) => cols[i % n].push(c));
    rgrid.innerHTML = cols.map((c) => `<div class="r-col">${c.join("")}</div>`).join("");
  };
  layoutReviews(true);
  window.addEventListener("resize", () => layoutReviews(false));
  if (rsec && !reviews.length) rsec.classList.add("no-reviews");
  document.querySelectorAll(".r-tab").forEach((b) =>
    b.addEventListener("click", () => {
      rfilter = b.dataset.f;
      document.querySelectorAll(".r-tab").forEach((x) => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); });
      layoutReviews(true);
    }));
  const rt = document.getElementById("reviews-toggle");
  rt?.addEventListener("click", () => {
    const open = rsec.classList.toggle("open");
    rt.textContent = open ? "Show fewer reviews" : "Show all reviews";
    if (!open) rsec.scrollIntoView({ block: "start" });
  });

  // Placeholder links do nothing when clicked
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a.ph-link");
    if (a) e.preventDefault();
  });

  // Contact form (only shown when an email is set): opens the visitor's email app
  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("f-name").value.trim();
    const from = document.getElementById("f-email").value.trim();
    const msg = document.getElementById("f-msg").value.trim();
    if (!name || !from || !msg) {
      note.textContent = "Please fill in all three fields.";
      return;
    }
    if (!hasEmail) return;
    const to = raw(S.email);
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`${msg}\n\n${name}\n${from}`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    note.textContent = `Your email app should open with the message ready to send. If it doesn't, write to ${to}.`;
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Sections fade in as they scroll into view
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach((el) => io.observe(el));
  }

  // Nav gets a soft edge once the page scrolls
  const nav = document.querySelector(".nav");
  const onScroll = () => nav?.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}
