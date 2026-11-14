(function () {
  var base = document.body.dataset.base || "/";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* Thème */
  $(".theme-btn").addEventListener("click", function () {
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    store.set("bk-theme", root.dataset.theme);
  });

  /* Menu mobile */
  var menu = $(".menu-btn");
  menu.addEventListener("click", function () {
    var open = document.body.classList.toggle("nav-open");
    menu.setAttribute("aria-expanded", open);
  });
  document.addEventListener("click", function (e) {
    if (document.body.classList.contains("nav-open") && !e.target.closest(".side") && !e.target.closest(".menu-btn")) {
      document.body.classList.remove("nav-open"); menu.setAttribute("aria-expanded", "false");
    }
  });

  /* Copier le code (boutons ajoutés ici pour garder le HTML lisible par les robots) */
  $$(".code").forEach(function (box) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "copy"; b.textContent = "Copier"; b.setAttribute("aria-label", "Copier le code");
    box.appendChild(b);
    b.addEventListener("click", function () {
      var code = box.querySelector("code").innerText;
      var done = function (ok) { b.textContent = ok ? "Copié ✓" : "Échec"; setTimeout(function () { b.textContent = "Copier"; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(code).then(function () { done(true); }, function () { done(false); });
      else done(false);
    });
  });

  /* Table des matières : section active */
  var links = $$(".toc a");
  if (links.length && "IntersectionObserver" in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { links.forEach(function (a) { a.classList.remove("on"); }); map[en.target.id].classList.add("on"); }
      });
    }, { rootMargin: "-70px 0px -70% 0px" });
    $$(".doc h2[id], .doc h3[id]").forEach(function (h) { if (map[h.id]) io.observe(h); });
  }

  /* Recherche */
  var q = $("#q"), box = $("#results"), index = null, loading = null, sel = -1;
  var norm = function (s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  function load() {
    if (index) return Promise.resolve();
    if (!loading) loading = fetch(base + "assets/search-index.json").then(function (r) { return r.json(); }).then(function (d) {
      index = d.map(function (e) { e.nt = norm(e.t); e.nx = norm(e.x); return e; });
    });
    return loading;
  }
  function snippet(e, terms) {
    if (!e.x) return e.s;
    var i = -1;
    for (var k = 0; k < terms.length && i < 0; k++) i = e.nx.indexOf(terms[k]);
    if (i < 0) return e.s;
    var a = Math.max(0, i - 40);
    return (a ? "…" : "") + esc(e.x.slice(a, a + 130)) + "…";
  }
  function run() {
    var terms = norm(q.value).split(/\s+/).filter(function (t) { return t.length > 1; });
    if (!terms.length) { box.hidden = true; return; }
    var res = [];
    index.forEach(function (e) {
      var score = 0;
      for (var i = 0; i < terms.length; i++) {
        var t = terms[i], inT = e.nt.indexOf(t) >= 0, inX = e.nx.indexOf(t) >= 0;
        if (!inT && !inX) return;
        score += (inT ? 10 : 0) + (inX ? 1 : 0);
      }
      if (!e.x) score += 4; // titre de section
      res.push({ e: e, score: score });
    });
    res.sort(function (a, b) { return b.score - a.score; });
    res = res.slice(0, 8); sel = -1;
    box.innerHTML = res.length ? res.map(function (r) {
      return '<a href="' + r.e.u + '" role="option"><b>' + esc(r.e.t) + "</b><small>" + snippet(r.e, terms) + "</small></a>";
    }).join("") : '<div class="none">Aucun résultat pour « ' + esc(q.value) + " ».</div>";
    box.hidden = false;
  }
  q.addEventListener("input", function () { load().then(run); });
  q.addEventListener("focus", function () { load(); });
  q.addEventListener("keydown", function (e) {
    var items = $$("a", box);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!items.length) return;
      sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items.forEach(function (a, i) { a.classList.toggle("on", i === sel); });
      items[sel].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && items.length) {
      location.href = (items[sel] || items[0]).getAttribute("href");
    } else if (e.key === "Escape") { box.hidden = true; q.blur(); }
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".search")) box.hidden = true; });
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if ((e.key === "/" && tag !== "input" && tag !== "textarea") || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault(); q.focus(); q.select();
    }
  });
})();
