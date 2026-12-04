/* ============================================================
 * HUAZHAN-EXPO · 站点交互逻辑
 * 渲染 / 双语 / 粒子 / 打字机 / 滚动动画 / 筛选 / 表单
 * ============================================================ */
(function () {
  "use strict";

  var D = window.HUAZHAN_DATA;
  var C = D.COMPANY;
  var lang = "zh";

  /* ---------- 工具 ---------- */
  function $(s, p) { return (p || document).querySelector(s); }
  function $$(s, p) { return Array.prototype.slice.call((p || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function t(k) { return (D.I18N[lang] && D.I18N[lang][k]) || D.I18N.zh[k] || k; }
  function L(row, base) { return lang === "en" ? row[base + "En"] || row[base + "en"] : row[base + "Zh"] || row[base + "zh"]; }

  /* ---------- 图标库 ---------- */
  var ICONS = {
    "globe-cn": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    cube: '<path d="m12 2 9 5v10l-9 5-9-5V7z"/><path d="m12 12 9-5M12 12 3 7m9 5v10"/>',
    megaphone: '<path d="M3 11v2a2 2 0 0 0 2 2h2l1 5h3l-1-5 8 4V6l-8 4H5a2 2 0 0 0-2 2z"/><path d="M18 9a3 3 0 0 1 0 6"/>',
    passport: '<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 17h6"/>',
    heart: '<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5 6 16M12 7.5 18 16M7.5 18h9"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    ext: '<path d="M7 17 17 7M8 7h9v9"/>'
  };
  function svg(path) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + path + "</svg>"; }

  /* ================= 渲染函数 ================= */
  function renderStats() {
    $("#statsGrid").innerHTML = D.STATS.map(function (s) {
      return '<div class="stat-item"><div class="stat-num"><span class="count-up" data-num="' + s.num + '">0</span><span class="suffix">' + s.suffix + '</span></div><div class="stat-label">' + esc(lang === "en" ? s.en : s.zh) + '</div></div>';
    }).join("");
  }

  function renderServices() {
    $("#servicesGrid").innerHTML = D.SERVICES.map(function (s, i) {
      var tags = lang === "en" ? s.tagsEn : s.tagsZh;
      var desc = lang === "en" ? s.descEn : s.descZh;
      return '<article class="service-card reveal" style="--sc:' + s.color + '">' +
        '<div class="card-glow"></div><span class="svc-num">0' + (i + 1) + '</span>' +
        '<div class="svc-icon">' + svg(ICONS[s.icon]) + '</div>' +
        '<h3>' + esc(lang === "en" ? s.en : s.zh) + ' <em>' + esc(lang === "en" ? s.zh : s.en.toUpperCase()) + '</em></h3>' +
        '<p class="svc-desc">' + esc(desc) + '</p>' +
        '<div class="svc-tags">' + tags.map(function (tag) { return '<span class="svc-tag">' + esc(tag) + '</span>'; }).join("") + '</div>' +
        '<a href="#contact" class="svc-more"><span>' + esc(t("svcLearn")) + '</span>' + svg(ICONS.arrow) + '</a>' +
        '</article>';
    }).join("");
  }

  function renderShows(filter) {
    var list = D.EXHIBITIONS.filter(function (e) { return filter === "all" || e.type === filter; });
    var grid = $("#showsGrid");
    grid.innerHTML = list.map(function (s) {
      var title = lang === "en" ? s.en : s.zh;
      var desc = lang === "en" ? s.descEn : s.descZh;
      var loc = lang === "en" ? s.locEn : s.locZh;
      var tag = lang === "en" ? s.tagEn : s.tagZh;
      var date = lang === "en" ? s.dateEn : s.date;
      var card = '<article class="show-card" style="--cc:' + s.color + '">' +
        '<div class="show-cover"><span class="cover-shape"></span><span class="cover-shape s2"></span>' +
        '<span class="show-tag">' + esc(tag) + '</span>' + (s.hot ? '<span class="show-hot">✦ ' + t("showHot") + '</span>' : "") +
        '<span class="show-badge">' + svg(ICONS.pin) + esc(loc) + '</span></div>' +
        '<div class="show-body"><div class="show-date">' + esc(date) + '</div>' +
        '<h3 class="show-title">' + esc(title) + '</h3>' +
        '<p class="show-desc">' + esc(desc) + '</p>' +
        '<div class="show-foot"><span class="show-loc">' + svg(ICONS.pin) + '<span>' + esc(loc) + '</span></span></div></div></article>';
      if (s.url) {
        return '<a class="show-card-link" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" style="--cc:' + s.color + '">' + card + '</a>';
      }
      return card;
    }).join("");
    observeReveals(grid);
  }

  function renderWhy() {
    $("#whyGrid").innerHTML = D.WHY.map(function (w) {
      return '<div class="why-card reveal"><div class="why-icon">' + svg(ICONS[w.icon]) + '</div>' +
        '<h3>' + esc(lang === "en" ? w.en : w.zh) + '</h3>' +
        '<p>' + esc(lang === "en" ? w.descEn : w.descZh) + '</p></div>';
    }).join("");
  }

  function renderSteps() {
    $("#processTrack").innerHTML = D.STEPS.map(function (s) {
      return '<div class="step reveal"><div class="step-circle">' + s.n + '</div>' +
        '<h3>' + esc(lang === "en" ? s.en : s.zh) + '</h3>' +
        '<p>' + esc(lang === "en" ? s.descEn : s.descZh) + '</p></div>';
    }).join("");
  }

  function renderLinks() {
    var grads = ["linear-gradient(135deg,#22d3ee,#5b8cff)", "linear-gradient(135deg,#f472b6,#a78bfa)", "linear-gradient(135deg,#e8c65a,#f0a630)", "linear-gradient(135deg,#34d399,#22d3ee)", "linear-gradient(135deg,#818cf8,#38bdf8)", "linear-gradient(135deg,#f0a630,#f472b6)"];
    $("#linksGrid").innerHTML = D.FRIENDLINKS.filter(function (f) { return !f.static; }).map(function (f, i) {
      var grad = grads[i % grads.length];
      return '<a class="link-card reveal" href="' + esc(f.url) + '" target="_blank" rel="noopener noreferrer" style="--lgrad:' + grad + '">' +
        '<span class="link-logo">' + esc(f.tag) + '</span>' +
        '<span><h4>' + esc(lang === "en" ? f.en : f.zh) + '</h4><small>' + esc(lang === "en" ? f.descEn : f.descZh) + '</small></span>' +
        '<span class="link-arrow">' + svg(ICONS.ext) + '</span></a>';
    }).join("");
  }

  function renderFooter() {
    var navs = [["home", "navHome"], ["services", "navService"], ["exhibitions", "navShows"], ["about", "navWhy"], ["process", "navProcess"], ["contact", "navContact"]];
    $("#footNav").innerHTML = navs.map(function (n) { return '<a href="#' + n[0] + '">' + esc(t(n[1])) + "</a>"; }).join("");
    $("#footServices").innerHTML = D.SERVICES.slice(0, 5).map(function (s) { return '<a href="#contact">' + esc(lang === "en" ? s.en : s.zh) + "</a>"; }).join("") +
      '<a href="#contact">' + (lang === "en" ? "Investment Promotion" : "招商引资") + "</a>";
    $("#footPartners").innerHTML = D.FRIENDLINKS.map(function (f) {
      var label = esc(lang === "en" ? f.en : f.zh);
      return f.static ? '<span class="foot-static">' + label + "</span>" : '<a href="' + esc(f.url) + '" target="_blank" rel="noopener noreferrer">' + label + "</a>";
    }).join("");
    $("#year").textContent = new Date().getFullYear();
  }

  function renderServiceOptions() {
    var sel = $("#fService");
    var opts = t("formServiceOptions");
    var ph = sel.querySelector("option");
    ph.textContent = t("formServicePh");
    sel.innerHTML = "";
    sel.appendChild(ph);
    opts.forEach(function (o) { var op = document.createElement("option"); op.value = o; op.textContent = o; sel.appendChild(op); });
  }

  function applyI18n() {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    renderStats(); renderServices(); renderShows(currentFilter); renderWhy(); renderSteps(); renderLinks(); renderFooter(); renderServiceOptions();
    observeReveals(document);
    // 切换语言后重新触发数字滚动
    counted = false;
    var band = $(".stats-band");
    if (countObserver && band) { countObserver.disconnect(); countObserver.observe(band); }
    if (!typeTimer) startTypewriter();
  }

  /* ================= 语言切换 ================= */
  function setLang(next, persist) {
    lang = next;
    if (persist) {
      try { localStorage.setItem("huazhan-lang", next); } catch (e) {}
      var url = new URL(location.href);
      if (next === "en") url.searchParams.set("lang", "en"); else url.searchParams.delete("lang");
      try { history.replaceState(null, "", url); } catch (e) {}
    }
    applyI18n();
  }
  function initLang() {
    var q = new URLSearchParams(location.search).get("lang");
    var saved = null;
    try { saved = localStorage.getItem("huazhan-lang"); } catch (e) {}
    lang = q === "en" || saved === "en" ? "en" : "zh";
  }

  /* ================= 滚动渐入 ================= */
  var revealObserver = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visible"); revealObserver.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  function observeReveals(scope) {
    $$(".reveal:not(.visible)", scope).forEach(function (el, i) {
      if (!revealObserver) { el.classList.add("visible"); return; }
      el.style.transitionDelay = (Math.min(i, 5) * 60) + "ms";
      revealObserver.observe(el);
    });
  }

  /* ================= 数字滚动 ================= */
  var counted = false;
  var countObserver = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && !counted) {
        counted = true;
        $$(".count-up").forEach(animateCount);
        countObserver.disconnect();
      }
    });
  }, { threshold: 0.4 }) : null;
  function animateCount(el) {
    var raw = el.getAttribute("data-num"), target = parseFloat(raw, 10), cur = 0;
    var decimals = (raw.split(".")[1] || "").length;
    var step = Math.max(decimals ? 0.1 : 1, target / 45);
    function tick() {
      cur += step;
      if (cur >= target) { el.textContent = target.toFixed(decimals); return; }
      el.textContent = cur.toFixed(decimals);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  function watchCount() {
    var band = $(".stats-band");
    if (countObserver && band) countObserver.observe(band);
    else $$(".count-up").forEach(animateCount);
  }

  /* ================= 打字机 ================= */
  var typeTimer = null;
  function startTypewriter() {
    var el = $("#typeWriter");
    var words = t("heroTypeWords");
    var wi = 0, ci = 0, deleting = false;
    function step() {
      if (!el) return;
      var word = words[wi] || "";
      if (!deleting) {
        ci++; el.textContent = word.slice(0, ci);
        if (ci === word.length) { deleting = true; typeTimer = setTimeout(step, 1600); return; }
      } else {
        ci--; el.textContent = word.slice(0, ci);
        if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
      }
      typeTimer = setTimeout(step, deleting ? 45 : 110);
    }
    step();
  }
  function resetTypewriter() { if (typeTimer) clearTimeout(typeTimer); typeTimer = null; var el = $("#typeWriter"); if (el) el.textContent = ""; }

  /* ================= 粒子背景（六色彩色网络 · 性能受控） ================= */
  function initParticles() {
    var canvas = $("#particleCanvas"), ctx = canvas.getContext("2d");
    // 性能优化：DPR 封顶 1.25、FPS 30（高 DPI 画布像素量减半）
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    var pts = [], motes = [], raf = null, last = 0, FPS = 30, interval = 1000 / FPS;
    var mouse = { x: -9999, y: -9999 };
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // 六色粒子调色板（与 weieexpo 同款：青/蓝/紫/粉/金/绿）
    var palette = ["51,225,255", "90,150,255", "154,107,255", "255,110,190", "255,196,96", "140,240,190"];
    // 性能优化：预渲染发光精灵替代 shadowBlur（高斯模糊是卡顿主因）
    var sprites = palette.map(function (str) {
      var s = document.createElement("canvas");
      var R = 32; s.width = s.height = R * 2;
      var g = s.getContext("2d");
      var grd = g.createRadialGradient(R, R, 0, R, R, R);
      grd.addColorStop(0, "rgba(" + str + ",1)");
      grd.addColorStop(.18, "rgba(" + str + ",.9)");
      grd.addColorStop(.45, "rgba(" + str + ",.32)");
      grd.addColorStop(1, "rgba(" + str + ",0)");
      g.fillStyle = grd; g.fillRect(0, 0, R * 2, R * 2);
      return s;
    });

    function resize() {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // 粒子数减半：连线 O(n²)，70 个的计算量约为 150 个的 22%
      var count = Math.max(40, Math.min(70, Math.floor((w * h) / 20000)));
      pts = [];
      for (var i = 0; i < count; i++) pts.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .85 + (Math.random() > .5 ? .18 : -.18),
        vy: (Math.random() - .5) * .85 + (Math.random() > .5 ? .14 : -.14),
        r: Math.random() * 2.4 + 1.2,
        ci: i % palette.length,
        pulse: Math.random() * Math.PI * 2
      });
      // 光尘：柔光漂移点，营造可见动感
      motes = [];
      var mn = Math.min(Math.floor((w * h) / 80000), 16);
      for (var m = 0; m < mn; m++) motes.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .34, vy: -(Math.random() * .34 + .1),
        r: Math.random() * 4 + 3,
        ci: (Math.random() * palette.length) | 0,
        a: Math.random() * .4 + .2
      });
    }
    var LINK = 175, LINK2 = LINK * LINK;
    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      var i, j, p, dx, dy, d2;
      // 位移 + 鼠标斥力（一次循环，距离平方过滤）
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        dx = p.x - mouse.x; dy = p.y - mouse.y; d2 = dx * dx + dy * dy;
        if (d2 > 0 && d2 < 22500) { var md = Math.sqrt(d2); p.x += dx / md * 1.05; p.y += dy / md * 1.05; }
      }
      // 彩色连线：按颜色批量描边，距离平方过滤避免海量 sqrt
      var c;
      for (c = 0; c < palette.length; c++) {
        ctx.beginPath(); var any = false;
        for (i = 0; i < pts.length; i++) {
          p = pts[i]; if (p.ci !== c) continue;
          for (j = i + 1; j < pts.length; j++) {
            var q = pts[j];
            dx = p.x - q.x; dy = p.y - q.y; d2 = dx * dx + dy * dy;
            if (d2 < LINK2) { ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); any = true; }
          }
        }
        if (any) {
          ctx.strokeStyle = "rgba(" + palette[c] + ",.19)"; ctx.lineWidth = .9; ctx.stroke();
        }
      }
      // 鼠标能量线（单条批量路径）
      if (mouse.x > -1000) {
        var M2 = 175 * 175;
        ctx.beginPath(); var mAny = false;
        for (i = 0; i < pts.length; i++) {
          p = pts[i];
          dx = p.x - mouse.x; dy = p.y - mouse.y; d2 = dx * dx + dy * dy;
          if (d2 < M2) { ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); mAny = true; }
        }
        if (mAny) { ctx.strokeStyle = "rgba(120,220,255,.24)"; ctx.lineWidth = 1; ctx.stroke(); }
      }
      // 光尘：精灵贴图取代 shadowBlur
      for (i = 0; i < motes.length; i++) {
        var mo = motes[i];
        mo.x += mo.vx; mo.y += mo.vy;
        if (mo.y < -30) { mo.y = h + 30; mo.x = Math.random() * w; }
        if (mo.x < -30) mo.x = w + 30; else if (mo.x > w + 30) mo.x = -30;
        var ms = mo.r * 4;
        ctx.globalAlpha = mo.a * 1.5;
        ctx.drawImage(sprites[mo.ci], mo.x - ms / 2, mo.y - ms / 2, ms, ms);
      }
      ctx.globalAlpha = 1;
      // 发光呼吸粒子：drawImage 贴图，零模糊
      for (var k = 0; k < pts.length; k++) {
        var q2 = pts[k];
        q2.pulse += .045;
        var breathe = 0.8 + Math.sin(q2.pulse) * .2;
        var sz = q2.r * 7 * breathe;
        ctx.drawImage(sprites[q2.ci], q2.x - sz / 2, q2.y - sz / 2, sz, sz);
      }
      ctx.globalCompositeOperation = "source-over";
    }
    function loop(ts) {
      raf = requestAnimationFrame(loop);
      if (ts - last < interval) return;
      last = ts; draw();
    }
    function start() { if (!raf && !document.hidden) raf = requestAnimationFrame(loop); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    document.addEventListener("mouseleave", function () { mouse.x = -9999; mouse.y = -9999; });
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
    resize();
    if (!reduce) start(); else draw();
  }

  /* ================= 导航 / 滚动 ================= */
  function initNav() {
    var header = $("#header"), hamburger = $("#hamburger"), menu = $("#mobileMenu");
    function onScroll() {
      header.classList.toggle("scrolled", window.scrollY > 20);
      var max = document.documentElement.scrollHeight - window.innerHeight;
      $("#scrollProgress").style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
      var pos = window.scrollY + 140, activeId = "home";
      ["home", "services", "exhibitions", "about", "process", "contact"].forEach(function (id) {
        var el = document.getElementById(id); if (el && el.offsetTop <= pos) activeId = id;
      });
      $$("#mainNav a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + activeId); });
    }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

    hamburger.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      hamburger.classList.toggle("open", open);
      hamburger.setAttribute("aria-expanded", open);
    });
    $$("#mobileMenu a").forEach(function (a) { a.addEventListener("click", function () { menu.classList.remove("open"); hamburger.classList.remove("open"); }); });
    $("#langToggle").addEventListener("click", function () { setLang(lang === "zh" ? "en" : "zh", true); resetTypewriter(); startTypewriter(); });

    // 光标光晕
    var glow = $("#cursorGlow");
    if (window.matchMedia("(hover:hover)").matches) {
      var gx = 0, gy = 0, tx = 0, ty = 0;
      window.addEventListener("mousemove", function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
      (function follow() { gx += (tx - gx) * .12; gy += (ty - gy) * .12; glow.style.transform = "translate(" + (gx - 260) + "px," + (gy - 260) + "px)"; requestAnimationFrame(follow); })();
    }
  }

  /* ================= 展会筛选 ================= */
  var currentFilter = "all";
  function initFilter() {
    $("#filterBar").addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn"); if (!btn) return;
      currentFilter = btn.getAttribute("data-filter");
      $$(".filter-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
      renderShows(currentFilter);
    });
  }

  /* ================= 表单 ================= */
  function initForm() {
    var form = $("#quoteForm"), btn = $("#submitBtn"), toast = $("#toast");
    function showToast(ok, title, msg) {
      $("#toastIcon").textContent = ok ? "✓" : "!";
      toast.classList.toggle("error", !ok);
      $("#toastTitle").textContent = title; $("#toastMsg").textContent = msg;
      toast.classList.add("show");
      clearTimeout(showToast._t); showToast._t = setTimeout(function () { toast.classList.remove("show"); }, 6000);
    }
    $("#toastClose").addEventListener("click", function () { toast.classList.remove("show"); });
    var loadTime = Date.now();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#fName"), phone = $("#fPhone"), agree = $("#fAgree");
      [name, phone, agree].forEach(function (el) { el.classList.remove("error"); });
      var bad = false;
      if (!name.value.trim()) { name.classList.add("error"); bad = true; }
      if (!phone.value.trim()) { phone.classList.add("error"); bad = true; }
      if (!agree.checked) { agree.classList.add("error"); bad = true; }
      if (bad) return;
      // 蜜罐 + 填表计时（反垃圾）
      if ($("#fWebsite").value.trim()) return;
      if (Date.now() - loadTime < 1500) return;

      var payload = {
        name: name.value.trim(), company: $("#fCompany").value.trim(),
        phone: phone.value.trim(), email: $("#fEmail").value.trim(),
        service: $("#fService").value, message: $("#fMessage").value.trim(),
        website: $("#fWebsite").value, lang: lang, elapsed: Date.now() - loadTime,
        _t: loadTime
      };
      btn.classList.add("loading"); btn.disabled = true;
      btn.querySelector("span").textContent = t("formSubmitting");

      // 静态站点：未配置后端时直接展示联系人电话，避免用户误以为已提交
      showToast(true, t("formSuccessTitle"), t("formSuccess"));
      form.reset(); renderServiceOptions();
      btn.classList.remove("loading"); btn.disabled = false;
      btn.querySelector("span").textContent = t("formSubmit");
    });
  }

  /* ================= 启动 ================= */
  function init() {
    initLang();
    applyI18n();
    initNav();
    initFilter();
    initForm();
    initParticles();
    startTypewriter();
    watchCount();
    // 兜底：若滚动观察器因环境限制未触发，1.5 秒后强制显示所有内容
    setTimeout(function () { $$(".reveal").forEach(function (el) { el.classList.add("visible"); }); }, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
