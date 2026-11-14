/* Galerie BERKIOS : charge les exemples depuis le dépôt GitHub et leur dernière release. */
(function () {
  var base = document.body.dataset.base || "/";
  var REPO = "berkiosbuinu-server/examples";
  var API = "https://api.github.com/repos/" + REPO + "/releases/latest";
  var RAW = ["main", "master"].map(function (b) { return "https://raw.githubusercontent.com/" + REPO + "/" + b + "/catalog.json"; });
  var TTL = 10 * 60 * 1000;

  var store = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };
  function cached(key) {
    var raw = store.get(key); if (!raw) return null;
    try { var o = JSON.parse(raw); if (Date.now() - o.t < TTL) return o.v; } catch (e) {}
    return null;
  }
  var safeUrl = function (u, hosts) {
    try { var x = new URL(u); return x.protocol === "https:" && hosts.indexOf(x.hostname) >= 0 ? x.href : ""; } catch (e) { return ""; }
  };
  var fmtSize = function (n) { return n > 1048576 ? (n / 1048576).toFixed(1).replace(".", ",") + " Mo" : Math.max(1, Math.round(n / 1024)) + " Ko"; };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

  /* Dernière release : { state: "ok"|"none"|"error", tag, assets: {nom: {url,size}} } */
  var releasePromise = null;
  function getRelease() {
    if (releasePromise) return releasePromise;
    var c = cached("bk-gal-release");
    if (c) return (releasePromise = Promise.resolve(c));
    releasePromise = fetch(API, { headers: { Accept: "application/vnd.github+json" } }).then(function (r) {
      if (r.status === 404) return { state: "none", assets: {} };
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json().then(function (j) {
        var assets = {};
        (j.assets || []).forEach(function (a) {
          var u = safeUrl(a.browser_download_url, ["github.com"]);
          if (u) assets[a.name] = { url: u, size: a.size || 0 };
        });
        return { state: "ok", tag: j.tag_name || "", date: j.published_at || "", assets: assets };
      });
    }).then(function (v) { store.set("bk-gal-release", JSON.stringify({ t: Date.now(), v: v })); return v; })
      .catch(function () { return { state: "error", assets: {} }; });
    return releasePromise;
  }

  /* Catalogue du dépôt (catalog.json à la racine) */
  function getRemoteCatalog() {
    var c = cached("bk-gal-catalog"); if (c) return Promise.resolve(c);
    var i = 0;
    function next() {
      if (i >= RAW.length) return Promise.resolve(null);
      return fetch(RAW[i++]).then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (j) { if (!j || !Array.isArray(j.examples)) throw 0; store.set("bk-gal-catalog", JSON.stringify({ t: Date.now(), v: j })); return j; })
        .catch(next);
    }
    return next();
  }

  /* Boutons « Télécharger » des pages de guide */
  document.querySelectorAll(".dl-box").forEach(function (box) {
    var id = box.dataset.example;
    getRelease().then(function (rel) {
      var a = rel.assets[id + ".zip"], link = box.querySelector(".dl-link"), note = box.querySelector(".dl-note");
      if (a) {
        link.href = a.url; link.removeAttribute("target");
        link.textContent = "Télécharger l'exemple (.zip, " + fmtSize(a.size) + ")";
        note.textContent = "Version " + (rel.tag || "la plus récente") + " depuis GitHub.";
      } else if (rel.state === "error") {
        note.textContent = "GitHub n'a pas pu être joint : le bouton ouvre la page des releases.";
      } else {
        link.textContent = "Voir les releases sur GitHub";
        note.textContent = "Cet exemple sera bientôt disponible au téléchargement.";
      }
    });
  });

  /* Page Galerie */
  var root = document.getElementById("gallery"); if (!root) return;
  var grid = document.getElementById("gal-grid"), status = document.getElementById("gal-status");
  var q = document.getElementById("gal-q"), level = document.getElementById("gal-level");
  var kind = "", items = [], rel = { state: "ok", assets: {} };
  var embedded = [];
  try { embedded = JSON.parse(document.getElementById("gallery-data").textContent).examples || []; } catch (e) {}
  var norm = function (s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); };

  function merge(remote) {
    var map = {}, order = [];
    function put(e, local) {
      if (!e || typeof e.id !== "string" || !/^[a-z0-9-]+$/.test(e.id)) return;
      var cur = map[e.id]; if (!cur) { cur = map[e.id] = { id: e.id }; order.push(e.id); }
      ["title", "summary", "kind", "level"].forEach(function (k) { if (typeof e[k] === "string" && e[k]) cur[k] = e[k]; });
      if (Array.isArray(e.tags)) cur.tags = e.tags.filter(function (t) { return typeof t === "string"; }).slice(0, 6);
      if (typeof e.asset === "string") cur.asset = e.asset;
      if (local && e.guideLocal) cur.guide = e.guideLocal;
      else if (!cur.guide && typeof e.guide === "string") { var g = safeUrl(e.guide, ["docs.berkios.online"]); if (g) cur.guide = g; }
    }
    embedded.forEach(function (e) { put(e, true); });
    if (remote) remote.examples.forEach(function (e) { put(e, false); });
    Object.keys(rel.assets).forEach(function (n) {
      var m = n.match(/^([a-z0-9-]+)\.zip$/); if (m && !map[m[1]]) put({ id: m[1], title: m[1].replace(/^\d+-/, "").replace(/-/g, " "), kind: "Exemple", asset: n }, false);
    });
    return order.sort().map(function (id) { return map[id]; });
  }

  function card(e) {
    var c = el("article", "gal-card");
    var top = el("div", "gal-top");
    top.appendChild(el("span", "gal-kind k-" + norm(e.kind || "exemple"), e.kind || "Exemple"));
    if (e.level) top.appendChild(el("span", "gal-level", e.level));
    c.appendChild(top);
    c.appendChild(el("h3", "", e.title || e.id));
    if (e.summary) c.appendChild(el("p", "gal-sum", e.summary));
    if (e.tags && e.tags.length) { var t = el("p", "gal-tags"); e.tags.forEach(function (x) { t.appendChild(el("span", "", x)); }); c.appendChild(t); }
    var act = el("div", "gal-act");
    var g = e.guide || ("https://github.com/" + REPO + "/tree/main/examples/" + e.id);
    var guide = el("a", "btn", e.guide ? "Lire le guide" : "Voir sur GitHub"); guide.href = g;
    if (!e.guide || /^https?:/.test(g)) { guide.target = "_blank"; guide.rel = "noopener"; }
    act.appendChild(guide);
    var asset = rel.assets[e.asset || (e.id + ".zip")];
    if (asset) { var d = el("a", "btn primary", "Télécharger · " + fmtSize(asset.size)); d.href = asset.url; act.appendChild(d); }
    else act.appendChild(el("span", "gal-soon", rel.state === "error" ? "Téléchargement indisponible" : "Bientôt disponible"));
    c.appendChild(act);
    return c;
  }

  function render() {
    var term = norm(q.value), lv = level.value, shown = 0;
    grid.textContent = "";
    items.forEach(function (e) {
      if (kind && e.kind !== kind) return;
      if (lv && e.level !== lv) return;
      if (term && norm([e.title, e.summary, (e.tags || []).join(" "), e.kind].join(" ")).indexOf(term) < 0) return;
      grid.appendChild(card(e)); shown++;
    });
    if (!shown) grid.appendChild(el("p", "gal-empty", "Aucun exemple ne correspond à ce filtre."));
  }

  function setStatus() {
    var n = Object.keys(rel.assets).filter(function (k) { return /\.zip$/.test(k); }).length;
    if (rel.state === "ok") status.textContent = "Dernière version : " + (rel.tag || "—") + " · " + n + " exemple" + (n > 1 ? "s" : "") + " à télécharger.";
    else if (rel.state === "none") status.textContent = "Les fichiers à télécharger arrivent bientôt : les guides sont déjà disponibles.";
    else status.textContent = "GitHub n'a pas pu être joint (connexion ou limite atteinte). Les guides restent consultables ; réessayez plus tard.";
  }

  q.addEventListener("input", render);
  level.addEventListener("change", render);
  Array.prototype.forEach.call(root.querySelectorAll(".chip"), function (b) {
    b.addEventListener("click", function () {
      Array.prototype.forEach.call(root.querySelectorAll(".chip"), function (x) { x.classList.toggle("on", x === b); });
      kind = b.dataset.kind; render();
    });
  });

  items = merge(null); render();   // affichage immédiat avec le catalogue embarqué
  Promise.all([getRelease(), getRemoteCatalog()]).then(function (r) {
    rel = r[0]; items = merge(r[1]); setStatus(); render();
  });
})();
