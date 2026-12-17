// Fills the page from config.js. You should not need to edit this file.
{
  const S = window.SITE || {};
  const isPh = (s) => typeof s === "string" && s.startsWith("EDIT:");
  const raw = (s) => (isPh(s) ? s.slice(5) : s == null ? "" : String(s));
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // Text: placeholders get a dashed outline
  const txt = (s) => (isPh(s) ? `<span class="ph" title="Placeholder: edit in config.js">${esc(raw(s))}</span>` : esc(raw(s)));
  // Link target: placeholders go nowhere
  const url = (s) => (isPh(s) || !s ? "#" : esc(s));
  const ext = (s) => (isPh(s) || !s || String(s).startsWith("#") ? "" : ' target="_blank" rel="noopener"');

  // Name, tab title, tagline
  document.querySelectorAll("[data-name]").forEach((el) => (el.innerHTML = txt(S.name)));
  document.title = `${raw(S.name)} | AI chatbots, agents and automation`;
  document.querySelectorAll("[data-field]").forEach((el) => (el.innerHTML = txt(S[el.dataset.field])));

  // Links (Book a call, Upwork, GitHub, Email)
  document.querySelectorAll("[data-link]").forEach((el) => {
    const v = S[el.dataset.link];
    if (el.hasAttribute("data-mailto")) {
      el.href = isPh(v) ? "#" : `mailto:${raw(v)}`;
      if (!el.textContent.trim()) el.innerHTML = txt(v);
    } else {
      el.href = isPh(v) || !v ? "#" : raw(v);
      if (!isPh(v) && v) { el.target = "_blank"; el.rel = "noopener"; }
    }
    if (isPh(v)) el.classList.add("ph-link");
  });

  // Services
  document.getElementById("services-grid").innerHTML = (S.services || [])
    .map((s) => `<article class="card"><h3>${txt(s.title)}</h3><p>${txt(s.text)}</p><p class="price">${txt(s.price)}</p></article>`)
    .join("");

  // Demos
  const media = (m, title) => {
    if (!m || isPh(m)) return `<div class="media empty"><span>Add a GIF or video<br><code>demos/your-file.gif</code></span></div>`;
    const src = esc(m);
    return /\.(mp4|webm)$/i.test(m)
      ? `<div class="media"><video src="${src}" muted loop autoplay playsinline></video></div>`
      : `<div class="media"><img src="${src}" alt="${esc(raw(title))} demo" loading="lazy"></div>`;
  };
  document.getElementById("demos-grid").innerHTML = (S.demos || [])
    .map(
      (d) => `<article class="card demo">
        ${media(d.media, d.title)}
        <div class="demo-body">
          <p class="tags">${(d.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}</p>
          <h3>${txt(d.title)}</h3>
          <p>${txt(d.problem)}</p>
          <p class="row">
            <a class="btn btn-small btn-line${isPh(d.repo) ? " ph-link" : ""}" href="${url(d.repo)}"${ext(d.repo)}>Code on GitHub</a>
            ${d.live ? `<a class="btn btn-small btn-accent${isPh(d.live) ? " ph-link" : ""}" href="${url(d.live)}"${ext(d.live)}>Try it live</a>` : ""}
          </p>
        </div>
      </article>`
    )
    .join("");

  // Proof
  document.getElementById("stats").innerHTML = (S.stats || [])
    .map((s) => `<div class="stat"><strong>${txt(s.value)}</strong><span>${txt(s.label)}</span></div>`)
    .join("");
  document.getElementById("quotes").innerHTML = (S.quotes || [])
    .map((q) => `<figure class="quote"><blockquote>${txt(q.text)}</blockquote><figcaption>${txt(q.who)}</figcaption></figure>`)
    .join("");

  // Placeholder links do nothing when clicked
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a.ph-link");
    if (a) e.preventDefault();
  });

  // Contact form: opens the visitor's email app with the message filled in
  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("f-name").value.trim();
    const from = document.getElementById("f-email").value.trim();
    const msg = document.getElementById("f-msg").value.trim();
    if (!name || !from || !msg) {
      note.textContent = "Please fill in all three fields.";
      return;
    }
    if (isPh(S.email) || !S.email) {
      note.textContent = "The site owner still needs to add an email address in config.js.";
      return;
    }
    const to = raw(S.email);
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`${msg}\n\n${name}\n${from}`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    note.textContent = `Your email app should open with the message ready to send. If it doesn't, write to ${to}.`;
  });

  document.getElementById("year").textContent = new Date().getFullYear();
}
