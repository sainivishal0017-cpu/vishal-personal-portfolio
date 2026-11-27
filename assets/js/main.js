/* Infinite Vishal — renders the site from assets/js/config.js. You normally don't need to edit this file. */
(function () {
  "use strict";
  var S = window.SITE || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  var ICONS = {
    chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><path d="M5 16l5-5 4 3 6-7"/><path d="M15 7h5v5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2.5l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.3"/><circle cx="10" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/><path d="M13 3.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" fill="currentColor"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5V20h16V9.5"/><path d="M2.5 9.5L5 4h14l2.5 5.5a2.6 2.6 0 0 1-4.8 1.2 2.6 2.6 0 0 1-4.7 0 2.6 2.6 0 0 1-4.7 0 2.6 2.6 0 0 1-4.8-1.2z"/><path d="M9.5 20v-5h5v5"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.7 12 4.7 12 4.7s-5.9 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8zM10 15.1V8.9l5.2 3.1z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg>'
  };
  var icon = function (k) { return ICONS[k] || ICONS.chip; };
  var isUrl = function (u) { return typeof u === "string" && /^https?:\/\//i.test(u.trim()); };

  /* text bindings */
  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var v = S[el.getAttribute("data-bind")];
    if (v) el.textContent = v;
  });
  $("#year").textContent = new Date().getFullYear();

  /* about */
  var about = $("#about-body");
  if (about && S.about) {
    var interests = ["Technology", "Artificial Intelligence", "Business", "Web Development", "E-commerce", "Digital Marketing", "Content Creation", "Video Editing", "Learning new skills"];
    about.innerHTML = S.about.map(function (p) { return '<p class="reveal">' + esc(p) + "</p>"; }).join("") +
      '<ul class="chips reveal" aria-label="Interests">' + interests.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
  }

  /* education */
  var edu = $("#education-list");
  if (edu && S.education) {
    edu.innerHTML = S.education.map(function (e) {
      return '<li class="edu reveal"><div class="edu__top"><h3>' + esc(e.title) + '</h3><span class="edu__score">' + esc(e.score) + "</span></div>" +
        (e.detail ? "<p>" + esc(e.detail) + "</p>" : "") + "</li>";
    }).join("");
  }

  /* skills */
  var sk = $("#skills-list");
  if (sk && S.skills) {
    sk.innerHTML = S.skills.map(function (g) {
      return '<article class="skill reveal"><div class="skill__icon" aria-hidden="true">' + icon(g.icon) + "</div><h3>" + esc(g.group) + "</h3><ul>" +
        g.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></article>";
    }).join("");
  }

  /* projects */
  var badgeClass = function (s) { s = (s || "").toLowerCase(); return s === "live" ? "badge badge--live" : s === "in progress" ? "badge badge--progress" : "badge"; };
  var pl = $("#projects-list");
  if (pl && S.projects) {
    pl.innerHTML = S.projects.map(function (p, i) {
      var gh = isUrl(p.github) ? '<a class="btn btn--ghost" href="' + esc(p.github) + '" target="_blank" rel="noopener">GitHub ↗</a>' : "";
      return '<article class="project reveal"><div class="project__visual" aria-hidden="true">' + icon(p.visual) + "</div>" +
        '<div class="project__body"><div class="project__meta"><span class="project__cat">' + esc(p.category) + '</span><span class="' + badgeClass(p.status) + '">' + esc(p.status) + "</span></div>" +
        "<h3>" + esc(p.name) + "</h3><p>" + esc(p.description) + "</p>" +
        '<div class="project__actions"><button class="btn btn--line" type="button" data-project="' + i + '">View Project</button>' + gh + "</div></div></article>";
    }).join("");
  }

  /* project modal */
  var modal = $("#project-modal");
  var openProject = function (i) {
    var p = S.projects[i]; if (!p) return;
    $("#modal-cat").textContent = p.category;
    $("#modal-title").textContent = p.name;
    var b = $("#modal-status"); b.textContent = p.status; b.className = badgeClass(p.status);
    $("#modal-desc").textContent = p.details || p.description;
    var actions = "";
    if (isUrl(p.url)) actions += '<a class="btn btn--gold" href="' + esc(p.url) + '" target="_blank" rel="noopener">Open project ↗</a>';
    if (isUrl(p.github)) actions += '<a class="btn btn--ghost" href="' + esc(p.github) + '" target="_blank" rel="noopener">GitHub ↗</a>';
    $("#modal-note").textContent = actions ? "" : "This project is at the " + String(p.status).toLowerCase() + " stage, so there is no public link yet.";
    $("#modal-actions").innerHTML = actions || '<a class="btn btn--ghost" href="#contact" data-close>Ask me about it</a>';
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
  };
  var closeModal = function () { if (modal.open) { if (modal.close) modal.close(); else modal.removeAttribute("open"); } };
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-project]");
    if (t) openProject(+t.getAttribute("data-project"));
    if (e.target.closest(".modal__close") || e.target.closest("[data-close]") || e.target === modal) closeModal();
  });

  /* socials */
  var so = $("#socials-list");
  if (so && S.socials) {
    so.innerHTML = S.socials.map(function (s) {
      var inner = '<span class="social__icon" aria-hidden="true">' + icon(s.icon) + "</span><div><h3>" + esc(s.name) + "</h3><p>" + esc(s.handle) + "</p></div>";
      return isUrl(s.url)
        ? '<a class="social reveal" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + inner + '<span class="social__go">Visit ↗</span></a>'
        : '<div class="social social--soon reveal" aria-label="' + esc(s.name) + ' — link coming soon">' + inner + '<span class="social__go">Link coming soon</span></div>';
    }).join("");
  }

  /* email + resume */
  var emailBtn = $("#email-btn");
  if (S.email && /@/.test(S.email)) {
    emailBtn.href = "mailto:" + S.email;
    emailBtn.textContent = "Email Me";
    emailBtn.title = S.email;
  } else {
    emailBtn.setAttribute("aria-disabled", "true");
  }
  if (S.resume) document.querySelectorAll("[data-resume]").forEach(function (a) { a.setAttribute("href", S.resume); });

  /* contact form → opens the visitor's email app with the message filled in (no paid backend) */
  var form = $("#contact-form"), note = $("#form-note");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;
    ["name", "email", "message"].forEach(function (n) {
      var el = form.elements[n], bad = !el.value.trim() || (n === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
      el.closest(".field").classList.toggle("is-invalid", bad);
      el.setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad) ok = false;
    });
    if (!ok) { note.textContent = "Please fill in your name, a valid email and a message."; note.className = "form__note is-error"; return; }
    if (!S.email) { note.textContent = "Contact email is not set up yet."; note.className = "form__note is-error"; return; }
    var subject = "Portfolio message from " + form.elements.name.value.trim();
    var body = form.elements.message.value.trim() + "\n\n— " + form.elements.name.value.trim() + " (" + form.elements.email.value.trim() + ")";
    window.location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    note.textContent = "Your email app should open now with the message ready — just press Send.";
    note.className = "form__note is-ok";
  });

  /* mobile nav */
  var toggle = $(".nav__toggle"), menu = $("#menu"), nav = $(".nav");
  var setMenu = function (open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open); nav.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* nav background + active section */
  var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 20); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var links = Array.prototype.slice.call(menu.querySelectorAll("a"));
  if ("IntersectionObserver" in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { secObs.observe(s); });

    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); rev.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(function (el, i) { el.style.transitionDelay = Math.min(i % 4, 3) * 70 + "ms"; rev.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* deep links like .../#projects: sections are filled by JS, so scroll again once content exists */
  if (location.hash.length > 1) {
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) requestAnimationFrame(function () { target.scrollIntoView(); });
  }
})();
