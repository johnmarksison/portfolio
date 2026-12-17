(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var manualPlay = reduceMotion || saveData;
  var cfg = window.VIDEO_CONFIG || { mode: "mp4", base: "videos" };

  /* ---------------- Toast ---------------- */
  var toastT;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  /* ---------------- Nav ---------------- */
  var nav = $(".nav");
  var onScroll = function () { nav.classList.toggle("nav--scrolled", window.scrollY > 12); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var toggle = $(".nav__toggle"), mobile = $(".nav__mobile");
  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open)); mobile.hidden = open; nav.classList.toggle("nav--open", !open);
  });
  $$(".nav__mobile a").forEach(function (a) { a.addEventListener("click", function () { toggle.click(); }); });
  if ("IntersectionObserver" in window) {
    var links = $$(".nav__links a");
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["work", "process", "difference", "tools", "faq", "contact"].forEach(function (id) { var s = document.getElementById(id); if (s) secObs.observe(s); });
  }
  $("#yr").textContent = new Date().getFullYear();

  /* ---------------- Work: render styles ---------------- */
  var cats = window.CATEGORIES || [];
  var chips = $("#chips"), styles = $("#styles");
  var allChip = el("button", "chip is-on", "All styles"); allChip.dataset.key = "all"; allChip.setAttribute("role", "tab"); chips.appendChild(allChip);
  cats.forEach(function (c, ci) {
    var ch = el("button", "chip", esc(c.name)); ch.dataset.key = c.key; ch.setAttribute("role", "tab"); chips.appendChild(ch);

    var sec = el("div", "style"); sec.id = "style-" + c.key; sec.dataset.key = c.key;
    var total = c.videos.length;
    sec.innerHTML =
      '<div class="wrap style__head reveal">' +
        '<div><p class="style__num">' + pad(ci + 1) + ' · ' + esc(c.name) + ' <span>' + total + ' videos</span></p>' +
        '<h3 class="style__title">' + esc(c.head) + ' <em>' + esc(c.accent) + '</em></h3>' +
        '<p class="style__desc">' + esc(c.desc) + '</p></div>' +
        '<div class="slider__nav"><span class="slider__count"><b>01</b> / ' + pad(total) + '</span>' +
        '<button class="arrow" data-dir="-1" aria-label="Previous ' + esc(c.name) + ' video">←</button>' +
        '<button class="arrow" data-dir="1" aria-label="Next ' + esc(c.name) + ' video">→</button></div>' +
      '</div>';
    var track = el("ul", "track"); track.setAttribute("aria-label", c.name + " videos");
    c.videos.forEach(function (v, vi) {
      var li = el("li", "vcard");
      li.style.setProperty("--ar", v.w + " / " + v.h);
      li.style.setProperty("--arn", (v.w / v.h).toFixed(4));
      li.innerHTML =
        '<div class="vframe">' +
          '<img class="vposter" src="assets/posters/' + v.id + '.webp" alt="" loading="' + (ci === 0 && vi < 4 ? "eager" : "lazy") + '" decoding="async" draggable="false">' +
          '<video muted playsinline loop preload="none" disablepictureinpicture disableremoteplayback ' +
            'controlslist="nodownload noplaybackrate noremoteplayback nofullscreen" poster="assets/posters/' + v.id + '.webp" ' +
            'aria-label="' + esc(c.name + " " + (vi + 1) + ": " + v.tags) + '" data-id="' + v.id + '"></video>' +
          '<button class="vshield" aria-label="Watch ' + esc(c.name + " " + (vi + 1)) + ' with sound"><span class="vhint">▶ Watch with sound</span></button>' +
          (manualPlay ? '<button class="vplay" aria-label="Play video">▶</button>' : "") +
        '</div>' +
        '<p class="vtags">' + esc(v.tags) + '</p>';
      track.appendChild(li);
    });
    var trackWrap = el("div", "track-wrap reveal"); trackWrap.appendChild(track);
    var prog = el("div", "wrap"); prog.innerHTML = '<div class="progress"><span></span></div>';
    sec.appendChild(trackWrap); sec.appendChild(prog);
    styles.appendChild(sec);
    setupSlider(sec, track, total);
  });

  chips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    $$(".chip", chips).forEach(function (x) { x.classList.toggle("is-on", x === b); });
    var key = b.dataset.key;
    $$(".style", styles).forEach(function (s) { s.hidden = key !== "all" && s.dataset.key !== key; });
    var target = key === "all" ? $("#work") : document.getElementById("style-" + key);
    if (key !== "all") target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    setTimeout(refreshPlayback, 400);
  });

  /* ---------------- Slider with drag + momentum ---------------- */
  function setupSlider(sec, track, total) {
    var count = $(".slider__count b", sec), bar = $(".progress span", sec);
    var cards = $$(".vcard", track);
    function nearestIndex() {
      var left = track.scrollLeft, best = 0, bd = Infinity;
      cards.forEach(function (c, i) { var d = Math.abs(c.offsetLeft - track.offsetLeft - left - parseFloat(getComputedStyle(track).paddingLeft)); if (d < bd) { bd = d; best = i; } });
      return best;
    }
    function update() {
      var max = track.scrollWidth - track.clientWidth;
      var p = max > 0 ? track.scrollLeft / max : 1;
      bar.style.width = Math.max(100 / total, p * 100) + "%";
      var idx = max > 0 && track.scrollLeft >= max - 4 ? total - 1 : nearestIndex();
      count.textContent = pad(idx + 1);
      $$(".arrow", sec)[0].disabled = track.scrollLeft <= 2;
      $$(".arrow", sec)[1].disabled = track.scrollLeft >= max - 2;
    }
    var raf;
    track.addEventListener("scroll", function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener("resize", update);
    setTimeout(update, 50);

    function goTo(i) {
      i = Math.max(0, Math.min(total - 1, i));
      var pl = parseFloat(getComputedStyle(track).paddingLeft);
      track.scrollTo({ left: cards[i].offsetLeft - track.offsetLeft - pl, behavior: reduceMotion ? "auto" : "smooth" });
    }
    $$(".arrow", sec).forEach(function (b) {
      b.addEventListener("click", function () { goTo(nearestIndex() + Number(b.dataset.dir)); });
    });
    track.tabIndex = 0;
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(nearestIndex() + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(nearestIndex() - 1); }
    });

    // Mouse / pen drag (touch uses native scrolling)
    var down = false, moved = false, startX = 0, startLeft = 0, lastX = 0, lastT = 0, vel = 0, mom;
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch" || e.button !== 0) return;
      down = true; moved = false; startX = lastX = e.clientX; startLeft = track.scrollLeft; lastT = performance.now(); vel = 0;
      cancelAnimationFrame(mom);
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) { moved = true; track.classList.add("is-dragging"); }
      if (!moved) return;
      track.scrollLeft = startLeft - dx;
      var now = performance.now(), dt = now - lastT;
      if (dt > 0) { vel = 0.8 * ((lastX - e.clientX) / dt) + 0.2 * vel; }
      lastX = e.clientX; lastT = now;
    });
    window.addEventListener("pointerup", function () {
      if (!down) return; down = false;
      if (!moved) return;
      var v = vel * 16;
      if (reduceMotion || Math.abs(v) < 1) { settle(); return; }
      (function step() {
        track.scrollLeft += v; v *= 0.94;
        if (Math.abs(v) > 0.5) mom = requestAnimationFrame(step); else settle();
      })();
    });
    function settle() { track.classList.remove("is-dragging"); goTo(nearestIndex()); }
    track.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    track.addEventListener("dragstart", function (e) { e.preventDefault(); });
  }

  /* ---------------- Video playback ---------------- */
  var videos = $$("video[data-id]");
  var loaded = []; // LRU of loaded videos
  var MAX_LOADED = 14;
  var hlsLoading = null;

  var srcOverride = {};
  (window.CATEGORIES || []).forEach(function (c) { c.videos.forEach(function (v) { if (v.src) srcOverride[v.id] = v.src; }); });
  function srcFor(id) { if (srcOverride[id]) return srcOverride[id]; return cfg.mode === "hls" ? cfg.base + "/" + id + "/index.m3u8" : cfg.base + "/" + id + ".mp4"; }
  function loadHlsLib() {
    if (window.Hls) return Promise.resolve(window.Hls);
    if (!hlsLoading) hlsLoading = new Promise(function (res, rej) {
      var s = document.createElement("script"); s.src = "assets/js/hls.light.min.js";
      s.onload = function () { res(window.Hls); }; s.onerror = rej; document.head.appendChild(s);
    });
    return hlsLoading;
  }
  function attach(v) {
    if (!cfg.base) return Promise.reject(new Error("no video base"));
    if (v._loaded) { touch(v); return Promise.resolve(); }
    v._loaded = true; touch(v);
    var url = srcFor(v.dataset.id);
    v.preload = "auto";
    var nativeHls = !!v.canPlayType("application/vnd.apple.mpegurl") && !window.MediaSource;
    if (cfg.mode === "hls" && !nativeHls) {
      return loadHlsLib().then(function (Hls) {
        if (!Hls || !Hls.isSupported()) { v.src = url; return; }
        if (!v._loaded) return;
        var h = new Hls({ capLevelToPlayerSize: false, maxBufferLength: 12, startLevel: -1, abrEwmaDefaultEstimate: 5000000 });
        h.loadSource(url); h.attachMedia(v); v._hls = h;
      });
    }
    v.src = url;
    return Promise.resolve();
  }
  function detach(v) {
    v.pause(); v._loaded = false;
    if (v._hls) { v._hls.destroy(); v._hls = null; }
    v.removeAttribute("src"); v.load();
    v.closest(".vframe").classList.remove("is-playing");
  }
  function touch(v) {
    var i = loaded.indexOf(v); if (i > -1) loaded.splice(i, 1); loaded.push(v);
    while (loaded.length > MAX_LOADED) {
      var old = loaded.find(function (x) { return !x._visible; });
      if (!old) break;
      loaded.splice(loaded.indexOf(old), 1); detach(old);
    }
  }
  function play(v) {
    if (document.hidden || document.documentElement.classList.contains("lb-open")) return;
    attach(v).then(function () {
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }, function () {});
  }
  videos.forEach(function (v) {
    v.muted = true; v.defaultMuted = true;
    v.addEventListener("playing", function () { v.closest(".vframe").classList.add("is-playing"); });
    v.addEventListener("pause", function () { v.closest(".vframe").classList.remove("is-playing"); });
  });
  // Block context menu / long-press save on video frames
  $$(".vframe").forEach(function (f) { f.addEventListener("contextmenu", function (e) { e.preventDefault(); }); });

  function preloadNeighbours(v) {
    var li = v.closest(".vcard"), n = li.nextElementSibling, k = 0;
    while (n && k < 2) { var nv = $("video", n); if (nv && !nv._loaded && loaded.length < MAX_LOADED) { attach(nv).catch(function () {}); } n = n.nextElementSibling; k++; }
  }

  if (manualPlay) {
    $$(".vplay").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = $("video", b.parentNode);
        if (v.paused) { play(v); b.classList.add("hide"); } else { v.pause(); b.classList.remove("hide"); }
      });
    });
  }

  if ("IntersectionObserver" in window) {
    var thresholds = []; for (var t = 0; t <= 20; t++) thresholds.push(t / 20);
    var vis = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        v._visible = e.intersectionRatio > 0;
        if (e.intersectionRatio >= 0.6) {
          if (!manualPlay) { play(v); preloadNeighbours(v); }
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { threshold: thresholds });
    var near = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting && !manualPlay) { attach(e.target).catch(function () {}); near.unobserve(e.target); } });
    }, { rootMargin: "300px 0px" });
    videos.forEach(function (v) { vis.observe(v); });
    // only first card of each row is preloaded on approach
    $$(".track").forEach(function (tr) { var v = $("video", tr); if (v) near.observe(v); });
  }
  function refreshPlayback() {
    if (document.documentElement.classList.contains("lb-open")) return;
    videos.forEach(function (v) {
      var r = v.getBoundingClientRect(), tr = v.closest(".track").getBoundingClientRect();
      var w = Math.max(0, Math.min(r.right, tr.right, innerWidth) - Math.max(r.left, tr.left, 0));
      var h = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
      var ratio = (w * h) / (r.width * r.height || 1);
      if (ratio >= 0.6 && !manualPlay) play(v); else if (!v.paused) v.pause();
    });
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) videos.forEach(function (v) { if (!v.paused) v.pause(); });
    else refreshPlayback();
  });

  /* ---------------- Lightbox player (click to watch with sound) ---------------- */
  var lb = $("#lb"), lv = $("#lbVideo"), lbHls = null, lbList = [], lbIdx = 0, lastFocus = null;
  var fmt = function (t) { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + pad(t % 60); };
  function lbLoad(i, startAt) {
    lbIdx = (i + lbList.length) % lbList.length;
    var card = lbList[lbIdx], src = $("video", card), id = src.dataset.id;
    var cat = cats.filter(function (c) { return c.videos.some(function (v) { return v.id === id; }); })[0];
    var meta = cat.videos.filter(function (v) { return v.id === id; })[0];
    $("#lbFrame").style.setProperty("--ar", meta.w + " / " + meta.h);
    $("#lbFrame").style.setProperty("--arn", (meta.w / meta.h).toFixed(4));
    $("#lbMeta").textContent = cat.name + " · " + pad(lbIdx + 1) + " / " + pad(lbList.length) + "   " + meta.tags;
    lv.poster = "assets/posters/" + id + ".webp";
    lb.classList.add("is-loading");
    if (lbHls) { lbHls.destroy(); lbHls = null; }
    var url = srcFor(id);
    var go = function () {
      if (startAt) { var seekOnce = function () { try { lv.currentTime = startAt; } catch (e) {} lv.removeEventListener("loadedmetadata", seekOnce); }; lv.addEventListener("loadedmetadata", seekOnce); }
      var p = lv.play(); if (p && p.catch) p.catch(function () { lb.classList.add("is-paused"); });
    };
    var nativeHls = !!lv.canPlayType("application/vnd.apple.mpegurl") && !window.MediaSource;
    if (cfg.mode === "hls" && !nativeHls) {
      loadHlsLib().then(function (Hls) {
        if (Hls && Hls.isSupported()) {
          lbHls = new Hls({ startLevel: -1, abrEwmaDefaultEstimate: 6000000, maxBufferLength: 30 });
          lbHls.loadSource(url); lbHls.attachMedia(lv);
        } else lv.src = url;
        go();
      });
    } else { lv.src = url; go(); }
  }
  function lbOpen(card) {
    var track = card.closest(".track");
    lbList = $$(".vcard", track);
    var src = $("video", card);
    var t = src && !src.paused ? src.currentTime : 0;
    videos.forEach(function (v) { if (!v.paused) v.pause(); });
    lastFocus = document.activeElement;
    lb.hidden = false; document.documentElement.classList.add("lb-open");
    requestAnimationFrame(function () { lb.classList.add("is-open"); });
    lv.muted = false; lv.volume = 1; syncMute();
    lbLoad(lbList.indexOf(card), t);
    $(".lb__close", lb).focus();
  }
  function lbClose() {
    lb.classList.remove("is-open");
    lv.pause();
    setTimeout(function () {
      lb.hidden = true; document.documentElement.classList.remove("lb-open");
      if (lbHls) { lbHls.destroy(); lbHls = null; }
      lv.removeAttribute("src"); lv.load();
      refreshPlayback();
    }, 300);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$("#styles .vshield").forEach(function (b) {
    b.addEventListener("click", function (e) { e.preventDefault(); lbOpen(b.closest(".vcard")); });
  });
  $$("[data-close]", lb).forEach(function (b) { b.addEventListener("click", lbClose); });
  $$("[data-step]", lb).forEach(function (b) { b.addEventListener("click", function () { lbLoad(lbIdx + Number(b.dataset.step), 0); }); });
  lb.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  function togglePlay() { if (lv.paused) { var p = lv.play(); if (p && p.catch) p.catch(function () {}); } else lv.pause(); }
  $("#lbPlay").addEventListener("click", togglePlay);
  $("#lbBig").addEventListener("click", togglePlay);
  lv.addEventListener("click", togglePlay);
  function syncMute() { $("#lbMute").textContent = lv.muted ? "🔇" : "🔊"; $("#lbMute").setAttribute("aria-label", lv.muted ? "Unmute" : "Mute"); }
  $("#lbMute").addEventListener("click", function () { lv.muted = !lv.muted; syncMute(); });
  lv.addEventListener("play", function () { lb.classList.remove("is-paused"); $("#lbPlay").textContent = "❚❚"; $("#lbPlay").setAttribute("aria-label", "Pause"); });
  lv.addEventListener("pause", function () { lb.classList.add("is-paused"); $("#lbPlay").textContent = "▶"; $("#lbPlay").setAttribute("aria-label", "Play"); });
  lv.addEventListener("playing", function () { lb.classList.remove("is-loading"); });
  lv.addEventListener("waiting", function () { lb.classList.add("is-loading"); });
  lv.addEventListener("canplay", function () { lb.classList.remove("is-loading"); });
  lv.addEventListener("ended", function () { lv.currentTime = 0; lv.play(); });
  lv.addEventListener("loadedmetadata", function () { $("#lbDur").textContent = fmt(lv.duration); });
  var seek = $("#lbSeek"), prog = $("#lbProg"), knob = $("#lbKnob"), buf = $("#lbBuf"), seeking = false;
  function paint(p) { prog.style.width = p * 100 + "%"; knob.style.left = p * 100 + "%"; seek.setAttribute("aria-valuenow", Math.round(p * 100)); }
  lv.addEventListener("timeupdate", function () {
    if (seeking || !lv.duration) return;
    paint(lv.currentTime / lv.duration); $("#lbCur").textContent = fmt(lv.currentTime);
    if (lv.buffered.length) buf.style.width = (lv.buffered.end(lv.buffered.length - 1) / lv.duration) * 100 + "%";
  });
  function seekTo(clientX) {
    var r = seek.getBoundingClientRect(), p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    paint(p); if (lv.duration) { lv.currentTime = p * lv.duration; $("#lbCur").textContent = fmt(lv.currentTime); }
  }
  seek.addEventListener("pointerdown", function (e) { seeking = true; seek.setPointerCapture(e.pointerId); seekTo(e.clientX); });
  seek.addEventListener("pointermove", function (e) { if (seeking) seekTo(e.clientX); });
  seek.addEventListener("pointerup", function () { seeking = false; });
  seek.addEventListener("pointercancel", function () { seeking = false; });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    else if (e.key === " " || e.key === "k") { e.preventDefault(); togglePlay(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); lv.currentTime = Math.min(lv.duration || 0, lv.currentTime + 5); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); lv.currentTime = Math.max(0, lv.currentTime - 5); }
    else if (e.key === "m") { lv.muted = !lv.muted; syncMute(); }
  });

  /* ---------------- Process stages ---------------- */
  var stages = window.STAGES || [], list = $("#stageList"), panel = $("#stagePanel"), cur = 0;
  stages.forEach(function (s, i) {
    var li = el("li"); var b = el("button", "stage-btn", '<span class="stage-btn__n">' + pad(i + 1) + '</span><span><b>' + esc(s.name) + '</b><small>' + esc(s.tag) + '</small></span>');
    b.addEventListener("click", function () { showStage(i); }); li.appendChild(b); list.appendChild(li);
  });
  function showStage(i) {
    cur = i; var s = stages[i];
    $$(".stage-btn", list).forEach(function (b, k) { b.classList.toggle("is-on", k === i); b.setAttribute("aria-current", k === i ? "step" : "false"); });
    panel.innerHTML =
      '<div class="stage__top"><span class="mono">Stage ' + pad(i + 1) + ' of ' + pad(stages.length) + '</span><span class="tag">' + esc(s.tag) + '</span></div>' +
      '<h3 class="stage__title">' + esc(s.name) + '</h3><p class="stage__what">' + esc(s.what) + '</p>' +
      '<div class="stage__box"><p class="mono">What happens</p><ul>' + s.steps.map(function (x) { return "<li>→ " + esc(x) + "</li>"; }).join("") + '<li class="ok">✓ Checked before the next stage</li></ul></div>' +
      '<p class="mono">You get</p><span class="chip chip--static">' + esc(s.get) + '</span>' +
      '<div class="stage__nav"><button class="btn btn--ghost btn--sm" ' + (i === 0 ? "disabled" : "") + ' data-go="-1">← Previous</button>' +
      '<button class="btn btn--ghost btn--sm" ' + (i === stages.length - 1 ? "disabled" : "") + ' data-go="1">Next stage →</button></div>';
    $$("[data-go]", panel).forEach(function (b) { b.addEventListener("click", function () { showStage(cur + Number(b.dataset.go)); }); });
  }
  if (stages.length) showStage(0);

  /* ---------------- Comparison ---------------- */
  var C = window.COMPARE, mode = "ai", metric = 0, tabs = $("#cmpTabs"), body = $("#cmpBody");
  if (C) {
    C.metrics.forEach(function (m, i) {
      var b = el("button", "metric", '<small>Metric ' + pad(i + 1) + '</small><b>' + esc(m) + '</b>'); b.setAttribute("role", "tab");
      b.addEventListener("click", function () { metric = i; renderCmp(); }); tabs.appendChild(b);
    });
    $$("#cmpToggle button").forEach(function (b) {
      b.addEventListener("click", function () { mode = b.dataset.mode; $$("#cmpToggle button").forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); }); renderCmp(); });
    });
    renderCmp();
  }
  function renderCmp() {
    $$(".metric", tabs).forEach(function (b, i) { b.classList.toggle("is-on", i === metric); b.setAttribute("aria-selected", String(i === metric)); });
    var d = C[mode], r = d.rows[metric], m = C.metrics[metric];
    body.innerHTML =
      '<div class="card cmp__card"><p class="mono">' + esc(d.left) + '</p><h3>' + esc(m) + '</h3><p>' + esc(r[0]) + '</p><p class="cmp__res cmp__res--bad">Result: ' + esc(r[1]) + '</p></div>' +
      '<div class="card cmp__card cmp__card--me"><p class="mono">My approach</p><h3>' + esc(m) + '</h3><p>' + esc(r[2]) + '</p><p class="cmp__res">Result: ' + esc(r[3]) + '</p></div>';
  }

  /* ---------------- Tools ---------------- */
  var tools = window.TOOLS || [], tchips = $("#toolChips"), grid = $("#toolGrid");
  ["All"].concat(tools.map(function (t) { return t[1]; }).filter(function (x, i, a) { return a.indexOf(x) === i; })).forEach(function (cat, i) {
    var b = el("button", "chip" + (i === 0 ? " is-on" : ""), esc(cat)); b.dataset.cat = cat; tchips.appendChild(b);
  });
  tools.forEach(function (t) {
    var initials = t[0].replace(/[^A-Za-z0-9 ]/g, "").split(" ").map(function (w) { return w[0]; }).join("").slice(0, 2);
    if (initials.length < 2) initials = t[0].slice(0, 2);
    var c = el("div", "tool", '<span class="tool__ic">' + esc(initials) + '</span><h3>' + esc(t[0]) + '</h3><p>' + esc(t[2]) + '</p><span class="tag">' + esc(t[1]) + '</span>');
    c.dataset.cat = t[1]; grid.appendChild(c);
  });
  tchips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    $$(".chip", tchips).forEach(function (x) { x.classList.toggle("is-on", x === b); });
    $$(".tool", grid).forEach(function (t) { t.hidden = b.dataset.cat !== "All" && t.dataset.cat !== b.dataset.cat; });
  });

  /* ---------------- FAQ ---------------- */
  var faq = window.FAQ || [], fl = $("#faqList");
  faq.forEach(function (q, i) {
    var item = el("div", "qa" + (i === 0 ? " is-open" : ""));
    item.innerHTML = '<button class="qa__q" aria-expanded="' + (i === 0) + '"><span class="qa__badge">Q</span><span>' + esc(q[0]) + '</span><span class="qa__ic" aria-hidden="true">+</span></button>' +
      '<div class="qa__a"><div><p>' + esc(q[1]) + '</p></div></div>';
    $(".qa__q", item).addEventListener("click", function () {
      var open = item.classList.toggle("is-open"); this.setAttribute("aria-expanded", String(open));
    });
    fl.appendChild(item);
  });

  /* ---------------- Contact ---------------- */
  var dc = $("#discordCopy");
  dc.addEventListener("click", function () {
    var txt = dc.dataset.copy, lab = $(".copy-label", dc);
    var done = function () { lab.textContent = "Copied!"; dc.classList.add("is-copied"); toast("Discord username copied"); setTimeout(function () { lab.textContent = "Tap to copy"; dc.classList.remove("is-copied"); }, 1800); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
    function fallback() { var ta = el("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); done(); }
  });
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/johnmarksison25@gmail.com";
  $("#contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, name = f.name.value.trim(), email = f.email.value.trim(), msg = f.message.value.trim();
    if (f._honey && f._honey.value) return;
    var bad = [];
    if (!name) bad.push(f.name); if (!/^\S+@\S+\.\S+$/.test(email)) bad.push(f.email); if (!msg) bad.push(f.message);
    [f.name, f.email, f.message].forEach(function (x) { x.classList.toggle("is-bad", bad.indexOf(x) > -1); });
    if (bad.length) { bad[0].focus(); toast("Please fill in your name, email and message"); return; }
    var btn = $("button[type=submit]", f), label = btn.innerHTML, note = $(".form__note", f), noteTxt = note.textContent;
    btn.disabled = true; btn.innerHTML = "Sending…";
    var slow = setTimeout(function () { note.textContent = "Still sending, this can take up to a minute…"; }, 6000);
    var ctrl = window.AbortController ? new AbortController() : null;
    var kill = setTimeout(function () { if (ctrl) ctrl.abort(); }, 75000);
    // Simple (form-encoded) request: no CORS preflight, so it's twice as fast as JSON.
    var data = new URLSearchParams();
    data.append("name", name); data.append("email", email); data.append("message", msg);
    data.append("_replyto", email); data.append("_subject", "New portfolio inquiry from " + name);
    data.append("_template", "table"); data.append("_captcha", "false");
    fetch(FORM_ENDPOINT, { method: "POST", headers: { "Accept": "application/json" }, body: data, signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || String(j.success) === "false") throw new Error(j.message || "Send failed"); }); })
      .then(function () {
        f.reset(); f.classList.add("is-sent");
        toast("Message sent. Thank you!");
      })
      .catch(function () {
        note.innerHTML = 'Couldn\'t send right now. Please email <a href="mailto:johnmarksison25@gmail.com">johnmarksison25@gmail.com</a> or message me on WhatsApp.';
        toast("Couldn't send. Please try email or WhatsApp.");
        noteTxt = null;
      })
      .then(function () {
        clearTimeout(slow); clearTimeout(kill);
        btn.disabled = false; btn.innerHTML = label;
        if (noteTxt) note.textContent = noteTxt;
      });
  });
  $("#formAgain").addEventListener("click", function () { $("#contactForm").classList.remove("is-sent"); });

  /* ---------------- Reveal on scroll ---------------- */
  var revs = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) revs.forEach(function (r) { r.classList.add("in"); });
  else {
    var ro = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    revs.forEach(function (r) { ro.observe(r); });
  }
})();
