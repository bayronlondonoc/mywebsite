/* =============================================================
   RAÍCES — movimientos de /raices
   Igual que en portafolio.js: "position: sticky" + el avance real de
   cada sección. Aquí el avance se suaviza un poco para que la bajada
   se sienta continua. Sin JS o con "reducir movimiento" no se pone la
   clase rv-on y la página queda estática y legible.
   ============================================================= */
(function () {
  "use strict";

  var root = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var ease = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var miles = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); };
  function safe(fn, name) { try { fn(); } catch (e) { console.warn("[raices:" + name + "]", e); } }

  /* --- Motor: cada escena persigue su avance (0 → 1) y se detiene al llegar --- */
  var scenes = [], raf = 0, antes = 0;
  function progressOf(el) {
    var r = el.getBoundingClientRect(), total = r.height - window.innerHeight;
    return total > 0 ? clamp(-r.top / total, 0, 1) : 0;
  }
  function frame(t) {
    raf = 0;
    var dt = antes ? Math.min(t - antes, 200) : 16, moving = false;
    var k = 1 - Math.exp(-dt / 90);   // por tiempo, no por cuadro: igual en pantallas lentas y rápidas
    antes = t;
    scenes.forEach(function (s) {
      var target = s.progress ? s.progress(s.el) : progressOf(s.el);
      var next = s.now === null ? target : lerp(s.now, target, k);
      if (Math.abs(target - next) < 0.0004) next = target;
      if (next !== s.now) { s.now = next; s.update(next); }
      if (next !== target) moving = true;
    });
    if (moving) request(); else antes = 0;
  }
  function request() { if (!raf) raf = requestAnimationFrame(frame); }
  function addScene(el, update, progress) { scenes.push({ el: el, update: update, progress: progress, now: null }); }

  /* --- Portada: video con pausa y marco que se recoge --- */
  function initHero() {
    var video = $("[data-rv-video]"), btn = $("[data-rv-toggle]");
    var saveData = navigator.connection && navigator.connection.saveData;
    if (video && btn) {
      var paused = reduced || !!saveData;   // si la persona lo pausó, no se reanuda solo
      var paint = function () {
        btn.classList.toggle("is-paused", video.paused);
        btn.setAttribute("aria-label", video.paused ? "Reproducir el video" : "Pausar el video");
      };
      var play = function () { video.muted = true; var p = video.play(); if (p && p.catch) p.catch(paint); };
      btn.hidden = false;
      video.addEventListener("play", paint);
      video.addEventListener("pause", paint);
      btn.addEventListener("click", function () { paused = !video.paused; if (paused) video.pause(); else play(); });
      new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) video.pause(); else if (!paused) play();
      }).observe(video);
      paint();
    }
    var hero = $("[data-rv-hero]"), marco = $("[data-rv-frame]"), copy = $("[data-rv-hero-copy]");
    if (reduced || !hero || !marco) return;
    addScene(hero, function (p) {
      var k = ease(p);
      marco.style.clipPath = p === 0 ? "" : "inset(" + (k * 13).toFixed(2) + "% " + (k * 9).toFixed(2) + "% round " + (k * 24).toFixed(1) + "px)";
      if (video) video.style.transform = "scale(" + lerp(1, 1.12, k).toFixed(4) + ")";
      var c = clamp(p / 0.55, 0, 1);
      copy.style.opacity = (1 - c).toFixed(3);
      copy.style.transform = "translate3d(0," + (-70 * c).toFixed(1) + "px,0)";
      copy.style.visibility = c === 1 ? "hidden" : "";
      if (btn) { btn.style.opacity = (1 - c).toFixed(3); btn.style.visibility = c === 1 ? "hidden" : ""; }
    });
  }

  /* --- Hora real de Medellín --- */
  function initClock() {
    var box = $("[data-rv-clock]"), out = $("[data-rv-time]");
    if (!box || !out) return;
    var fmt = new Intl.DateTimeFormat("es-CO", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "America/Bogota" });
    var tick = function () { out.textContent = fmt.format(new Date()); };
    tick();
    box.hidden = false;
    setInterval(tick, 15000);
  }

  /* --- La bajada --- */
  var FONDOS = ["#262B24", "#3A4230", "#24423A", "#454C33", "#68362C", "#7C2510", "#0F3F47"];
  function initDescent() {
    var sec = $("[data-rv-descent]"), track = $("[data-rv-track]");
    if (!sec || !track || reduced) return;
    var num = $("[data-rv-num]"), tape = $("[data-rv-tape]");
    var items = $$("[data-scene]", track).map(function (el, i) {
      el.style.zIndex = i + 1;
      return { alt: +el.getAttribute("data-alt"), photo: $(".rv-photo", el), img: $("img", el), name: $("h3 span", el), text: $(".rv-scene-text", el) };
    });
    var last = items.length - 1, PASO = 0.16;   // píxeles por metro en la regla

    var marks = "";
    for (var m = 2900; m >= -300; m -= 50) {
      var major = m % 250 === 0 && m >= 0;
      marks += '<span class="' + (major ? "is-major" : "") + '" style="top:' + (-m * PASO).toFixed(1) + 'px">' + (major ? "<b>" + miles(m) + "</b>" : "") + "</span>";
    }
    tape.innerHTML = marks;

    addScene(track, function (p) {
      var pos = p * last, i = Math.min(Math.floor(pos), last - 1);
      var t = ease(clamp((pos - i - 0.22) / 0.56, 0, 1));    // quieto, cambio, quieto
      var cur = i + t;

      items.forEach(function (it, k) {
        var d = cur - k;                                      // <0 falta por llegar, 0 en escena, >0 ya pasó
        var entra = clamp(1 + d, 0, 1), sale = clamp(d, 0, 1);
        it.photo.style.visibility = (entra === 0 || sale === 1) ? "hidden" : "";
        it.photo.style.clipPath = "inset(" + ((1 - entra) * 100).toFixed(2) + "% 0 0 0 round 18px)";
        it.img.style.transform = "translate3d(0," + lerp(0, -13.5, clamp((d + 1) / 2, 0, 1)).toFixed(2) + "%,0)";
        var y = d < 0 ? (1 - entra) * 135 : -sale * 135;
        it.name.style.transform = "translate3d(0," + y.toFixed(2) + "%,0)";
        var a = clamp(1 - Math.abs(d) * 2.6, 0, 1);
        it.text.style.opacity = a.toFixed(3);
        it.text.style.visibility = a === 0 ? "hidden" : "";
      });

      var alt = lerp(items[i].alt, items[i + 1].alt, t);
      num.textContent = miles(alt);
      tape.style.transform = "translate3d(0," + (alt * PASO).toFixed(1) + "px,0)";
      sec.style.backgroundColor = FONDOS[Math.round(cur)];
    });
  }

  /* --- Texto que se enciende palabra por palabra --- */
  function initWords() {
    var el = $("[data-rv-words]");
    if (!el || reduced) return;
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = "";
    var spans = words.map(function (w, i) {
      var s = document.createElement("span");
      s.textContent = w;
      if (i) el.appendChild(document.createTextNode(" "));
      el.appendChild(s);
      return s;
    });
    addScene(el, function (p) {
      var n = Math.round(p * spans.length);
      spans.forEach(function (s, i) { s.classList.toggle("is-lit", i < n); });
    }, function (box) {
      var r = box.getBoundingClientRect(), vh = window.innerHeight;
      return clamp((vh * 0.82 - r.top) / (r.height + vh * 0.3), 0, 1);
    });
  }

  /* --- Rutas: se abre la que se señala o la que recibe el foco --- */
  function initRoutes() {
    var routes = $$("[data-route]");
    routes.forEach(function (r) {
      var open = function () { routes.forEach(function (o) { o.classList.toggle("is-open", o === r); }); };
      r.addEventListener("mouseenter", open);
      r.addEventListener("click", open);
      r.addEventListener("focusin", open);
    });
  }

  function boot() {
    if (!reduced) root.classList.add("rv-on");
    safe(initHero, "hero");
    safe(initClock, "clock");
    safe(initDescent, "descent");
    safe(initWords, "words");
    safe(initRoutes, "routes");
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    window.addEventListener("load", request);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(request);
    request();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
