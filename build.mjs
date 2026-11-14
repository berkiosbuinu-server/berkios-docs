// Générateur du site de documentation BERKIOS — aucune dépendance (Node 18+).
// Usage : node build.mjs            -> dist/
//         BASE=/docs/ node build.mjs  (si le site n'est pas à la racine du domaine)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, "dist");
const BASE = (process.env.BASE || "/").replace(/\/?$/, "/");
const SITE_URL = process.env.SITE_URL || "https://docs.berkios.online";
const nav = JSON.parse(readFileSync(join(ROOT, "nav.json"), "utf8"));

/* ───────────── Markdown → HTML ───────────── */
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const slugify = (s) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/`/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";

const KEYWORDS = new Set(("module fonction fn class interface extends implements type soit let retourner return si sinon else if " +
  "tant que while pour dans for in essayer capturer try catch self afficher print importer import raise " +
  "langue language application version modèle étiquette bouton champ tableau panneau quand ouvrir fermer " +
  "command argument option action repeat times required default source colonnes disposition affichage titre " +
  "obligatoire unique minimum gras true false vrai faux").split(" "));

function highlight(code, lang) {
  if (!["text", "bk", "bks", "bash", "sh", "html"].includes(lang)) return esc(code);
  const full = lang === "text" || lang === "bk" || lang === "bks";
  const re = /(\/\/.*$|#(?:\s.*)?$)|("(?:[^"\\\n]|\\.)*")|(\b\d+(?:[.,]\d+)?\b)|([\p{L}_][\p{L}\p{N}_]*)/gmu;
  let out = "", last = 0, m;
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index));
    last = m.index + m[0].length;
    const t = esc(m[0]);
    if (m[1]) out += `<span class="tk-c">${t}</span>`;
    else if (m[2]) out += `<span class="tk-s">${t}</span>`;
    else if (m[3] && full) out += `<span class="tk-n">${t}</span>`;
    else if (m[4] && full && KEYWORDS.has(m[0])) out += `<span class="tk-k">${t}</span>`;
    else out += t;
  }
  return out + esc(code.slice(last));
}

function makeInline(linkFn) {
  return function inline(s) {
    const codes = [];
    s = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
    s = esc(s);
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img alt="$1" src="$2" loading="lazy">');
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => { const h = linkFn(u); if (h === null) return t; return /^https:\/\/wa\.me\//.test(u) ? `<a class="btn wa" href="${u}" target="_blank" rel="noopener">${t}</a>` : /graphic\.berkios\.online\/download\.html$/.test(u) && t.startsWith("Télécharger") ? `<a class="btn primary" href="${h}" target="_blank" rel="noopener">${t}</a>` : `<a href="${h}">${t}</a>`; });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[\s(])\*([^\s*][^*]*?)\*(?=[\s).,;:!?]|$)/g, "$1<em>$2</em>");
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[i]).replace(/\\\|/g, "|")}</code>`);
  };
}

function splitCells(line) {
  line = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  const cells = []; let cur = "", tick = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === "`") tick = !tick;
    if (c === "\\" && line[i + 1] === "|") { cur += "\\|"; i++; continue; }
    if (c === "|" && !tick) { cells.push(cur.trim()); cur = ""; continue; }
    cur += c;
  }
  cells.push(cur.trim());
  return cells;
}

function renderMarkdown(md, linkFn) {
  const inline = makeInline(linkFn);
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const toc = []; const used = new Map(); let title = "";
  const LI = /^(\s*)([-*]|\d+\.)\s+(.*)$/;

  function parseList(i) {
    const first = lines[i].match(LI);
    const indent = first[1].length, ordered = /\d/.test(first[2]);
    const start = ordered ? parseInt(first[2], 10) : 1;
    let html = "";
    while (i < lines.length) {
      const m = lines[i].match(LI);
      if (!m || m[1].length !== indent) break;
      let text = m[3], sub = ""; i++;
      while (i < lines.length) {
        const n = lines[i].match(LI);
        if (n && n[1].length > indent) { const r = parseList(i); sub += r.html; i = r.i; continue; }
        if (!n && lines[i].trim() && /^\s{2,}\S/.test(lines[i]) && !/^\s*```/.test(lines[i])) { text += " " + lines[i].trim(); i++; continue; }
        break;
      }
      html += `<li>${inline(text)}${sub}</li>`;
      if (i + 1 < lines.length && !lines[i].trim() && LI.test(lines[i + 1]) && lines[i + 1].match(LI)[1].length === indent) i++;
    }
    const tag = ordered ? "ol" : "ul";
    return { html: `<${tag}${ordered && start !== 1 ? ` start="${start}"` : ""}>${html}</${tag}>`, i };
  }

  function blocks(ls) {
    const saved = lines.splice(0, lines.length, ...ls);
    const html = parse();
    lines.splice(0, lines.length, ...saved);
    return html;
  }

  function parse() {
    let html = "", i = 0;
    const isBlockStart = (l) => /^(#{1,4}\s|```|>|\|)/.test(l) || LI.test(l) || /^---+$/.test(l.trim());
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      let m;
      if ((m = line.match(/^```(\S*)\s*(.*)$/))) {
        const lang = m[1] || "text", flags = m[2]; const buf = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
        i++;
        const code = buf.join("\n");
        const body = flags.includes("nocheck") ? esc(code) : highlight(code, lang);
        html += `<div class="code"><pre data-lang="${esc(lang)}"><code class="language-${esc(lang)}">${body}</code></pre></div>`;
        continue;
      }
      if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
        const level = m[1].length, raw = m[2].trim();
        let id = slugify(raw); const n = (used.get(id) || 0) + 1; used.set(id, n); if (n > 1) id += "-" + n;
        const text = raw.replace(/`/g, "");
        if (level === 1 && !title) title = text;
        if (level === 2 || level === 3) toc.push({ level, id, text });
        html += `<h${level} id="${id}">${inline(raw)}${level > 1 ? `<a class="anchor" href="#${id}" aria-label="Lien vers cette section"></a>` : ""}</h${level}>`;
        i++; continue;
      }
      if (/^---+$/.test(line.trim())) { html += "<hr>"; i++; continue; }
      if (line.startsWith("|") && i + 1 < lines.length && /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(lines[i + 1])) {
        const head = splitCells(line); i += 2; const rows = [];
        while (i < lines.length && lines[i].startsWith("|")) rows.push(splitCells(lines[i++]));
        html += `<div class="table-wrap"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>` +
          rows.map((r) => `<tr>${head.map((_, k) => `<td>${inline(r[k] ?? "")}</td>`).join("")}</tr>`).join("") + "</tbody></table></div>";
        continue;
      }
      if (line.startsWith(">")) {
        const buf = [];
        while (i < lines.length && lines[i].startsWith(">")) buf.push(lines[i++].replace(/^>\s?/, ""));
        html += `<blockquote>${blocks(buf)}</blockquote>`; continue;
      }
      if (LI.test(line)) { const r = parseList(i); html += r.html; i = r.i; continue; }
      if (line.trim() === "{{galerie}}") { html += galleryBlock(); i++; continue; }
      if ((m = line.trim().match(/^\{\{telechargement:([a-z0-9-]+)\}\}$/))) { html += downloadBlock(m[1]); i++; continue; }
      const buf = [];
      while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) buf.push(lines[i++].trim());
      if (!buf.length) { buf.push(lines[i++]); }
      html += `<p>${inline(buf.join(" "))}</p>`;
    }
    return html;
  }
  const html = parse();
  return { html, toc, title };
}

/* ───────────── Galerie (exemples chargés depuis GitHub) ───────────── */
const EXAMPLES_REPO = "berkiosbuinu-server/examples";
const catalogPath = join(ROOT, "content", "galerie", "catalog.json");
const galleryCatalog = existsSync(catalogPath) ? JSON.parse(readFileSync(catalogPath, "utf8")) : { examples: [] };
const attr = (v) => esc(String(v)).replace(/"/g, "&quot;");
function exampleGuideUrl(id) {
  const pg = pages.find((p) => p.section.id === "galerie" && p.slug === id.replace(/^\d+-/, ""));
  return pg ? pg.url : "";
}
function galleryBlock() {
  const data = galleryCatalog.examples.map((e) => ({ ...e, guideLocal: exampleGuideUrl(e.id) }));
  const json = JSON.stringify({ repo: EXAMPLES_REPO, examples: data }).replace(/</g, "\\u003c");
  return `<div id="gallery" class="gallery" data-repo="${EXAMPLES_REPO}">
<div class="gal-tools"><input id="gal-q" type="search" placeholder="Filtrer les exemples…" aria-label="Filtrer les exemples">
<div class="gal-chips" role="group" aria-label="Type d'exemple"><button type="button" class="chip on" data-kind="">Tous</button><button type="button" class="chip" data-kind="Studio">Studio</button><button type="button" class="chip" data-kind="Code">Code</button><button type="button" class="chip" data-kind="Core">Core</button></div>
<select id="gal-level" aria-label="Niveau"><option value="">Tous les niveaux</option><option>Débutant</option><option>Intermédiaire</option><option>Avancé</option></select></div>
<p id="gal-status" class="gal-status" role="status" aria-live="polite">Exemples du dépôt GitHub ${EXAMPLES_REPO} (téléchargement depuis la dernière release).</p>
<div id="gal-grid" class="gal-grid">${staticCards(data)}</div>
<noscript><p>Activez JavaScript pour charger la liste, ou consultez <a href="https://github.com/${EXAMPLES_REPO}/releases/latest">les exemples sur GitHub</a>.</p></noscript>
<script type="application/json" id="gallery-data">${json}</script></div>`;
}
function staticCards(list) {
  return list.map((e) => `<article class="gal-card"><div class="gal-top"><span class="gal-kind k-${slugify(e.kind || "exemple")}">${esc(e.kind || "Exemple")}</span><span class="gal-level">${esc(e.level || "")}</span></div><h3>${esc(e.title || e.id)}</h3><p class="gal-sum">${esc(e.summary || "")}</p><p class="gal-tags">${(e.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}</p><div class="gal-act"><a class="btn" href="${e.guideLocal || ""}">Lire le guide</a><a class="btn primary" href="https://github.com/${EXAMPLES_REPO}/releases/latest/download/${attr(e.asset || e.id + ".zip")}" rel="noopener">Télécharger (.zip)</a></div></article>`).join("");
}
function downloadBlock(id) {
  return `<div class="dl-box" data-example="${attr(id)}"><a class="btn primary dl-link" href="https://github.com/${EXAMPLES_REPO}/releases/latest/download/${attr(id)}.zip" rel="noopener">Télécharger l'exemple</a><span class="dl-note">Fichier .zip depuis la dernière release GitHub.</span></div>`;
}

/* ───────────── Pages ───────────── */
const pages = []; // {section, file, title(nav), url, group, ...}
const byBase = new Map();
for (const sec of nav.sections) {
  for (const p of sec.pages) {
    const slug = p.slug !== undefined ? p.slug : basename(p.file, ".md").replace(/^\d+-/, "");
    const tail = slug ? `${slug}/` : "";
    const page = { ...p, section: sec, slug, url: `${BASE}${sec.id}/${tail}`, path: `${sec.id}/${tail}` };
    pages.push(page); byBase.set(basename(p.file), page);
  }
}
const linkFn = (u) => {
  if (/^(https?:|mailto:|#)/.test(u)) return u;
  const m = u.match(/^(.*?\.md)(#.*)?$/);
  if (m) { const t = byBase.get(basename(m[1])); return t ? t.url + (m[2] || "") : null; }
  return u;
};

const stripTags = (h) => h.replace(/<\/?(?:code|a|strong|em|span)\b[^>]*>/g, "").replace(/<button[^>]*>.*?<\/button>/g, "").replace(/<a class="anchor"[^>]*>.*?<\/a>/g, "")
  .replace(/<[^>]+>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

/* ───────────── Gabarits ───────────── */
const tabs = (cur) => nav.sections.map((s) => {
  const first = pages.find((p) => p.section === s);
  return `<a href="${first.url}"${cur === s.id ? ' aria-current="page"' : ""}>${esc(s.title)}</a>`;
}).join("");

const AUTHOR = { "@type": "Person", name: "Kionga Timothée Splane" };
const PUBLISHER = { "@type": "Organization", name: "BERKIOS", url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/assets/logo.png` } };
const ldTag = (o) => `\n<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
const mdPathOf = (p) => (p.path ? (p.path.endsWith("/") ? (p.slug ? p.path.slice(0, -1) : p.path + "index") : p.path) : "index") + ".md";
function headExtra(page, title, desc) {
  const url = `${SITE_URL}/${page.path}`;
  return `\n<link rel="alternate" type="text/markdown" href="${SITE_URL}/${mdPathOf(page)}" title="Version Markdown">` + ldTag({
    "@context": "https://schema.org", "@type": "TechArticle", headline: title, description: desc, inLanguage: "fr", url, author: AUTHOR, publisher: PUBLISHER,
    isPartOf: { "@type": "WebSite", name: "BERKIOS Docs", url: SITE_URL },
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "BERKIOS Docs", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: page.section.title, item: `${SITE_URL}/${pages.find((q) => q.section === page.section).path}` },
      { "@type": "ListItem", position: 3, name: page.title, item: url }] } });
}
const mdLine = (page) => `<p class="md-link">Cette page en <a href="${BASE}${mdPathOf(page)}" type="text/markdown">Markdown</a> · <a href="${BASE}llms.txt">llms.txt</a> · <a href="${BASE}llms-full.txt">documentation complète pour les IA</a></p>`;

const layout = ({ title, desc, body, section, path = "", scripts = "", extra = "", robots = "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" }) => `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="Kionga Timothée Splane">
<link rel="canonical" href="${SITE_URL}/${path}">
<link rel="icon" href="${BASE}assets/favicon.png">
<meta name="robots" content="${robots}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${SITE_URL}/${path}"><meta property="og:site_name" content="BERKIOS Docs"><meta property="og:locale" content="fr_FR"><meta property="og:image" content="${SITE_URL}/assets/logo.png"><meta name="twitter:card" content="summary">
<link rel="alternate" type="text/plain" href="${SITE_URL}/llms.txt" title="llms.txt">${extra}
<script>try{var t=localStorage.getItem("bk-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="stylesheet" href="${BASE}assets/site.css">
</head>
<body data-base="${BASE}">
<a class="skip" href="#main">Aller au contenu</a>
<header class="top">
  <button class="icon-btn menu-btn" type="button" aria-label="Ouvrir le menu" aria-expanded="false"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <a class="brand" href="${BASE}"><img src="${BASE}assets/logo.png" alt="" width="28" height="28"><span>BERKIOS</span><em>Docs</em></a>
  <nav class="tabs" aria-label="Sections">${tabs(section)}</nav>
  <div class="search"><input id="q" type="search" placeholder="Rechercher…" autocomplete="off" aria-label="Rechercher dans la documentation"><div id="results" role="listbox" hidden></div></div>
  <button class="icon-btn theme-btn" type="button" aria-label="Changer de thème"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></button>
</header>
${body}
<footer class="foot">© BERKIOS · Créé par <a href="${BASE}apropos/auteur/">Kionga Timothée Splane</a> · <a href="${BASE}formation/experts/">Formation</a> · <a href="${BASE}reference/maintenir-la-doc/">Contribuer</a></footer>
<script src="${BASE}assets/site.js" defer></script>${scripts}
</body>
</html>`;

function pageHtml(page, idx) {
  const md = readFileSync(join(ROOT, "content", page.file), "utf8");
  const { html, toc, title } = renderMarkdown(md, linkFn);
  const sec = page.section;
  const secPages = pages.filter((p) => p.section === sec);
  let side = "", g = null;
  for (const p of secPages) {
    if (p.group && p.group !== g) { g = p.group; side += `<div class="grp">${esc(g)}</div>`; }
    side += `<a href="${p.url}"${p === page ? ' aria-current="page"' : ""}>${esc(p.title)}</a>`;
  }
  const mobileTabs = `<div class="grp">Sections</div>` + nav.sections.map((s) => `<a href="${pages.find((p) => p.section === s).url}">${esc(s.title)}</a>`).join("");
  const i = secPages.indexOf(page);
  const prev = secPages[i - 1], next = secPages[i + 1];
  const pn = `<nav class="pn" aria-label="Pages voisines">${prev ? `<a class="prev" href="${prev.url}"><small>Précédent</small>${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a class="next" href="${next.url}"><small>Suivant</small>${esc(next.title)}</a>` : "<span></span>"}</nav>`;
  const tocHtml = toc.length > 1 ? `<aside class="toc" aria-label="Sur cette page"><div class="grp">Sur cette page</div>${toc.map((t) => `<a class="l${t.level}" href="#${t.id}">${esc(t.text)}</a>`).join("")}</aside>` : "<aside class=\"toc\"></aside>";
  const desc = stripTags(html.match(/<p>.*?<\/p>/)?.[0] || nav.site.tagline).slice(0, 160);
  const body = `<div class="shell">
<aside class="side" id="side" aria-label="Menu de la section"><div class="side-in"><div class="grp sec">${esc(sec.title)}</div>${side}<div class="mob">${mobileTabs}</div></div></aside>
<main id="main"><article class="doc"><div class="crumb">${esc(sec.title)}</div>${html}${pn}${mdLine(page)}</article></main>
${tocHtml}
</div>`;
  page.desc = desc;
  const text = stripTags(html);
  return {
    out: layout({ title: `${title || page.title} · ${nav.site.title}`, desc, body, section: sec.id, path: page.path, extra: headExtra(page, title || page.title, desc),
      scripts: /id="gallery"|class="dl-box"/.test(html) ? `\n<script src="${BASE}assets/gallery.js" defer></script>` : "" }),
    index: [{ t: title || page.title, s: sec.title, u: page.url, x: text.slice(0, 40000) },
      ...toc.map((h) => ({ t: `${page.title} › ${h.text}`, s: sec.title, u: `${page.url}#${h.id}`, x: "" }))],
  };
}

function homeHtml() {
  const card = (id, name, tag, text, link) => `<a class="card" href="${pages.find((p) => p.section.id === id).url}"><span class="tag">${tag}</span><h3>${name}</h3><p>${text}</p><span class="go">${link} →</span></a>`;
  const body = `<main id="main" class="home">
<section class="hero">
  <img src="${BASE}assets/logo.png" alt="" width="72" height="72">
  <h1>Apprenez à programmer avec BERKIOS</h1>
  <p class="lead">${esc(nav.site.tagline)} Des leçons progressives, des exemples qui fonctionnent, dans votre langue.</p>
  <div class="cta"><a class="btn primary" href="${byBase.get("choisir.md").url}">Commencer</a><a class="btn" href="${byBase.get("telecharger.md").url}">Télécharger le Studio</a></div>
</section>
<section class="why">
  <span class="eyebrow">Pourquoi BERKIOS existe</span>
  <h2>Une nouvelle ère informatique où tout le monde programme.</h2>
  <div class="why-grid">
    <div class="why-text">
      <p>Chaque être humain a au moins un problème à résoudre. Pourtant, créer le logiciel qui le résout a longtemps exigé des années d'études.</p>
      <p><strong>BERKIOS change cela.</strong> On ne doit plus passer des dizaines d'années pour devenir programmeur ou développeur : celui qui a une idée capable de sauver le monde doit pouvoir créer l'application qui peut le changer.</p>
      <p>Il est conçu pour tous. <strong>Si vous savez bouger la souris et taper au clavier, vous avez déjà l'atout.</strong></p>
      <p><a class="btn" href="${byBase.get("pourquoi.md").url}">Lire notre mission</a></p>
    </div>
    <ul class="why-points">
      <li><b>1</b><span>Un problème à résoudre,<br>une application pour y répondre.</span></li>
      <li><b>2</b><span>Pas des dizaines d'années d'apprentissage : on commence aujourd'hui.</span></li>
      <li><b>3</b><span>Une souris, un clavier, une idée : c'est suffisant pour démarrer.</span></li>
    </ul>
  </div>
</section>
<section class="cards">
  ${card("studio", "BERKIOS Studio", "Visuel", "Dessinez votre interface, ajoutez de petits scripts aux composants et voyez le résultat tout de suite.", "Parcours Studio")}
  ${card("code", "BERKIOS Code", "Description", "Décrivez toute une application dans un fichier texte lisible, presque en langage naturel.", "Parcours Code")}
  ${card("core", "BERKIOS Core", "Langage", "Variables, fonctions, classes, modules : un vrai langage typé, en français ou dans votre langue.", "Parcours Core")}
</section>
<section class="train"><div><h2>Voulez-vous être formé par nos experts ?</h2><p>Un accompagnement direct, de l'installation à votre premier projet.</p></div><a class="btn wa" href="https://wa.me/243813780223?text=Bonjour%2C%20je%20souhaite%20%C3%AAtre%20form%C3%A9%20sur%20BERKIOS." target="_blank" rel="noopener">Contact WhatsApp : +243 81 37 80 223</a></section>
<section class="try">
  <div><h2>Un premier programme Core</h2><p>Trois lignes, une commande, un résultat.</p>
  <p><a class="btn" href="${byBase.get("premiers-pas.md").url}">Suivre la leçon</a></p></div>
  <div class="code"><pre data-lang="text"><code class="language-text">${highlight('module "Bonjour"\n\nfonction principale() -> Entier\n  afficher "Bonjour BERKIOS !"\n  retourner 0', "text")}</code></pre></div>
</section>
<section class="steps"><h2>Par où commencer ?</h2>
<ol><li><strong>Téléchargez</strong> <a href="${byBase.get("telecharger.md").url}">le Studio</a> (installateur Windows).</li>
<li><strong>Choisissez</strong> <a href="${byBase.get("choisir.md").url}">Studio, Code ou Core</a> selon votre façon d'apprendre.</li>
<li><strong>Pratiquez</strong> : chaque page contient un exemple à copier-coller.</li>
<li><strong>Consultez</strong> le <a href="${byBase.get("08-cent-nouvelles-commandes.md").url}">catalogue des commandes</a> quand vous cherchez une fonction précise.</li></ol></section>
</main>`;
  return layout({ title: `${nav.site.title} — Apprendre BERKIOS`, desc: nav.site.tagline, body, section: "", path: "",
    extra: ldTag({ "@context": "https://schema.org", "@graph": [
      { "@type": "WebSite", name: "BERKIOS Docs", url: SITE_URL, inLanguage: "fr", description: nav.site.tagline, publisher: PUBLISHER },
      PUBLISHER, { ...AUTHOR, jobTitle: "Créateur de BERKIOS" }] }) });
}

/* ───────────── Écriture ───────────── */
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, "assets"), join(OUT, "assets"), { recursive: true });
const write = (p, c) => { mkdirSync(dirname(join(OUT, p)), { recursive: true }); writeFileSync(join(OUT, p), c); };

write("index.html", homeHtml());
const index = [];
pages.forEach((p, i) => { const r = pageHtml(p, i); write(`${p.path}index.html`, r.out); index.push(...r.index); });
write("assets/search-index.json", JSON.stringify(index));
write("404.html", layout({ title: "Page introuvable · " + nav.site.title, desc: "Page introuvable", section: "", robots: "noindex",
  body: `<main id="main" class="home"><section class="hero"><h1>Page introuvable</h1><p class="lead">Cette page n'existe pas ou a été déplacée.</p><div class="cta"><a class="btn primary" href="${BASE}">Retour à l'accueil</a></div></section></main>` }));
/* ───────────── Versions pour les IA : Markdown par page, llms.txt, llms-full.txt ───────────── */
const absLink = (u, page) => {
  if (/^(https?:|mailto:)/.test(u)) return u;
  const m = u.match(/^(.*?\.md)(#.*)?$/);
  if (m) { const t = byBase.get(basename(m[1])); return t ? new URL(t.url, SITE_URL).href + (m[2] || "") : null; }
  return new URL(u, new URL(page.url, SITE_URL)).href;
};
const releaseUrl = (id) => `https://github.com/${EXAMPLES_REPO}/releases/latest/download/${id}.zip`;
function galleryMarkdown() {
  return `Exemples du dépôt https://github.com/${EXAMPLES_REPO} (fichiers .zip de la dernière release) :\n\n` + galleryCatalog.examples.map((e) =>
    `- **${e.title}** (${e.kind}, ${e.level}) : ${e.summary}\n  - Guide : ${new URL(exampleGuideUrl(e.id), SITE_URL).href}\n  - Téléchargement : ${releaseUrl(e.id)}`).join("\n");
}
function toMarkdown(page) {
  let md = readFileSync(join(ROOT, "content", page.file), "utf8").replace(/\r\n/g, "\n");
  md = md.replace(/^\{\{galerie\}\}$/m, () => galleryMarkdown());
  md = md.replace(/^\{\{telechargement:([a-z0-9-]+)\}\}$/gm, (_, id) => `Télécharger l'exemple : ${releaseUrl(id)}`);
  let fence = false;
  md = md.split("\n").map((l) => {
    if (/^```/.test(l)) { fence = !fence; return l; }
    return fence ? l : l.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => { const x = absLink(u, page); return x ? `[${t}](${x})` : t; });
  }).join("\n");
  const nl = md.indexOf("\n");
  return md.slice(0, nl) + `\n\nSource : ${new URL(page.url, SITE_URL).href} · Section : ${page.section.title} · Documentation officielle BERKIOS (https://docs.berkios.online)\n` + md.slice(nl) .replace(/\n+$/, "\n");
}
const mdOut = new Map();
for (const p of pages) { const md = toMarkdown(p); mdOut.set(p, md); write(mdPathOf(p), md); }

const intro = `BERKIOS est une plateforme pour créer ses propres applications sans passer des années à apprendre à programmer. Elle comprend BERKIOS Studio (concevoir une interface à la souris), BERKIOS Code (décrire une application dans un fichier texte .bk, presque en langage naturel) et BERKIOS Core (un langage de programmation typé, fichiers .bks). Le code s'écrit en français, anglais, espagnol ou swahili. BERKIOS a été créé par Kionga Timothée Splane ; le nom vient de BER (Bernadette), KIO (Kionga) et S (Splane). Studio à télécharger : https://graphic.berkios.online/download.html`;
const home = `# BERKIOS Docs\n\n> ${nav.site.tagline}\n\n${intro}\n\n` + nav.sections.map((sec) => `## ${sec.title}\n\n` + pages.filter((p) => p.section === sec).map((p) => `- [${p.title}](${new URL(p.url, SITE_URL).href})`).join("\n")).join("\n\n") + "\n";
write("index.md", home);

let llms = `# BERKIOS Docs\n\n> ${nav.site.tagline} Documentation officielle en français : installation, tutoriels, langage Core, fichiers .bk, modules, exemples complets avec leur code.\n\n${intro}\n\nChaque page est disponible en Markdown en ajoutant « .md » à son adresse (exemple : ${SITE_URL}/core/premiers-pas.md). Tout le contenu, code compris, est réuni dans ${SITE_URL}/llms-full.txt.\n\n`;
for (const sec of nav.sections) {
  llms += `## ${sec.id === "reference" ? "Optional" : sec.title}\n\n` + pages.filter((p) => p.section === sec)
    .map((p) => `- [${p.title}](${SITE_URL}/${mdPathOf(p)}): ${p.desc || ""}`).join("\n") + "\n\n";
}
write("llms.txt", llms.trimEnd() + "\n");
write("llms-full.txt", `# BERKIOS Docs : documentation complète\n\n> ${nav.site.tagline}\n\n${intro}\n\n` + pages.map((p) => `\n---\n\n${mdOut.get(p)}`).join("\n"));

/* ───────────── Robots, sitemap ───────────── */
const BOTS = ["Googlebot", "Bingbot", "DuckDuckBot", "Applebot", "Baiduspider", "YandexBot", "Qwantify",
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "Claude-Web", "anthropic-ai",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Meta-ExternalAgent", "Meta-ExternalFetcher", "FacebookBot",
  "Amazonbot", "CCBot", "cohere-ai", "MistralAI-User", "DuckAssistBot", "YouBot", "Bytespider", "Diffbot", "Timpibot"];
write("robots.txt", `# BERKIOS Docs : tous les robots sont les bienvenus, y compris les robots des IA et des moteurs de recherche.
# Version lisible par les IA : ${SITE_URL}/llms.txt et ${SITE_URL}/llms-full.txt

User-agent: *
Allow: /
Content-Signal: search=yes, ai-input=yes, ai-train=yes

${BOTS.map((b) => `User-agent: ${b}\nAllow: /`).join("\n\n")}

Sitemap: ${SITE_URL}/sitemap.xml
`);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", ...pages.map((p) => p.path)].map((u) => `  <url><loc>${SITE_URL}/${u}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`✔ ${pages.length} pages + accueil → ${OUT} (base « ${BASE} »)`);
