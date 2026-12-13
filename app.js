(function () {
  var LANGS = ["kk", "ru", "en"];
  function pickLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(q) > -1) return q;
    try { var s = localStorage.getItem("lang"); if (LANGS.indexOf(s) > -1) return s; } catch (e) {}
    var n = (navigator.language || "").slice(0, 2);
    return LANGS.indexOf(n) > -1 ? n : "ru";
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function apply(lang) {
    var t = I18N[lang];
    document.documentElement.lang = lang;
    document.title = t.meta_title;
    document.querySelector('meta[name="description"]').setAttribute("content", t.meta_desc);
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = t[n.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (n) { n.setAttribute("aria-label", t[n.dataset.i18nAria]); });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });

    var sl = document.getElementById("subjectList"); sl.textContent = "";
    t.subjects.forEach(function (s) {
      var li = el("li"); li.appendChild(el("h3", "", s[0])); li.appendChild(el("p", "", s[1])); sl.appendChild(li);
    });
    var pl = document.getElementById("projectList"); pl.textContent = "";
    t.projects.forEach(function (p) {
      var li = el("li"); li.appendChild(el("span", "tag", t.tag_project)); li.appendChild(el("h3", "", p[0])); li.appendChild(el("p", "", p[1])); pl.appendChild(li);
    });

    var school = document.getElementById("school"), sv = SITE_CONFIG.school[lang];
    school.hidden = !sv; school.textContent = sv ? t.schoolLabel + ": " + sv : "";
    var ach = SITE_CONFIG.achievements[lang] || [], box = document.getElementById("achievements"), al = document.getElementById("achList");
    al.textContent = ""; box.hidden = ach.length === 0;
    ach.forEach(function (a) { al.appendChild(el("li", "", a)); });

    var links = SITE_CONFIG.links.filter(function (l) { return l.url; }), ll = document.getElementById("linkList");
    ll.textContent = ""; ll.hidden = links.length === 0;
    links.forEach(function (l) {
      var li = el("li"), a = el("a", "btn", l.label);
      a.href = l.url;
      if (l.url.indexOf("mailto:") !== 0) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      li.appendChild(a); ll.appendChild(li);
    });

    try { localStorage.setItem("lang", lang); } catch (e) {}
    history.replaceState(null, "", "?lang=" + lang + location.hash);
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.dataset.lang); });
  });
  apply(pickLang());
})();
