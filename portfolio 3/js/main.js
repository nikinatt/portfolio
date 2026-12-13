const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ext = l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`;

/* ---------- static page ---------- */
document.title = `${P.name} | ${P.role}`;
$("#host").textContent = `${P.handle}@portfolio`;
$("#name").textContent = P.name;
$("#role").textContent = P.role;
$("#intro").textContent = P.intro;
$("#openTo").textContent = P.openTo;
$("#email").textContent = P.email;
$("#email").href = "mailto:" + P.email;
$("#contactLinks").innerHTML = P.links.map(ext).join("");
$("#foot").textContent = `© ${new Date().getFullYear()} ${P.name}`;

$("#projectList").innerHTML = P.projects.map(p => `
  <article class="project" id="${esc(p.slug)}">
    <div class="meta">
      <div>${esc(p.year)}</div>
      <div class="status ${p.status === "in progress" ? "wip" : p.status === "archived" ? "archived" : ""}">${esc(p.status)}</div>
    </div>
    <div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <ul class="pts">${p.highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ul>
      <ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <div class="links">${p.links.map(ext).join("")}</div>
    </div>
  </article>`).join("");

$("#skillList").innerHTML = P.skills.map(s =>
  `<div><dt>${esc(s.group)}</dt><dd>${s.items.map(esc).join(", ")}</dd></div>`).join("");

$("#logList").innerHTML = P.log.map(e => `
  <li>
    <div class="when">${esc(e.when)}</div>
    <h3>${esc(e.role)}, ${esc(e.org)}</h3>
    <ul class="pts">${e.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
  </li>`).join("");

function tick() { $("#clock").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); }
tick(); setInterval(tick, 30000);

/* ---------- terminal ---------- */
const out = $("#out"), input = $("#cmd");
const ps1 = `${P.handle}@portfolio:~$`;
$("#ps1").textContent = ps1;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const hist = []; let hi = 0;

function print(html, cls = "") {
  const d = document.createElement("div");
  d.className = "line " + cls;
  d.innerHTML = html;
  out.appendChild(d);
  out.scrollTop = out.scrollHeight;
  return d;
}
async function typeLine(text, cls) {
  const d = print("", cls);
  if (reduce) { d.textContent = text; return; }
  for (const ch of text) { d.textContent += ch; await sleep(16); }
}

const cmds = {
  help: () => [
    `<b>help</b>      list commands`,
    `<b>about</b>     a short intro`,
    `<b>projects</b>  list projects; use <b>open &lt;n&gt;</b> for details`,
    `<b>skills</b>    languages, robotics, embedded, tooling`,
    `<b>log</b>       work and education history`,
    `<b>contact</b>   email and links`,
    `<b>clear</b>     clear the screen`
  ],
  about: () => P.about.map(esc),
  whoami: () => [esc(`${P.name}, ${P.role.toLowerCase()}, ${P.location}`)],
  projects: () => [
    ...P.projects.map((p, i) => `<span class="cyan">[${i + 1}]</span> ${esc(p.title)} <span class="dim">(${esc(p.year)})</span>`),
    `<span class="dim">Type open &lt;n&gt; for details.</span>`
  ],
  open: a => {
    const p = P.projects[parseInt(a[0], 10) - 1];
    if (!p) return [`<span class="err">usage: open &lt;1-${P.projects.length}&gt;</span>`];
    return [
      `<b>${esc(p.title)}</b> <span class="dim">${esc(p.year)}, ${esc(p.status)}</span>`,
      esc(p.summary),
      ...p.highlights.map(h => `- ${esc(h)}`),
      `<span class="dim">stack:</span> ${p.tags.map(esc).join(", ")}`,
      p.links.map(ext).join("   ")
    ];
  },
  skills: () => P.skills.map(s => `<span class="cyan">${esc(s.group.padEnd(10))}</span>${s.items.map(esc).join(", ")}`),
  log: () => P.log.map(e => `<span class="dim">${esc(e.when.padEnd(18))}</span>${esc(e.role)}, ${esc(e.org)}`),
  contact: () => [
    `<a href="mailto:${esc(P.email)}">${esc(P.email)}</a>`,
    P.links.map(ext).join("   ")
  ],
  clear: () => { out.innerHTML = ""; return []; },
  sudo: a => a.join(" ").toLowerCase() === "hire me"
    ? [`<span class="ok">permission granted.</span> Email is in <b>contact</b>.`]
    : [`<span class="err">sudo: permission denied</span>`]
};

function run(raw) {
  const line = raw.trim();
  print(`<span class="pr">${esc(ps1)}</span> ${esc(line)}`, "gap");
  if (!line) return;
  hist.push(line); hi = hist.length;
  const [c, ...a] = line.split(/\s+/);
  const key = c.toLowerCase();
  if (!Object.hasOwn(cmds, key)) {
    print(`<span class="err">command not found: ${esc(c)}.</span> Type <b>help</b>.`);
    return;
  }
  cmds[key](a).forEach(h => print(h));
}

$("#f").addEventListener("submit", e => { e.preventDefault(); run(input.value); input.value = ""; });

input.addEventListener("keydown", e => {
  if (e.key === "ArrowUp" && hist.length) {
    e.preventDefault(); hi = Math.max(0, hi - 1); input.value = hist[hi];
  } else if (e.key === "ArrowDown" && hist.length) {
    e.preventDefault(); hi = Math.min(hist.length, hi + 1); input.value = hist[hi] ?? "";
  } else if (e.key === "Tab" && input.value && !input.value.includes(" ")) {
    const m = Object.keys(cmds).filter(k => k.startsWith(input.value.toLowerCase()));
    if (m.length) {
      e.preventDefault();
      if (m.length === 1) input.value = m[0];
      else print(`<span class="dim">${m.join("  ")}</span>`);
    }
  }
});

["help", "projects", "skills", "log", "contact"].forEach(c => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = c;
  b.addEventListener("click", () => run(c));
  $("#chips").appendChild(b);
});

(async function boot() {
  await typeLine(`$ whoami`, "prompt");
  print(esc(`${P.name}, ${P.role.toLowerCase()}`));
  await typeLine(`$ ls ~/`, "prompt");
  print(`<span class="cyan">projects/  skills/  log/  contact</span>`);
  print(`<span class="dim">Type help, or tap a command below.</span>`, "gap");
  input.disabled = false;
  input.placeholder = "type a command";
})();
