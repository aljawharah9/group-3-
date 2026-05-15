/* ===================================================================
   Customer's Way Back — Interactivity (no framework, mock only)
   =================================================================== */
(function () {
  "use strict";
  var D = window.CWB_DATA || {};

  /* ---------- Inline SVG icon set ---------- */
  var ICONS = {
    star:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15 9 22 9.5 17 14.5 18.5 21.5 12 17.8 5.5 21.5 7 14.5 2 9.5 9 9 12 2"/></svg>',
    drop:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7C12 2.7 5.5 10 5.5 15a6.5 6.5 0 0 0 13 0C18.5 10 12 2.7 12 2.7Z"/></svg>',
    match: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="9" r="5.5"/><path d="M14 14l6 6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    gift:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12v9H4v-9"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7S10.5 2.5 7.5 4 12 7 12 7Zm0 0s1.5-4.5 4.5-3-4.5 3-4.5 3Z"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h11v9H2z"/><path d="M13 9h5l3 3v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
    route: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8 16c5-1 8-4 8-8"/></svg>'
  };

  function el(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstChild;
  }

  /* ---------- Render: reasons (section 4) ---------- */
  function renderReasons() {
    var host = document.getElementById("reasonsGrid");
    if (!host || !D.reasons) return;
    var max = Math.max.apply(null, D.reasons.map(function (r) { return r.pct; }));
    D.reasons.forEach(function (r) {
      host.appendChild(el(
        '<article class="reason reveal">' +
          '<div class="reason__pct">' + r.pct + '%</div>' +
          '<div class="reason__name">' + r.name + '</div>' +
          '<div class="reason__track"><div class="reason__fill" data-w="' +
            Math.round((r.pct / max) * 100) + '"></div></div>' +
          '<p class="reason__desc">' + r.desc + '</p>' +
        '</article>'
      ));
    });
  }

  /* ---------- Render: logic engine paths (section 6) ---------- */
  function renderPaths() {
    var host = document.getElementById("pathsGrid");
    if (!host || !D.paths) return;
    D.paths.forEach(function (p) {
      host.appendChild(el(
        '<article class="path reveal">' +
          '<span class="path__tag">' + p.tag + '</span>' +
          '<h3 class="path__title">' + p.title + '</h3>' +
          '<p class="path__rule">' + p.rule + '</p>' +
          '<div class="path__msg"><b>رسالة المثال</b>«' + p.msg + '»</div>' +
        '</article>'
      ));
    });
  }

  /* ---------- Render: recovery table (section 7) ---------- */
  function renderTable() {
    var body = document.querySelector("#planTable tbody");
    if (!body || !D.rows) return;
    D.rows.forEach(function (r) {
      var tr = el(
        '<tr class="reveal">' +
          '<td class="cust">' + r.cust + '</td>' +
          '<td>' + r.issue + '</td>' +
          '<td><span class="diag">' + r.diag + '</span></td>' +
          '<td>' + r.plan + '</td>' +
          '<td><span class="score">' + r.score + '%</span>' +
            '<span class="score-bar"><span data-w="' + r.score + '"></span></span></td>' +
          '<td><button class="btn btn--solid btn--sm" type="button">تشغيل الخطة</button></td>' +
        '</tr>'
      );
      tr.querySelector("button").addEventListener("click", function () {
        showToast("تم تشغيل خطة العودة للعميلة " + r.cust + " — تتبّع النتيجة من اللوحة.");
      });
      body.appendChild(tr);
    });
  }

  /* ---------- Render: action cards (section 8) ---------- */
  function renderActions() {
    var host = document.getElementById("actionsGrid");
    if (!host || !D.actions) return;
    D.actions.forEach(function (a) {
      host.appendChild(el(
        '<article class="action reveal">' +
          '<div class="action__icon">' + (ICONS[a.icon] || ICONS.star) + '</div>' +
          '<h3>' + a.name + '</h3>' +
          '<p>' + a.desc + '</p>' +
        '</article>'
      ));
    });
  }

  /* ---------- Toast ---------- */
  var toastTimer;
  function showToast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 3600);
  }

  /* ---------- Mobile nav ---------- */
  function initNav() {
    var toggle = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");
    if (!toggle || !links) return;
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Active section highlight ---------- */
  function initScrollSpy() {
    var sections = document.querySelectorAll("main section[id]");
    var map = {};
    document.querySelectorAll('.nav__links a[href^="#"]').forEach(function (a) {
      map[a.getAttribute("href").slice(1)] = a;
    });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          Object.values(map).forEach(function (a) { a.classList.remove("active"); });
          if (map[en.target.id]) map[en.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Reveal + animate bars on scroll ---------- */
  function initReveal() {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var node = en.target;
        node.classList.add("in");
        node.querySelectorAll("[data-w]").forEach(function (bar) {
          bar.style.width = bar.getAttribute("data-w") + "%";
        });
        if (node.classList.contains("progress")) {
          var f = node.querySelector(".progress__fill");
          if (f) f.style.width = (node.getAttribute("data-progress") || 50) + "%";
        }
        io.unobserve(node);
      });
    }, { threshold: 0.18 });

    document.querySelectorAll(".reveal, .progress").forEach(function (n) { io.observe(n); });
  }

  /* ---------- Feedback chips ---------- */
  function initFeedback() {
    var chips = document.querySelectorAll(".feedback__options .chip");
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        chips.forEach(function (x) { x.classList.remove("selected"); });
        c.classList.add("selected");
        showToast("تم تسجيل رأي العميل — محرّك القرار يحلّل أفضل مسار استرجاع.");
      });
    });
  }

  /* ---------- Campaign builder ---------- */
  function initBuilder() {
    var form = document.getElementById("builderForm");
    var preview = document.getElementById("msgPreview");
    if (!form || !preview) return;
    var status = document.getElementById("fStatus");
    var incentive = document.getElementById("fIncentive");
    var msgs = D.messages || {};
    var inc = D.incentiveLine || {};

    function update() {
      var base = msgs[status.value] ||
        "شكرًا لطلبك الأول! بناءً على تجربتك، جهّزنا لك خطة عودة مخصّصة.";
      var line = inc[incentive.value] || "";
      preview.textContent = base + (line ? " " + line : "");
    }
    status.addEventListener("change", update);
    incentive.addEventListener("change", update);
    document.getElementById("fTarget").addEventListener("change", update);
    document.getElementById("fIssue").addEventListener("change", update);
    update();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      showToast("تم إرسال حملة الاسترجاع إلى الفئة المستهدفة (محاكاة — بلا خادم).");
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    renderReasons();
    renderPaths();
    renderTable();
    renderActions();
    initNav();
    initScrollSpy();
    initFeedback();
    initBuilder();
    initReveal();
  });
})();
