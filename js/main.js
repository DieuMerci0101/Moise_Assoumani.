/* Moïse Assoumani — interactions */
(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.getElementById("siteHeader");
  var nav = document.getElementById("siteNav");
  var toggle = document.querySelector(".menu-toggle");
  var scrim = document.getElementById("navScrim");
  var year = document.getElementById("year");

  var themeToggle = document.getElementById("themeToggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var langToggle = document.getElementById("langToggle");
  var langMenu = document.getElementById("langMenu");
  var langCode = document.getElementById("langCode");

  var translations = window.MOISE_I18N || { en: {}, ee: {} };
  var currentLang = "fr";
  var frText = {};
  var frHtml = {};
  var frAria = {};
  var frAlt = {};
  var frTitle = document.title;
  var descMeta = document.querySelector('meta[name="description"]');
  var frDescription = descMeta ? descMeta.getAttribute("content") : "";
  var frUi = {
    "menu.open": "Ouvrir le menu",
    "menu.close": "Fermer le menu",
    "theme.toLight": "Passer en mode clair",
    "theme.toDark": "Passer en mode sombre",
    "lang.label": "Changer de langue"
  };

  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Capture French source strings ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
    frText[el.getAttribute("data-i18n")] = el.textContent;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-html]"), function (el) {
    frHtml[el.getAttribute("data-i18n-html")] = el.innerHTML;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-aria]"), function (el) {
    frAria[el.getAttribute("data-i18n-aria")] = el.getAttribute("aria-label") || "";
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-alt]"), function (el) {
    frAlt[el.getAttribute("data-i18n-alt")] = el.getAttribute("alt") || "";
  });

  function translate(key) {
    if (currentLang !== "fr") {
      var dict = translations[currentLang] || {};
      if (dict[key] != null) return dict[key];
    }
    if (frUi[key] != null) return frUi[key];
    if (frText[key] != null) return frText[key];
    if (frHtml[key] != null) return frHtml[key];
    return "";
  }

  function updateControlLabels() {
    if (themeToggle) {
      var next = root.getAttribute("data-theme") === "light" ? "theme.toDark" : "theme.toLight";
      var themeLabel = translate(next);
      themeToggle.setAttribute("aria-label", themeLabel);
      themeToggle.setAttribute("title", themeLabel);
    }
    if (langToggle) {
      var langLabel = translate("lang.label");
      langToggle.setAttribute("aria-label", langLabel);
      langToggle.setAttribute("title", langLabel);
    }
    if (toggle) {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-label", translate(isOpen ? "menu.close" : "menu.open"));
    }
  }

  /* ---------- Language ---------- */
  function applyLang(lang) {
    if (lang !== "fr" && lang !== "en" && lang !== "ee") lang = "fr";
    currentLang = lang;
    var dict = lang === "fr" ? null : (translations[lang] || {});

    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      var key = el.getAttribute("data-i18n");
      var value = dict && dict[key] != null ? dict[key] : frText[key];
      if (value != null) el.textContent = value;
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-html]"), function (el) {
      var key = el.getAttribute("data-i18n-html");
      var value = dict && dict[key] != null ? dict[key] : frHtml[key];
      if (value != null) el.innerHTML = value;
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-aria]"), function (el) {
      var key = el.getAttribute("data-i18n-aria");
      var value = dict && dict[key] != null ? dict[key] : frAria[key];
      if (value) el.setAttribute("aria-label", value);
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-alt]"), function (el) {
      var key = el.getAttribute("data-i18n-alt");
      var value = dict && dict[key] != null ? dict[key] : frAlt[key];
      if (value) el.setAttribute("alt", value);
    });

    var title = dict && dict["meta.title"] ? dict["meta.title"] : frTitle;
    var description = dict && dict["meta.description"] ? dict["meta.description"] : frDescription;
    document.title = title;
    if (descMeta) descMeta.setAttribute("content", description);

    root.setAttribute("lang", lang);
    if (langCode) langCode.textContent = lang.toUpperCase();

    Array.prototype.forEach.call(document.querySelectorAll(".lang-option"), function (option) {
      var active = option.getAttribute("data-lang") === lang;
      option.classList.toggle("is-active", active);
      option.setAttribute("aria-checked", String(active));
    });

    updateControlLabels();
    try { localStorage.setItem("moise-lang", lang); } catch (e) {}
  }

  function setLangMenu(open) {
    if (!langMenu || !langToggle) return;
    langMenu.hidden = !open;
    langToggle.setAttribute("aria-expanded", String(open));
    langToggle.classList.toggle("is-open", open);
  }

  if (langToggle && langMenu) {
    langToggle.addEventListener("click", function (event) {
      event.stopPropagation();
      setLangMenu(langMenu.hidden);
    });

    langMenu.addEventListener("click", function (event) {
      var option = event.target.closest("[data-lang]");
      if (!option) return;
      applyLang(option.getAttribute("data-lang"));
      setLangMenu(false);
      langToggle.focus();
    });

    langMenu.addEventListener("keydown", function (event) {
      var options = Array.prototype.slice.call(langMenu.querySelectorAll(".lang-option"));
      var index = options.indexOf(document.activeElement);
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        var next = event.key === "ArrowDown" ? index + 1 : index - 1;
        if (next < 0) next = options.length - 1;
        if (next >= options.length) next = 0;
        options[next].focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        options[0].focus();
      } else if (event.key === "End") {
        event.preventDefault();
        options[options.length - 1].focus();
      } else if (event.key === "Tab") {
        setLangMenu(false);
      }
    });

    langToggle.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setLangMenu(true);
        var active = langMenu.querySelector(".lang-option.is-active") || langMenu.querySelector(".lang-option");
        if (active) active.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (langMenu.hidden) return;
      if (!event.target.closest(".lang-switch")) setLangMenu(false);
    });
  }

  /* ---------- Theme ---------- */
  function applyTheme(theme, persist) {
    theme = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", theme);
    if (themeMeta) themeMeta.setAttribute("content", theme === "light" ? "#f8f4ec" : "#111214");
    updateControlLabels();
    if (persist) {
      try { localStorage.setItem("moise-theme", theme); } catch (e) {}
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light", true);
    });
  }

  /* ---------- Header progress ---------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 10);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    header.style.setProperty("--progress", progress.toFixed(4));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Mobile nav ---------- */
  function isMobileNav() {
    return window.innerWidth <= 860;
  }

  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
    if (scrim) scrim.hidden = !open;
    if (open) setLangMenu(false);
    updateControlLabels();
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
  }

  if (scrim) {
    scrim.addEventListener("click", function () { setMenu(false); });
  }

  Array.prototype.forEach.call(document.querySelectorAll("a[href^='#']"), function (link) {
    link.addEventListener("click", function () {
      if (isMobileNav()) setMenu(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (langMenu && !langMenu.hidden) {
      setLangMenu(false);
      if (langToggle) langToggle.focus();
    }
    setMenu(false);
  });

  window.addEventListener("resize", function () {
    if (!isMobileNav()) setMenu(false);
  });

  /* ---------- Active section link ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var sections = Array.prototype.slice.call(document.querySelectorAll("[data-section]"));

  function setActive() {
    if (!sections.length || !links.length) return;
    var current = "home";
    var offset = 160;
    sections.forEach(function (section) {
      var rect = section.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) current = section.getAttribute("data-section");
    });
    if ((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 80)) {
      current = sections[sections.length - 1].getAttribute("data-section");
    }
    links.forEach(function (link) {
      var active = link.getAttribute("data-nav") === current;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", setActive, { passive: true });
  setActive();

  /* ---------- Subtle reveal on scroll ---------- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(
    ".section-head, .work-card, .timeline-item, .skill-card, .about-text, .about-timeline, .contact-main, .contact-details"
  ));

  if (!reduce && "IntersectionObserver" in window) {
    revealItems.forEach(function (el) {
      el.classList.add("reveal");
    });

    // Stagger elements that share the same parent (cards, rows, timeline…)
    revealItems.forEach(function (el) {
      var parent = el.parentElement;
      if (!parent) return;
      var group = Array.prototype.filter.call(parent.children, function (child) {
        return child.classList && child.classList.contains("reveal");
      });
      var index = group.indexOf(el);
      if (index > 0) el.style.transitionDelay = (Math.min(index, 6) * 70) + "ms";
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.classList.add("is-visible");
          io.unobserve(el);
          // Once the entrance is over, drop the inline delay so hover motion stays instant.
          window.setTimeout(function () { el.style.transitionDelay = ""; }, 1400);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealItems.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Portrait: float, tilt, wave ---------- */
  var portrait = document.getElementById("portrait");
  var portraitStage = document.getElementById("portraitStage");
  var portraitBubble = document.getElementById("portraitBubble");
  var greetingTimer = null;
  var canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function showGreeting() {
    if (!portrait || !portraitBubble) return;
    portrait.classList.remove("is-waving");
    void portrait.offsetWidth;
    portrait.classList.add("is-waving");
    portraitBubble.classList.add("is-visible");
    if (greetingTimer) clearTimeout(greetingTimer);
    greetingTimer = setTimeout(function () {
      portrait.classList.remove("is-waving");
      portraitBubble.classList.remove("is-visible");
    }, 2400);
  }

  if (portrait && portraitStage) {
    if (!reduce && canHover) {
      var tiltFrame = null;
      portrait.addEventListener("pointermove", function (event) {
        var rect = portrait.getBoundingClientRect();
        var px = (event.clientX - rect.left) / rect.width - 0.5;
        var py = (event.clientY - rect.top) / rect.height - 0.5;
        if (tiltFrame) cancelAnimationFrame(tiltFrame);
        tiltFrame = requestAnimationFrame(function () {
          portraitStage.style.setProperty("--ry", (px * 12).toFixed(2) + "deg");
          portraitStage.style.setProperty("--rx", (-py * 10).toFixed(2) + "deg");
        });
      });
      portrait.addEventListener("pointerleave", function () {
        portraitStage.style.setProperty("--ry", "0deg");
        portraitStage.style.setProperty("--rx", "0deg");
      });
    }

    portraitStage.addEventListener("click", showGreeting);

    if (!reduce) {
      try {
        if (!sessionStorage.getItem("moise-greet")) {
          sessionStorage.setItem("moise-greet", "1");
          setTimeout(function () {
            if (document.visibilityState === "visible") showGreeting();
          }, 1600);
        }
      } catch (e) {}
    }
  }

  /* ---------- Boot ---------- */
  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark", false);

  var initialLang = root.getAttribute("lang");
  if (initialLang !== "en" && initialLang !== "ee" && initialLang !== "fr") initialLang = "fr";
  applyLang(initialLang);
})();
