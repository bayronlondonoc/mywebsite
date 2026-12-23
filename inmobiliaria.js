/* =============================================================
   INMOBILIARIA — catálogo, buscador y ficha de cada propiedad
   Solo en español. Los datos están en
   lib/inmobiliaria-catalogo.js, que se genera desde data/properties.json.
   ============================================================= */
(function () {
  "use strict";

  var data = window.__INMO__ || {};
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var $ = function (sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  function safe(fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } }

  /* Las rutas del catálogo van sin barra inicial; las páginas viven en la
     raíz y en /inmobiliaria/, así que se piden siempre desde la raíz. */
  function src(p) { return /^(https?:)?\//.test(p) ? p : "/" + p; }
  function fichaUrl(p) { return "/inmobiliaria/" + p.slug; }

  var ICON_PREV = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var ICON_NEXT = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  /* ---------------- Arrastre horizontal (dedo o mouse) ----------------
     Si el gesto resulta ser un swipe se cancela el clic: si no, arrastrar
     sobre una tarjeta abriría además la propiedad. */
  function bindSwipe(el, onPrev, onNext) {
    var startX = 0, startY = 0, tracking = false, swiped = false;
    el.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      tracking = true; swiped = false;
      startX = e.clientX; startY = e.clientY;
    });
    el.addEventListener("pointermove", function (e) {
      if (!tracking) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) swiped = true;
    });
    el.addEventListener("pointerup", function (e) {
      if (!tracking) return;
      tracking = false;
      if (!swiped) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) < 35) { swiped = false; return; }
      if (dx < 0) onNext(); else onPrev();
    });
    el.addEventListener("pointercancel", function () { tracking = false; swiped = false; });
    el.addEventListener("click", function (e) {
      if (!swiped) return;
      e.preventDefault();
      e.stopPropagation();
      swiped = false;
    }, true);
  }

  /* ---------------- Visor de fotos a pantalla completa ---------------- */
  var visor = null;
  function abrirVisor(images, start, caption) {
    if (!visor) {
      var root = document.createElement("div");
      root.className = "ilb";
      root.setAttribute("role", "dialog");
      root.setAttribute("aria-modal", "true");
      root.setAttribute("aria-label", "Galería de fotos");
      root.innerHTML =
        '<button type="button" class="ilb-close" aria-label="Cerrar">' + ICON_CLOSE + '</button>' +
        '<button type="button" class="ilb-arrow prev" aria-label="Foto anterior">' + ICON_PREV + '</button>' +
        '<button type="button" class="ilb-arrow next" aria-label="Foto siguiente">' + ICON_NEXT + '</button>' +
        '<figure class="ilb-figure"><img class="ilb-img" alt=""><figcaption class="ilb-caption"></figcaption></figure>';
      document.body.appendChild(root);
      var imgEl = $(".ilb-img", root), capEl = $(".ilb-caption", root);
      var prevBtn = $(".ilb-arrow.prev", root), nextBtn = $(".ilb-arrow.next", root);
      var st = { list: [], idx: 0, label: "", lastFocus: null };
      var render = function () {
        imgEl.src = src(st.list[st.idx]);
        imgEl.alt = (st.label ? st.label + " — " : "") + "foto " + (st.idx + 1);
        capEl.textContent = (st.label ? st.label + " · " : "") + (st.idx + 1) + " / " + st.list.length;
        prevBtn.hidden = nextBtn.hidden = st.list.length < 2;
      };
      var go = function (i) { st.idx = (i + st.list.length) % st.list.length; render(); };
      var close = function () {
        root.classList.remove("is-open");
        document.body.style.overflow = "";
        if (st.lastFocus && st.lastFocus.focus) st.lastFocus.focus();
      };
      prevBtn.addEventListener("click", function () { go(st.idx - 1); });
      nextBtn.addEventListener("click", function () { go(st.idx + 1); });
      $(".ilb-close", root).addEventListener("click", close);
      root.addEventListener("click", function (e) {
        if (e.target === root || e.target.classList.contains("ilb-figure")) close();
      });
      bindSwipe(root, function () { go(st.idx - 1); }, function () { go(st.idx + 1); });
      document.addEventListener("keydown", function (e) {
        if (!root.classList.contains("is-open")) return;
        if (e.key === "Escape") close();
        else if (e.key === "ArrowRight") go(st.idx + 1);
        else if (e.key === "ArrowLeft") go(st.idx - 1);
      });
      visor = {
        open: function (list, i, label) {
          if (!list || !list.length) return;
          st.list = list; st.idx = i || 0; st.label = label || "";
          st.lastFocus = document.activeElement;
          render();
          root.classList.add("is-open");
          document.body.style.overflow = "hidden";
          $(".ilb-close", root).focus();
        }
      };
    }
    visor.open(images, start, caption);
  }

  /* ---------------- Datos de apoyo ---------------- */
  function operationLabel(p) {
    var list = data.operations || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === p.operation) return list[i].es;
    return "";
  }
  function miles(n) { return (n || 0).toLocaleString("es-CO"); }
  function cop(n) { return "$" + miles(n); }

  /* Un lote no tiene habitaciones ni baños: se reconoce porque no trae
     ninguno de los dos datos. En su lugar se muestran el área y el precio
     por metro cuadrado. */
  function esTerreno(p) { return typeof p.beds !== "number" && typeof p.baths !== "number"; }
  function precioM2(p) { return p.priceCop && p.area ? Math.round(p.priceCop / p.area) : 0; }

  /* ---------------- Precio en dólares ----------------
     La propiedad se negocia en pesos; el dólar es solo referencia para el
     comprador de afuera. TRM del día menos 50 pesos. Si el portal no
     responde queda la TRM de respaldo que dejó el generador. */
  var TRM = (data.trm && data.trm.valor) || 0;
  var TRM_AJUSTE = (data.trm && data.trm.ajuste) || 0;
  function usd(copValor) {
    var tasa = TRM + TRM_AJUSTE;
    if (!copValor || tasa < 1) return "";
    return "≈ US$" + Math.round(copValor / tasa).toLocaleString("es-CO");
  }
  function repintarUsd() {
    $$("[data-usd]").forEach(function (el) {
      el.textContent = usd(parseInt(el.getAttribute("data-usd") || "0", 10));
    });
  }
  function initTrm() {
    if (!$("[data-usd]") || typeof fetch !== "function") return;
    fetch("https://www.datos.gov.co/resource/32sa-8pi3.json?$order=vigenciadesde%20DESC&$limit=1")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.length) return;
        var v = parseFloat(j[0].valor);
        if (!(v > 1000 && v < 20000)) return;
        TRM = v;
        repintarUsd();
      })
      .catch(function () {});
  }

  /* ---------------- Tarjeta ---------------- */
  function cardHTML(p) {
    var imgs = p.gallery.slice(0, 5);
    var meta = esTerreno(p)
      ? (p.area ? "<span>" + miles(p.area) + " m²</span>" : "") +
        (precioM2(p) ? "<span>" + cop(precioM2(p)) + " por m²</span>" : "")
      : "<span>" + p.beds + (p.beds === 1 ? " habitación" : " habitaciones") + "</span>" +
        "<span>" + p.baths + (p.baths === 1 ? " baño" : " baños") + "</span>" +
        (p.area ? "<span>" + miles(p.area) + " m²</span>" : "");
    return (
      '<article class="inmo-card" data-operation="' + esc(p.operation) + '" data-type="' + esc(p.type) + '" data-zone="' + esc(p.zone || "") +
        '" data-beds="' + (p.beds || 0) + '" data-baths="' + (p.baths || 0) + '" data-parking="' + (p.parking || 0) + '" data-area="' + (p.area || 0) +
        '" data-amenities="' + esc((p.amenities || []).join(" ")) + '" data-estrato="' + (p.estrato || 0) + '" data-anio="' + (p.anio || 0) +
        '" data-codigo="' + esc(p.codigo || "") + '" data-price="' + (p.priceCop || 0) + '">' +
        '<div class="inmo-card-media">' +
          '<a href="' + fichaUrl(p) + '" class="inmo-card-link" aria-label="' + esc(p.name) + '"></a>' +
          '<span class="inmo-card-status">' + esc(operationLabel(p)) + '</span>' +
          imgs.map(function (s, i) {
            return '<img src="' + esc(src(s)) + '" alt="' + esc(p.name) + ' — foto ' + (i + 1) + '" loading="lazy" decoding="async"' + (i === 0 ? ' class="is-active"' : "") + '>';
          }).join("") +
          (imgs.length > 1
            ? '<button type="button" class="inmo-card-nav prev" aria-label="Foto anterior">' + ICON_PREV + '</button>' +
              '<button type="button" class="inmo-card-nav next" aria-label="Foto siguiente">' + ICON_NEXT + '</button>' +
              '<span class="inmo-card-dots">' + imgs.map(function (_, i) { return '<span' + (i === 0 ? ' class="is-active"' : "") + '></span>'; }).join("") + '</span>'
            : "") +
        '</div>' +
        '<div class="inmo-card-body">' +
          '<div class="inmo-card-loc">' + (p.codigo ? '<span class="inmo-card-code">' + esc(p.codigo) + '</span>' : "") +
            esc(p.location) + ' · ' + esc(p.type) + '</div>' +
          '<h3 class="inmo-card-title"><a href="' + fichaUrl(p) + '">' + esc(p.name) + '</a></h3>' +
          '<div class="inmo-card-meta">' + meta + '</div>' +
          '<div class="inmo-card-price">' + esc(p.price) +
            (p.priceCop ? '<span class="inmo-card-usd" data-usd="' + p.priceCop + '">' + esc(usd(p.priceCop)) + '</span>' : "") +
            (p.adminCop ? '<span class="inmo-card-admin">+ ' + esc(cop(p.adminCop)) + ' de administración</span>' : "") +
          '</div>' +
          '<a href="' + fichaUrl(p) + '" class="inmo-card-cta">Ver propiedad <span aria-hidden="true">→</span></a>' +
        '</div>' +
      '</article>'
    );
  }

  function bindCardCarousel(card) {
    var imgs = $$(".inmo-card-media img", card);
    var dots = $$(".inmo-card-dots span", card);
    if (imgs.length < 2) return;
    var idx = 0, timer = null;
    function show(i) {
      idx = (i + imgs.length) % imgs.length;
      imgs.forEach(function (img, n) { img.classList.toggle("is-active", n === idx); });
      dots.forEach(function (d, n) { d.classList.toggle("is-active", n === idx); });
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() { if (reduced) return; stop(); timer = setInterval(function () { show(idx + 1); }, 2600); }
    var media = $(".inmo-card-media", card);
    media.addEventListener("mouseover", function (e) { if (!media.contains(e.relatedTarget)) start(); });
    media.addEventListener("mouseout", function (e) { if (!media.contains(e.relatedTarget)) stop(); });
    $(".inmo-card-nav.prev", card).addEventListener("click", function (e) { e.preventDefault(); stop(); show(idx - 1); });
    $(".inmo-card-nav.next", card).addEventListener("click", function (e) { e.preventDefault(); stop(); show(idx + 1); });
    bindSwipe(media, function () { stop(); show(idx - 1); }, function () { stop(); show(idx + 1); });
  }

  /* Las fijadas (las cabañas) van siempre de primeras; el resto, de la más
     nueva a la más vieja, para que lo último que entra se vea arriba. */
  function ordenCatalogo() {
    var props = data.properties || [];
    var fijas = props.filter(function (p) { return p.pinned; });
    var resto = props.filter(function (p) { return !p.pinned; }).reverse();
    return fijas.concat(resto);
  }

  function mountGrid() {
    var grid = $("[data-inmo-grid]");
    if (!grid || !data.properties) return;
    grid.innerHTML = ordenCatalogo().map(cardHTML).join("");
    $$(".inmo-card", grid).forEach(bindCardCarousel);
    var total = $("[data-inmo-total]");
    if (total) total.textContent = data.properties.length;
  }

  /* ---------------- Buscador ---------------- */
  var ESCALAS = {
    venta: {
      rotulo: "Presupuesto",
      rangos: [["0-500000000", "Hasta $500 millones"], ["500000000-1000000000", "$500 – $1.000 millones"], ["1000000000-2000000000", "$1.000 – $2.000 millones"], ["2000000000-3000000000", "$2.000 – $3.000 millones"], ["3000000000-", "Más de $3.000 millones"]],
      todos: "Cualquier presupuesto"
    },
    arriendo: {
      rotulo: "Canon mensual",
      rangos: [["0-3000000", "Hasta $3 millones"], ["3000000-6000000", "$3 – $6 millones"], ["6000000-10000000", "$6 – $10 millones"], ["10000000-15000000", "$10 – $15 millones"], ["15000000-", "Más de $15 millones"]],
      todos: "Cualquier canon"
    },
    hotelera: {
      rotulo: "Tarifa por noche",
      rangos: [["0-300000", "Hasta $300.000"], ["300000-600000", "$300.000 – $600.000"], ["600000-1000000", "$600.000 – $1.000.000"], ["1000000-2000000", "$1.000.000 – $2.000.000"], ["2000000-", "Más de $2.000.000"]],
      todos: "Cualquier tarifa"
    }
  };

  /* El rótulo y los rangos cambian con la operación: un rango de venta no
     significa nada en arriendo. Al cambiar de escala se borra lo elegido. */
  function sincronizarPresupuesto(form) {
    var sel = form.elements.budget;
    if (!sel) return;
    var op = form.elements.operation ? form.elements.operation.value : "";
    var key = ESCALAS[op] ? op : "venta";
    var escala = ESCALAS[key];
    var cambio = sel.getAttribute("data-escala") !== key;
    var elegido = cambio ? "" : sel.value;
    sel.innerHTML = "";
    [["", escala.todos]].concat(escala.rangos).forEach(function (r) {
      var o = document.createElement("option");
      o.value = r[0]; o.textContent = r[1];
      sel.appendChild(o);
    });
    sel.setAttribute("data-escala", key);
    sel.value = elegido;
    if (sel.selectedIndex < 0) sel.selectedIndex = 0;
    var rotulo = $("[data-budget-label]", form);
    if (rotulo) rotulo.textContent = escala.rotulo;
  }

  function limpiarCodigo(v) { return String(v || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase(); }
  function numDe(form, name) {
    var campo = form.elements[name];
    if (!campo) return 0;
    return parseInt(campo.value || "0", 10) || 0;
  }

  function marcarPanel(form) {
    var badge = $("[data-search-count]", form);
    if (!badge) return;
    var n = 0;
    ["beds", "baths", "parking", "estrato"].forEach(function (k) { if (numDe(form, k)) n++; });
    ["areaMin", "areaMax", "antiguedad", "codigo"].forEach(function (k) {
      if (form.elements[k] && form.elements[k].value) n++;
    });
    n += $$("input[name=amenity]:checked", form).length;
    badge.textContent = n;
    badge.hidden = n === 0;
  }

  function applySearch() {
    var form = $("[data-search-bar]");
    if (!form) return;
    var v = function (n) { return form.elements[n] ? form.elements[n].value : ""; };
    var operation = v("operation"), type = v("type"), zone = v("zone");
    var minBeds = numDe(form, "beds"), minBaths = numDe(form, "baths"), minParq = numDe(form, "parking");
    var areaMin = parseInt(v("areaMin") || "0", 10) || 0, areaMax = parseInt(v("areaMax") || "0", 10) || 0;
    var comodidades = $$("input[name=amenity]:checked", form).map(function (i) { return i.value; });
    var estrato = numDe(form, "estrato"), antiguedad = v("antiguedad"), codigo = limpiarCodigo(v("codigo"));
    var hoy = new Date().getFullYear();
    var minP = 0, maxP = Infinity, budget = v("budget");
    if (budget) {
      var parts = budget.split("-");
      minP = parseInt(parts[0], 10) || 0;
      maxP = parts[1] ? parseInt(parts[1], 10) : Infinity;
    }
    var visibles = 0;
    $$("[data-inmo-grid] .inmo-card").forEach(function (card) {
      var n = function (a) { return parseInt(card.getAttribute(a) || "0", 10); };
      var area = n("data-area");
      var tiene = (card.getAttribute("data-amenities") || "").split(" ");
      var okAnio = true;
      if (antiguedad) {
        var anio = n("data-anio"), edad = anio ? hoy - anio : -1, ra = antiguedad.split("-");
        okAnio = edad >= (parseInt(ra[0], 10) || 0) && edad < (ra[1] ? parseInt(ra[1], 10) : Infinity);
      }
      var price = n("data-price");
      var show =
        (!operation || card.getAttribute("data-operation") === operation) &&
        (!type || card.getAttribute("data-type") === type) &&
        (!zone || card.getAttribute("data-zone") === zone) &&
        (!minBeds || n("data-beds") >= minBeds) &&
        (!minBaths || n("data-baths") >= minBaths) &&
        (!minParq || n("data-parking") >= minParq) &&
        (!areaMin || area >= areaMin) && (!areaMax || area <= areaMax) &&
        comodidades.every(function (c) { return tiene.indexOf(c) > -1; }) &&
        (!estrato || n("data-estrato") === estrato) && okAnio &&
        (!codigo || limpiarCodigo(card.getAttribute("data-codigo")).indexOf(codigo) > -1) &&
        /* Sin precio publicado ("a consultar") la propiedad sale en cualquier rango. */
        (!price || (price >= minP && price <= maxP));
      card.style.display = show ? "" : "none";
      if (show) visibles++;
    });
    var empty = $("[data-search-empty]");
    if (empty) empty.hidden = visibles !== 0;
    var cuenta = $("[data-inmo-count]");
    if (cuenta) cuenta.textContent = visibles === 1 ? "1 propiedad" : visibles + " propiedades";
    marcarPanel(form);
  }

  /* Zona, tipo y comodidades se arman con lo publicado: ningún filtro
     devuelve cero. La operación no: las tres van fijas en el HTML. */
  function mountSearchOptions() {
    var form = $("[data-search-bar]");
    if (!form || !data.properties) return;
    var props = data.properties;

    function fill(name, valores) {
      var sel = form.elements[name];
      if (!sel) return;
      var elegido = sel.value;
      while (sel.options.length > 1) sel.remove(1);
      valores.forEach(function (val) {
        var o = document.createElement("option");
        o.value = val; o.textContent = val;
        sel.appendChild(o);
      });
      sel.value = elegido;
      if (sel.selectedIndex < 0) sel.selectedIndex = 0;
    }
    var unicos = function (key) {
      var out = [];
      props.forEach(function (p) { if (p[key] && out.indexOf(p[key]) < 0) out.push(p[key]); });
      return out.sort(function (a, b) { return a.localeCompare(b, "es"); });
    };
    fill("type", unicos("type"));
    fill("zone", unicos("zone"));

    function casillas(caja, grupo) {
      if (!caja) return;
      var usadas = (data.amenities || []).filter(function (a) {
        return (a.grupo || "") === grupo && props.some(function (p) { return (p.amenities || []).indexOf(a.id) > -1; });
      });
      $$("label", caja).forEach(function (l) { l.remove(); });
      usadas.forEach(function (a) {
        var l = document.createElement("label");
        l.innerHTML = '<input type="checkbox" name="amenity" value="' + esc(a.id) + '"><span>' + esc(a.es) + '</span>';
        caja.appendChild(l);
      });
      caja.hidden = usadas.length === 0;
    }
    casillas($("[data-search-amenities]", form), "");
    casillas($("[data-search-terreno]", form), "terreno");

    /* Estrato y antigüedad solo aparecen cuando TODAS las propiedades traen
       el dato: con una sola sin anotar el filtro la escondería de un estrato
       que sí es. Los lotes no cuentan para la antigüedad. */
    var cajaEstrato = $("[data-search-estrato]", form);
    if (cajaEstrato) {
      var completo = props.every(function (p) { return p.estrato; });
      var estratos = [];
      props.forEach(function (p) { if (p.estrato && estratos.indexOf(p.estrato) < 0) estratos.push(p.estrato); });
      estratos.sort(function (a, b) { return a - b; });
      $$("label", cajaEstrato).forEach(function (l) { l.remove(); });
      if (completo) {
        [""].concat(estratos).forEach(function (val) {
          var l = document.createElement("label");
          l.innerHTML = '<input type="radio" name="estrato" value="' + val + '"' + (val === "" ? " checked" : "") + '><span>' + (val === "" ? "Todos" : val) + '</span>';
          cajaEstrato.appendChild(l);
        });
      }
      cajaEstrato.hidden = !completo;
    }
    var cajaAnio = $("[data-search-age]", form);
    if (cajaAnio) cajaAnio.hidden = !props.filter(function (p) { return !esTerreno(p); }).every(function (p) { return p.anio; });

    /* El código solo lo llevan los arriendos: la casilla aparece apenas
       alguna propiedad lo traiga. */
    var cajaCodigo = $("[data-search-codigo]", form);
    if (cajaCodigo) cajaCodigo.hidden = !props.some(function (p) { return p.codigo; });

    sincronizarPresupuesto(form);
  }

  function initFilters() {
    var form = $("[data-search-bar]");
    if (!form) return;
    mountSearchOptions();

    /* Se puede llegar con la búsqueda armada: /inmobiliaria?operacion=arriendo
       o ?codigo=CA-101 (el enlace que se manda por WhatsApp). */
    var q = new URLSearchParams(location.search);
    if (q.get("operacion") && form.elements.operation) {
      form.elements.operation.value = q.get("operacion");
      sincronizarPresupuesto(form);
    }
    if (q.get("codigo") && form.elements.codigo) {
      form.elements.codigo.value = q.get("codigo");
      $("[data-search-panel]", form).hidden = false;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      applySearch();
      var grid = $("[data-inmo-grid]");
      if (grid) window.scrollTo({ top: grid.getBoundingClientRect().top + window.scrollY - 120, behavior: reduced ? "auto" : "smooth" });
    });
    form.addEventListener("change", function (e) {
      if (e.target && e.target.name === "operation") sincronizarPresupuesto(form);
      applySearch();
    });
    form.addEventListener("input", function (e) {
      if (e.target && (e.target.type === "number" || e.target.type === "text")) applySearch();
    });

    var panel = $("[data-search-panel]", form), abrir = $("[data-search-more]", form);
    if (panel && abrir) {
      abrir.addEventListener("click", function () {
        var abierto = !panel.hidden;
        panel.hidden = abierto;
        abrir.setAttribute("aria-expanded", String(!abierto));
        abrir.classList.toggle("is-open", !abierto);
      });
    }
    /* "Limpiar filtros" vacía SOLO el panel: lo de la barra se respeta. */
    var limpiar = $("[data-search-clear]", form);
    if (limpiar) {
      limpiar.addEventListener("click", function () {
        $$("[data-search-panel] input", form).forEach(function (i) {
          if (i.type === "radio") i.checked = i.value === "";
          else if (i.type === "checkbox") i.checked = false;
          else i.value = "";
        });
        applySearch();
      });
    }
    applySearch();
  }

  /* ---------------- Ficha de la propiedad ---------------- */
  function findProperty() {
    var slug = document.body.getAttribute("data-property-slug");
    var found = null;
    (data.properties || []).forEach(function (p) { if (p.slug === slug) found = p; });
    return found;
  }

  function filas(list) {
    return list.map(function (r) {
      return '<div class="pd-spec"><span class="pd-spec-label">' + esc(r[0]) + '</span><span class="pd-spec-value">' + esc(r[1]) + '</span></div>';
    }).join("");
  }
  function lista(items) {
    return '<ul class="pd-list">' + items.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>";
  }

  function mountDetail() {
    if (!document.body.hasAttribute("data-property-slug")) return;
    var p = findProperty();
    if (!p) return;

    var usdEl = $("[data-pd-usd]");
    if (usdEl && p.priceCop) {
      usdEl.innerHTML = '<span data-usd="' + p.priceCop + '">' + esc(usd(p.priceCop)) + '</span><small>Referencia con la TRM del día menos $50. Se negocia en pesos.</small>';
      usdEl.hidden = false;
    }

    var intro = $("[data-pd-intro-meta]");
    if (intro) {
      var bits = [];
      if (p.units && p.units.length) bits.push(p.units.length + " cabañas");
      var lote = (p.specs || []).filter(function (s) { return /lote/i.test(s.label); })[0];
      if (lote) bits.push(lote.value);
      bits.push(p.gallery.length + " fotos");
      intro.innerHTML = bits.map(function (b) { return "<span>" + esc(b) + "</span>"; }).join("");
    }

    var facts = $("[data-pd-facts]");
    if (facts) {
      var hechos = esTerreno(p)
        ? [[miles(p.area), "m² de lote"], precioM2(p) ? [cop(precioM2(p)), "por m²"] : null, [p.zone, "Zona"], [p.type, "Tipo"]]
        : [[p.beds, p.beds === 1 ? "Habitación" : "Habitaciones"], [p.baths, p.baths === 1 ? "Baño" : "Baños"],
           p.area ? [miles(p.area), "m²"] : [p.parking || 0, "Parqueaderos"], [p.type, "Tipo"]];
      facts.innerHTML = hechos.filter(Boolean).map(function (h) {
        return '<div><div class="pd-fact-num">' + esc(h[0]) + '</div><div class="pd-fact-label">' + esc(h[1]) + '</div></div>';
      }).join("");
    }

    /* Administración y código salen de los mismos campos que usan la
       tarjeta y el buscador: no pueden quedar en desacuerdo. */
    var specs = $("[data-pd-specs]");
    if (specs) {
      var rows = (p.specs || []).map(function (s) { return [s.label, s.value]; });
      if (p.adminCop) rows.push(["Administración", cop(p.adminCop) + " al mes"]);
      if (p.codigo) rows.push(["Código del inmueble", p.codigo]);
      specs.innerHTML = filas(rows);
      specs.closest("[data-pd-block]").hidden = rows.length === 0;
    }
    var legal = $("[data-pd-legal]");
    if (legal && p.legal) legal.innerHTML = filas(p.legal.map(function (s) { return [s.label, s.value]; }));

    var desc = $("[data-pd-description]");
    if (desc) desc.innerHTML = p.description.map(function (para) { return "<p>" + esc(para) + "</p>"; }).join("");

    var feats = $("[data-pd-features]");
    if (feats) {
      if (p.featuresGroups) {
        feats.innerHTML = [["Interiores", p.featuresGroups.internas], ["Exteriores y zonas comunes", p.featuresGroups.externas]]
          .filter(function (g) { return g[1] && g[1].length; })
          .map(function (g) { return '<div class="pd-features-group"><h3>' + esc(g[0]) + "</h3>" + lista(g[1]) + "</div>"; }).join("");
      } else if (p.features) {
        feats.innerHTML = lista(p.features);
      }
    }

    var entorno = $("[data-pd-entorno]");
    if (entorno && p.entorno) {
      entorno.innerHTML = p.entorno.map(function (g) {
        return '<div class="pd-entorno-group"><h3>' + esc(g.category) + "</h3>" + lista(g.items) + "</div>";
      }).join("");
    }

    var mapa = $("[data-pd-map]");
    if (mapa && p.map) mapa.src = "https://www.google.com/maps?q=" + encodeURIComponent(p.map) + "&z=15&output=embed";

    var side = $("[data-pd-sidebar-list]");
    if (side) {
      var srows = [["Operación", operationLabel(p)], ["Tipo", p.type], ["Zona", p.zone]];
      if (p.codigo) srows.push(["Código", p.codigo]);
      side.innerHTML = srows.map(function (r) { return "<li><span>" + esc(r[0]) + "</span><strong>" + esc(r[1]) + "</strong></li>"; }).join("");
    }

    mountGallery(p);
    mountInvestment(p);
    mountProjection(p);
    mountUnits(p);
  }

  function altFoto(p, s, i) { return (p.altFotos && p.altFotos[s]) || p.name + " — foto " + (i + 1); }

  function mountGallery(p) {
    var stage = $("[data-gallery-stage]");
    if (!stage) return;
    var thumbs = $("[data-gallery-thumbs]"), counter = $("[data-gallery-counter]");
    var imgs = p.gallery;
    stage.innerHTML = imgs.map(function (s, i) {
      return '<div class="pd-gallery-slide' + (i === 0 ? " is-active" : "") + '"><img src="' + esc(src(s)) + '" alt="' + esc(altFoto(p, s, i)) + '" loading="' + (i === 0 ? "eager" : "lazy") + '" decoding="async"></div>';
    }).join("");
    if (thumbs) {
      thumbs.innerHTML = imgs.map(function (s, i) {
        return '<button type="button" data-thumb="' + i + '"' + (i === 0 ? ' class="is-active"' : "") + ' aria-label="Foto ' + (i + 1) + '"><img src="' + esc(src(s)) + '" alt="" loading="lazy" decoding="async"></button>';
      }).join("");
    }
    var idx = 0;
    function render() {
      $$(".pd-gallery-slide", stage).forEach(function (el, i) { el.classList.toggle("is-active", i === idx); });
      if (thumbs) $$("[data-thumb]", thumbs).forEach(function (el, i) {
        el.classList.toggle("is-active", i === idx);
        if (i === idx) thumbs.scrollTo({ left: el.offsetLeft - thumbs.clientWidth / 2 + el.clientWidth / 2, behavior: reduced ? "auto" : "smooth" });
      });
      if (counter) counter.textContent = String(idx + 1).padStart(2, "0") + " / " + String(imgs.length).padStart(2, "0");
    }
    function go(i) { idx = (i + imgs.length) % imgs.length; render(); }
    var prev = $("[data-gallery-prev]"), next = $("[data-gallery-next]");
    if (prev) prev.addEventListener("click", function () { go(idx - 1); });
    if (next) next.addEventListener("click", function () { go(idx + 1); });
    if (thumbs) thumbs.addEventListener("click", function (e) {
      var b = e.target.closest("[data-thumb]");
      if (b) go(parseInt(b.getAttribute("data-thumb"), 10));
    });
    bindSwipe(stage, function () { go(idx - 1); }, function () { go(idx + 1); });
    stage.addEventListener("click", function () { abrirVisor(imgs, idx, p.name); });
    document.addEventListener("keydown", function (e) {
      if ($(".ilb.is-open")) return;
      var r = stage.getBoundingClientRect();
      if (r.top > window.innerHeight || r.bottom < 0) return;
      if (e.key === "ArrowRight") go(idx + 1);
      if (e.key === "ArrowLeft") go(idx - 1);
    });
    render();
  }

  function mountInvestment(p) {
    var el = $("[data-pd-investment]");
    if (!el || !p.investment) return;
    var inv = p.investment;
    el.innerHTML =
      '<span class="pd-invest-badge">' + esc(inv.badge) + '</span>' +
      '<div class="pd-stats">' + inv.stats.map(function (s) {
        return '<div class="pd-stat"><div class="pd-stat-num">' + esc(s.value) + '</div><span class="pd-stat-label">' + esc(s.label) + '</span></div>';
      }).join("") + '</div>' +
      '<div class="pd-invest-social">' + inv.social.map(function (s) {
        return '<div><strong>' + esc(s.value) + '</strong><span>' + esc(s.label) + '</span></div>';
      }).join("") + '</div>' +
      '<p class="pd-invest-note">' + esc(inv.note) + '</p>';
  }

  /* La rentabilidad de arriba es la pasiva, con operador. Esta muestra la
     otra: qué cuesta operarlo uno mismo. */
  function mountProjection(p) {
    var el = $("[data-pd-projection]");
    if (!el || !p.projection) return;
    var pr = p.projection;
    el.innerHTML =
      '<div class="pd-proy-lede">' +
        '<h2>' + esc(pr.title) + '</h2>' +
        '<p class="pd-proy-lead">' + esc(pr.lead) + '</p>' +
        (pr.extra ? '<div class="pd-proy-extra"><strong>' + esc(pr.extra.title) + '</strong><p>' + esc(pr.extra.text) + '</p></div>' : "") +
      '</div>' +
      '<div class="pd-proy-panel">' +
        '<ul class="pd-proy-list">' + pr.costs.map(function (c) { return '<li><span>' + esc(c.label) + '</span><strong>' + esc(c.value) + '</strong></li>'; }).join("") + '</ul>' +
        '<div class="pd-proy-total"><div class="pd-proy-total-num">' + esc(pr.total.value) + '</div><span>' + esc(pr.total.label) + '</span></div>' +
        '<p class="pd-proy-note">' + esc(pr.note) + '</p>' +
      '</div>';
  }

  function mountUnits(p) {
    var el = $("[data-pd-units]");
    if (!el || !p.units) return;
    el.innerHTML = p.units.map(function (u, ui) {
      var g = u.gallery || [];
      return '<div class="pd-unit" data-unit="' + ui + '">' +
        '<div class="pd-unit-hero" data-unit-stage>' +
          g.map(function (s, i) { return '<div class="pd-unit-slide' + (i === 0 ? " is-active" : "") + '"><img src="' + esc(src(s)) + '" alt="' + esc(altFoto(p, s, i)) + '" loading="lazy" decoding="async"></div>'; }).join("") +
          (g.length > 1
            ? '<button type="button" class="pd-unit-nav prev" aria-label="Foto anterior">' + ICON_PREV + '</button>' +
              '<button type="button" class="pd-unit-nav next" aria-label="Foto siguiente">' + ICON_NEXT + '</button>' +
              '<span class="pd-unit-count" data-unit-count>01 / ' + String(g.length).padStart(2, "0") + '</span>'
            : "") +
        '</div>' +
        '<h3 class="pd-unit-name">' + esc(u.name) + '</h3>' +
        '<p class="pd-unit-summary">' + esc(u.summary) + '</p>' +
      '</div>';
    }).join("");
    $$(".pd-unit", el).forEach(function (unitEl) {
      var u = p.units[parseInt(unitEl.getAttribute("data-unit"), 10)];
      var g = u.gallery || [], i = 0;
      var slides = $$(".pd-unit-slide", unitEl), count = $("[data-unit-count]", unitEl), stage = $("[data-unit-stage]", unitEl);
      function show(n) {
        i = (n + g.length) % g.length;
        slides.forEach(function (s, k) { s.classList.toggle("is-active", k === i); });
        if (count) count.textContent = String(i + 1).padStart(2, "0") + " / " + String(g.length).padStart(2, "0");
      }
      var prev = $(".pd-unit-nav.prev", unitEl), next = $(".pd-unit-nav.next", unitEl);
      if (prev) prev.addEventListener("click", function (e) { e.stopPropagation(); show(i - 1); });
      if (next) next.addEventListener("click", function (e) { e.stopPropagation(); show(i + 1); });
      bindSwipe(stage, function () { show(i - 1); }, function () { show(i + 1); });
      stage.addEventListener("click", function () { abrirVisor(g, i, u.name); });
    });
  }

  function boot() {
    safe(mountGrid, "mountGrid");
    safe(initFilters, "initFilters");
    safe(mountDetail, "mountDetail");
    safe(initTrm, "initTrm");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
