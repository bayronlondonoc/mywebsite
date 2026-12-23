#!/usr/bin/env node
/*
 * FICHA PRIVADA DE LAS CABAÑAS — escribe casa-los-curazaos.html a partir de
 * data/properties.json y sincroniza los datos en lib/inmobiliaria-catalogo.js.
 *
 * Uso (desde la carpeta "Web personal"):
 *   export PATH="$HOME/.local/bin:$PATH"
 *   node tools/generate-property.js
 *
 * La sección Inmobiliaria salió de la web el 23-dic-2026. Queda solo esta
 * ficha: no está en el menú, pero se anuncia en la web y sale en Google
 * (sitemap, datos estructurados y campo "seo"). Este script escribe la sección "Disponible ahora" del
 * inicio y la línea de arriba de las demás páginas con lo que haya en
 * data/properties.json (campo "inicio"). Si no hay nada, las dos desaparecen.
 * Las otras 12 propiedades están guardadas en
 * data/properties-archivadas.json.
 *
 * Node puro, sin dependencias. Antes de escribir revisa los datos (campos,
 * fotos, códigos, GPS, peso y términos privados). Si algo no cuadra se
 * detiene sin tocar ningún archivo.
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const DATA_PATH = path.join(ROOT, "data", "properties.json");
const CODIGOS_PATH = path.join(ROOT, "data", "codigos.json");
const CATALOGO_PATH = path.join(ROOT, "lib", "inmobiliaria-catalogo.js");
/* Dirección de cada ficha. Va aquí y no en los datos porque el nombre está en
   la lista de términos privados: Bayron lo quiso solo en la dirección. */
const RUTAS = { "cabanas-llanogrande": "casa-los-curazaos" };
/* Lista privada de nombres de edificios, proyectos y direcciones. Vive en
   "nuevas propiedades/", que no sube a GitHub ni a Vercel. */
const TERMINOS_PATH = path.join(ROOT, "nuevas propiedades", "terminos-privados.txt");
const SITE = "https://bayronlondono.com";
const WHATSAPP_RE = /\b(?:\+?57)?\s?3\d{2}\s?\d{3}\s?\d{4}\b/;
const MAX_FOTO = 1.5 * 1024 * 1024;

const OPERATIONS = { venta: "Venta", arriendo: "Arriendo", hotelera: "Operación hotelera" };
const PRECIO_ROTULO = { venta: "Precio", arriendo: "Canon mensual", hotelera: "Tarifa por noche" };

const CHEVRON_L = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const CHEVRON_R = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

let CACHE_V = "";

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function cop(n) { return "$" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function sinTildes(s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
function url(f) { return "/" + String(f).replace(/^\/+/, ""); }
function leerJSON(f, defecto) { return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : defecto; }

/* ---------- Fotos: GPS en el EXIF ----------
   Busca el bloque Exif (APP1) del JPEG y, dentro, el puntero al GPS
   (etiqueta 0x8825). Si el GPS trae latitud o longitud, la foto delata
   dónde se tomó y no se publica. */
function tieneGPS(file) {
  let b;
  try { b = fs.readFileSync(file); } catch (e) { return false; }
  if (b[0] !== 0xFF || b[1] !== 0xD8) return false;
  let i = 2;
  while (i + 4 < b.length) {
    if (b[i] !== 0xFF) { i++; continue; }
    const marker = b[i + 1];
    if (marker === 0xDA || marker === 0xD9) break;
    const len = b.readUInt16BE(i + 2);
    if (marker === 0xE1 && b.toString("latin1", i + 4, i + 10) === "Exif\0\0") {
      const t = i + 10;
      const le = b.toString("latin1", t, t + 2) === "II";
      const u16 = function (o) { return le ? b.readUInt16LE(o) : b.readUInt16BE(o); };
      const u32 = function (o) { return le ? b.readUInt32LE(o) : b.readUInt32BE(o); };
      try {
        const ifd0 = t + u32(t + 4);
        const n = u16(ifd0);
        for (let k = 0; k < n; k++) {
          const e = ifd0 + 2 + k * 12;
          if (u16(e) !== 0x8825) continue;
          const gps = t + u32(e + 8);
          const m = u16(gps);
          for (let j = 0; j < m; j++) {
            const tag = u16(gps + 2 + j * 12);
            if (tag >= 1 && tag <= 4) return true;
          }
        }
      } catch (err) { return false; }
    }
    i += 2 + len;
  }
  return false;
}

function leerTerminos() {
  if (!fs.existsSync(TERMINOS_PATH)) return [];
  return fs.readFileSync(TERMINOS_PATH, "utf8").split(/\r?\n/)
    .map(function (l) { return l.trim(); })
    .filter(function (l) { return l && l[0] !== "#"; });
}

/* ---------- 0. Revisión del catálogo ---------- */
function validar(properties, codigos) {
  const errores = [];
  const catalogo = fs.readFileSync(CATALOGO_PATH, "utf8");
  const ini = catalogo.indexOf("amenities: [");
  const bloque = ini < 0 ? "" : catalogo.slice(ini, catalogo.indexOf("]", ini));
  const comodidades = (bloque.match(/id: "[a-z]+"/g) || []).map(function (s) { return s.split('"')[1]; });
  const slugs = {}, codigosUsados = {};

  properties.forEach(function (p, i) {
    const quien = p.slug || "propiedad #" + (i + 1);
    function falta(msg) { errores.push(quien + ": " + msg); }

    if (!p.slug || !/^[a-z0-9-]+$/.test(p.slug)) falta("slug vacío o con caracteres raros (solo a-z, 0-9 y guiones)");
    if (slugs[p.slug]) falta("slug repetido");
    slugs[p.slug] = true;
    if (!RUTAS[p.slug]) falta("falta su dirección en RUTAS (tools/generate-property.js)");
    if (!OPERATIONS[p.operation]) falta('operation debe ser "venta", "arriendo" u "hotelera"');
    ["name", "location", "zone", "type", "summary", "price"].forEach(function (k) {
      if (!p[k] || typeof p[k] !== "string") falta("falta " + k);
    });
    if (!Array.isArray(p.description) || !p.description.length) falta("description tiene que ser una lista de párrafos");
    ["beds", "baths", "area", "parking", "priceCop", "adminCop", "estrato", "anio"].forEach(function (k) {
      if (p[k] != null && typeof p[k] !== "number") falta(k + " tiene que ser un número");
    });
    if (p.beds == null && p.baths == null && !p.area) falta("un lote (sin beds ni baths) necesita area en m²");
    (p.amenities || []).forEach(function (a) {
      if (comodidades.indexOf(a) < 0) falta('comodidad "' + a + '" no existe en lib/inmobiliaria-catalogo.js');
    });

    /* Arriendos: código CA-### y administración siempre (0 si no paga). */
    if (p.operation === "arriendo") {
      if (!/^CA-\d+$/.test(p.codigo || "")) falta('un arriendo necesita codigo con formato "CA-101"');
      if (typeof p.adminCop !== "number") falta("un arriendo necesita adminCop (0 si no paga administración)");
    } else if (p.codigo) {
      falta("solo los arriendos llevan código");
    }
    if (p.codigo) {
      if (codigosUsados[p.codigo]) falta("código " + p.codigo + " repetido");
      codigosUsados[p.codigo] = true;
      if (codigos[p.codigo] && codigos[p.codigo] !== p.slug) {
        falta("el código " + p.codigo + " ya fue de " + codigos[p.codigo] + "; los códigos no se reciclan");
      }
    }

    /* El mapa muestra el sector, nunca el punto exacto. */
    if (p.map && /-?\d{1,3}\.\d+\s*,\s*-?\d{1,3}\.\d+/.test(p.map)) falta("map trae coordenadas: pon el sector (ej. \"Loma El Esmeraldal, Envigado\")");

    if (!p.gallery || !p.gallery.length) falta("la galería está vacía");
    const archivos = [p.cover].concat(p.gallery || [], p.heroVideo ? [p.heroVideo] : []);
    (p.units || []).forEach(function (u) { archivos.push.apply(archivos, u.gallery || []); });
    const ini = p.inicio || {};
    ["titulo", "texto", "linea", "foto", "fotoAlt"].forEach(function (k) { if (!ini[k]) falta("falta inicio." + k + " (sección Disponible ahora)"); });
    const seo = p.seo || {};
    ["titulo", "descripcion", "foto", "fotoAlt"].forEach(function (k) { if (!seo[k]) falta("falta seo." + k + " (Google y vista previa al compartir)"); });
    if (seo.foto) archivos.push(seo.foto);
    if (!p.priceCop) falta("falta priceCop");
    archivos.push(ini.foto || p.cover);
    if (ini.foto2) archivos.push(ini.foto2);
    archivos.forEach(function (f) {
      if (!f) return falta("falta cover");
      const abs = path.join(ROOT, f);
      if (!fs.existsSync(abs)) return falta("no existe el archivo " + f);
      if (/\.jpe?g$/i.test(f)) {
        if (fs.statSync(abs).size > MAX_FOTO) falta(f + " pesa más de 1,5 MB: pásala por tools/fotos-web.swift");
        if (tieneGPS(abs)) falta(f + " tiene GPS en los metadatos: pásala por tools/fotos-web.swift");
      }
    });
  });

  /* Términos privados (edificio, proyecto, apartamento, dirección) en los
     textos, las rutas y los nombres de archivo. */
  const terminos = leerTerminos();
  if (terminos.length) {
    const publicado = sinTildes(JSON.stringify(properties) + "\n" +
      fs.readdirSync(path.join(ROOT, "assets", "inmobiliaria"), { recursive: true }).join("\n"));
    terminos.forEach(function (t) {
      if (publicado.indexOf(sinTildes(t)) >= 0) errores.push('término privado "' + t + '" aparece en el catálogo o en un nombre de foto');
    });
  } else {
    console.log("Aviso: no está " + path.relative(ROOT, TERMINOS_PATH) + "; no se revisaron términos privados.");
  }
  if (WHATSAPP_RE.test(JSON.stringify(properties))) errores.push("hay un número de teléfono en los textos: el contacto va solo por el botón de WhatsApp");

  if (errores.length) {
    console.error("\nEl catálogo tiene problemas; no se generó nada:\n  - " + errores.join("\n  - ") + "\n");
    process.exit(1);
  }
}

/* Registro de códigos: un código usado queda anotado para siempre, aunque
   la propiedad salga del catálogo. */
function registrarCodigos(properties, codigos) {
  properties.forEach(function (p) { if (p.codigo) codigos[p.codigo] = p.slug; });
  fs.writeFileSync(CODIGOS_PATH, JSON.stringify(codigos, null, 2) + "\n", "utf8");
  const max = Object.keys(codigos).reduce(function (m, c) { return Math.max(m, parseInt(c.slice(3), 10) || 0); }, 100);
  return "CA-" + (max + 1);
}

/* ---------- TRM de respaldo ---------- */
async function actualizarTrm() {
  if (typeof fetch !== "function") return console.log("TRM: este Node no trae fetch; se deja la grabada.");
  try {
    const r = await fetch("https://www.datos.gov.co/resource/32sa-8pi3.json?$order=vigenciadesde%20DESC&$limit=1",
      { signal: AbortSignal.timeout(10000) });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const j = await r.json();
    const v = parseFloat(j && j[0] && j[0].valor);
    if (!(v > 1000 && v < 20000)) throw new Error("valor fuera de rango");
    const fecha = String(j[0].vigenciadesde || "").slice(0, 10);
    const src = fs.readFileSync(CATALOGO_PATH, "utf8");
    const re = /trm: \{ valor: [\d.]+, ajuste: (-?\d+), fecha: "[^"]*" \}/;
    if (!re.test(src)) throw new Error("no se encontró la línea trm");
    fs.writeFileSync(CATALOGO_PATH, src.replace(re, function (_, ajuste) {
      return "trm: { valor: " + v + ", ajuste: " + ajuste + ', fecha: "' + fecha + '" }';
    }), "utf8");
    console.log("TRM de respaldo: $" + v + " (" + fecha + ")");
  } catch (e) {
    console.log("TRM: no se pudo traer la del día (" + e.message + "); se deja la grabada.");
  }
}

function syncCatalogo(properties) {
  const src = fs.readFileSync(CATALOGO_PATH, "utf8");
  const start = "/* GENERATED:PROPERTIES:START */", end = "/* GENERATED:PROPERTIES:END */";
  const a = src.indexOf(start), b = src.indexOf(end);
  if (a < 0 || b < 0) throw new Error("No están los marcadores GENERATED:PROPERTIES en lib/inmobiliaria-catalogo.js");
  const block = start + "\n    properties: " + JSON.stringify(properties, null, 2).replace(/\n/g, "\n    ") + ",\n    " + end;
  fs.writeFileSync(CATALOGO_PATH, src.slice(0, a) + block + src.slice(b + end.length), "utf8");
}

function cacheVersion() {
  const h = crypto.createHash("sha256");
  ["styles.css", "inmobiliaria.css", "main.js", "inmobiliaria.js", "lib/manifest.js", "lib/inmobiliaria-catalogo.js"].forEach(function (f) {
    h.update(fs.readFileSync(path.join(ROOT, f), "utf8").replace(/\r\n/g, "\n"));
  });
  return h.digest("hex").slice(0, 10);
}

/* ---------- Menú y pie (los mismos de toda la web) ---------- */
function navHTML() {
  return '<header class="nav is-solid" data-nav>\n' +
'  <a class="nav-brand" href="/">Bayron Londoño</a>\n' +
'  <button class="nav-toggle" data-nav-toggle aria-label="Abrir menú" aria-expanded="false">\n' +
'    <span></span><span></span>\n' +
'  </button>\n' +
'  <nav class="nav-links" data-nav-links aria-label="Navegación principal">\n' +
'    <a href="/fotografia">Fotografía</a>\n' +
'    <a href="/ia">IA</a>\n' +
'    <a href="/raices">Raíces</a>\n' +
'    <a href="/vereda">Vereda</a>\n' +
'    <a href="/#contacto">Contacto</a>\n' +
'    <a href="/portafolio" class="nav-cta nav-portafolio">Portafolio</a>\n' +
'  </nav>\n' +
'</header>\n';
}
function footerHTML() {
  return '<footer class="footer">\n' +
'  <div class="wrap footer-inner">\n' +
'    <p class="footer-brand">Bayron Londoño</p>\n' +
'    <p class="footer-tagline"><em>La elegancia de servir en silencio.</em></p>\n' +
'    <p class="footer-meta">\n' +
'      <a href="/fotografia">Fotografía</a><span class="footer-sep">·</span><a href="/ia">IA</a><span class="footer-sep">·</span><a href="/raices">Raíces</a><span class="footer-sep">·</span><a href="/vereda">Vereda</a><span class="footer-sep">·</span><a href="/portafolio">Portafolio</a>\n' +
'    </p>\n' +
'    <p class="footer-meta">© <span data-year>2026</span> Bayron Londoño · Antioquia, Colombia</p>\n' +
'  </div>\n' +
'</footer>\n';
}

/* ---------- "Disponible ahora": sección del inicio y línea de las demás ---------- */
function disponibleHTML(properties) {
  if (!properties.length) return "";
  return '  <section class="disp" id="disponible" aria-labelledby="disp-titulo">\n' +
'    <div class="wrap wrap-wide">\n' +
'      <header class="disp-head">\n' +
'        <p class="num reveal">Servicios adicionales · Venta y arriendo</p>\n' +
'        <h2 class="reveal" id="disp-titulo">Disponible <em>ahora.</em></h2>\n' +
'        <p class="disp-intro reveal">Además de mi trabajo de siempre, también te ayudo a comprar o a arrendar. Esto es lo que tengo hoy.</p>\n' +
'      </header>\n' +
properties.map(function (p) {
  const i = p.inicio;
  return '      <a class="disp-item" href="/' + RUTAS[p.slug] + '" data-view aria-label="' + esc(i.titulo) + ', ' + OPERATIONS[p.operation].toLowerCase() + ', ' + cop(p.priceCop) + '">\n' +
'        <div class="disp-fotos">\n' +
'          <figure class="disp-foto curtain reveal"><img class="curtain-img" src="' + url(i.foto) + '" alt="' + esc(i.fotoAlt) + '" width="1600" height="1067" loading="lazy" decoding="async"></figure>\n' +
(i.foto2 ? '          <div class="disp-foto2" data-flota><figure class="curtain reveal"><img class="curtain-img" src="' + url(i.foto2) + '" alt="' + esc(i.foto2Alt) + '" width="700" height="1050" loading="lazy" decoding="async"></figure></div>\n' : '') +
'        </div>\n' +
'        <div class="disp-texto">\n' +
'          <p class="disp-op reveal">' + OPERATIONS[p.operation] + ' · ' + esc(p.zone) + '</p>\n' +
'          <h3 class="reveal">' + esc(i.titulo) + '</h3>\n' +
'          <p class="disp-desc reveal">' + esc(i.texto) + '</p>\n' +
((i.datos || []).length ? '          <ul class="disp-datos reveal">' + i.datos.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>\n' : '') +
'          <p class="disp-precio reveal">' + cop(p.priceCop) + (p.operation === "arriendo" ? ' <small>al mes</small>' : '') + '</p>\n' +
'          <span class="band-go reveal">Ver fotos y detalles <span class="arrow">→</span></span>\n' +
'        </div>\n' +
'      </a>\n';
}).join("") +
'    </div>\n' +
'  </section>\n';
}
function lineaHTML(properties) {
  if (!properties.length) return "";
  const una = properties.length === 1;
  return '<a class="aviso" href="' + (una ? "/" + RUTAS[properties[0].slug] : "/#disponible") + '"><span>Disponible: ' +
    (una ? esc(properties[0].inicio.linea) : properties.length + " propiedades para comprar o arrendar") + '</span> <span class="arrow" aria-hidden="true">→</span></a>\n';
}
function escribirDisponible(properties) {
  const paginas = { "index.html": disponibleHTML(properties) };
  ["fotografia", "ia", "raices", "vereda", "portafolio"].forEach(function (n) { paginas[n + ".html"] = lineaHTML(properties); });
  Object.keys(paginas).forEach(function (f) {
    const abs = path.join(ROOT, f), src = fs.readFileSync(abs, "utf8");
    const re = /(<!-- DISPONIBLE:INICIO[^\n]*-->\n)[\s\S]*?(<!-- DISPONIBLE:FIN -->)/;
    if (!re.test(src)) throw new Error("No están las marcas DISPONIBLE en " + f);
    fs.writeFileSync(abs, src.replace(re, function (_, a, b) { return a + paginas[f] + b; }), "utf8");
  });
}

/* ---------- SEO ---------- */
/* Texto de cada foto según su nombre: luxe-jac-4.jpg -> "Jacuzzi de la cabaña Luxe en Llanogrande" */
const ESPACIOS = { dec: "Terraza", z: "Terraza", sal: "Sala", sala: "Sala", k: "Cocina", hab: "Habitación", jac: "Jacuzzi", ba: "Baño", gar: "Jardín", jar: "Jardín" };
function altFotos(p) {
  const alts = {};
  let todas = p.gallery.slice();
  (p.units || []).forEach(function (u) { todas = todas.concat(u.gallery || []); });
  todas.forEach(function (f) {
    const m = path.basename(f).match(/^([a-z]+)-([a-z]+)-?\d+\.jpe?g$/);
    const u = m && (p.units || []).filter(function (x) { return sinTildes(x.name) === m[1]; })[0];
    if (u && ESPACIOS[m[2]]) alts[f] = ESPACIOS[m[2]] + " de la cabaña " + u.name + " en " + p.zone;
  });
  return alts;
}
function jsonLd(p) {
  const ficha = SITE + "/" + RUTAS[p.slug];
  const abs = function (f) { return SITE + url(f); };
  const lugar = p.location.split(",").map(function (s) { return s.trim(); });
  const oferta = {
    "@type": "Offer", url: ficha, price: p.priceCop, priceCurrency: "COP", availability: "https://schema.org/InStock",
    businessFunction: "http://purl.org/goodrelations/v1#" + (p.operation === "arriendo" ? "LeaseOut" : "Sell"),
    seller: { "@type": "Person", name: "Bayron Londoño", url: SITE + "/" }
  };
  const datos = [{
    "@type": "RealEstateListing", "@id": ficha + "#ficha", url: ficha, name: p.seo.titulo.split(" | ")[0], description: p.seo.descripcion,
    inLanguage: "es-CO", image: [p.seo.foto].concat(p.gallery.slice(0, 8)).map(abs), offers: oferta,
    mainEntity: {
      "@type": "Accommodation", name: p.inicio.titulo, description: p.summary,
      address: { "@type": "PostalAddress", addressLocality: lugar[lugar.length - 2], addressRegion: lugar[lugar.length - 1], addressCountry: "CO" },
      numberOfBedrooms: p.beds, numberOfBathroomsTotal: p.baths,
      floorSize: p.area ? { "@type": "QuantitativeValue", value: p.area, unitCode: "MTK" } : undefined,
      amenityFeature: (p.features || []).map(function (f) { return { "@type": "LocationFeatureSpecification", name: f, value: true }; })
    }
  }, {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: p.seo.titulo.split(" | ")[0], item: ficha }
    ]
  }];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": datos }).replace(/</g, "\\u003c");
}
function escribirSitemap(properties) {
  const f = path.join(ROOT, "sitemap.xml"), src = fs.readFileSync(f, "utf8");
  const re = /(  <!-- PROPIEDADES:INICIO -->\n)[\s\S]*?(  <!-- PROPIEDADES:FIN -->)/;
  if (!re.test(src)) throw new Error("No están las marcas PROPIEDADES en sitemap.xml");
  const urls = properties.map(function (p) {
    return "  <url>\n    <loc>" + SITE + "/" + RUTAS[p.slug] + "</loc>\n    <priority>0.9</priority>\n" +
      p.gallery.map(function (g) { return "    <image:image><image:loc>" + SITE + esc(url(g)) + "</image:loc></image:image>\n"; }).join("") + "  </url>\n";
  }).join("");
  fs.writeFileSync(f, src.replace(re, function (_, a, b) { return a + urls + b; }), "utf8");
}
/* Los textos van también en el HTML (inmobiliaria.js los vuelve a dibujar igual):
   así los leen los buscadores y las vistas previas que no ejecutan JavaScript. */
function filasHTML(l) {
  return (l || []).map(function (s) { return '<div class="pd-spec"><span class="pd-spec-label">' + esc(s.label) + '</span><span class="pd-spec-value">' + esc(s.value) + '</span></div>'; }).join("");
}
function listaHTML(l) { return '<ul class="pd-list">' + l.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>"; }
function featuresHTML(p) {
  if (!p.featuresGroups) return p.features ? listaHTML(p.features) : "";
  return [["Interiores", p.featuresGroups.internas], ["Exteriores y zonas comunes", p.featuresGroups.externas]]
    .filter(function (g) { return g[1] && g[1].length; })
    .map(function (g) { return '<div class="pd-features-group"><h3>' + g[0] + "</h3>" + listaHTML(g[1]) + "</div>"; }).join("");
}
function entornoHTML(p) {
  return p.entorno.map(function (g) { return '<div class="pd-entorno-group"><h3>' + esc(g.category) + "</h3>" + listaHTML(g.items) + "</div>"; }).join("");
}
function unidadesHTML(p) {
  return p.units.map(function (u) { return '<div class="pd-unit"><h3 class="pd-unit-name">' + esc(u.name) + '</h3><p class="pd-unit-summary">' + esc(u.summary) + '</p></div>'; }).join("");
}

/* ---------- Ficha ---------- */
function pageHTML(p) {
  const g = p.gallery;
  const ficha = SITE + "/" + RUTAS[p.slug];
  const msg = "Hola Bayron, me interesa " + p.name + (p.codigo ? " (código " + p.codigo + ")" : "") + ", que vi en tu web.";
  const k = function (t) { return '<span class="pd-k">' + t + '</span>'; };
  const h = function (t) { return '<h2 class="pd-k">' + t + '</h2>'; };
  return '<!DOCTYPE html>\n' +
'<html lang="es">\n' +
'<head>\n' +
'  <meta charset="UTF-8">\n' +
'  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
'  <title>' + esc(p.seo.titulo) + '</title>\n' +
'  <meta name="description" content="' + esc(p.seo.descripcion) + '">\n' +
'  <meta name="robots" content="index, follow, max-image-preview:large">\n' +
'  <link rel="canonical" href="' + ficha + '">\n' +
'  <meta property="og:type" content="website">\n' +
'  <meta property="og:url" content="' + ficha + '">\n' +
'  <meta property="og:title" content="' + esc(p.seo.titulo.split(" | ")[0]) + '">\n' +
'  <meta property="og:description" content="' + esc(p.seo.descripcion) + '">\n' +
'  <meta property="og:image" content="' + SITE + esc(url(p.seo.foto)) + '">\n' +
'  <meta property="og:image:width" content="1200">\n' +
'  <meta property="og:image:height" content="630">\n' +
'  <meta property="og:image:alt" content="' + esc(p.seo.fotoAlt) + '">\n' +
'  <meta property="og:locale" content="es_CO">\n' +
'  <meta property="og:site_name" content="Bayron Londoño">\n' +
'  <meta name="twitter:card" content="summary_large_image">\n' +
'  <script type="application/ld+json">' + jsonLd(p) + '</script>\n' +
'  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">\n' +
'  <link rel="preconnect" href="https://fonts.googleapis.com">\n' +
'  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
'  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Jost:wght@300;400;500&display=swap">\n' +
'  <link rel="preload" as="image" href="' + esc(url(p.cover)) + '" fetchpriority="high">\n' +
'  <link rel="stylesheet" href="/styles.css?v=' + CACHE_V + '">\n' +
'  <link rel="stylesheet" href="/inmobiliaria.css?v=' + CACHE_V + '">\n' +
'  <script>document.documentElement.classList.add("js");</script>\n' +
'</head>\n' +
'<body class="page-inmo" data-property-slug="' + esc(p.slug) + '">\n' +
'<a class="skip-link" href="#galeria">Saltar a las fotos</a>\n\n' +
navHTML() + '\n' +
'<main>\n' +
'  <section class="pd-hero">\n' +
(p.heroVideo
  ? '    <video class="pd-hero-media" autoplay muted loop playsinline preload="metadata" poster="' + esc(url(p.cover)) + '" aria-label="' + esc(p.name) + '">\n' +
    '      <source src="' + esc(url(p.heroVideo)) + '" type="video/mp4">\n' +
    '    </video>\n'
  : '    <img class="pd-hero-media" src="' + esc(url(p.cover)) + '" alt="' + esc(p.name) + '" fetchpriority="high">\n') +
'    <div class="pd-hero-scrim"></div>\n' +
'    <div class="wrap pd-hero-content">\n' +
'      <span class="pd-badge">' + esc(OPERATIONS[p.operation]) + (p.codigo ? " · " + esc(p.codigo) : "") + '</span>\n' +
'      <h1 class="pd-title">' + esc(p.name) + '</h1>\n' +
'      <p class="pd-loc">' + esc(p.location) + '</p>\n' +
'    </div>\n' +
'  </section>\n\n' +
'  <section class="pd-intro inmo-dark">\n' +
'    <div class="wrap">\n' +
'      ' + k("Recorrido en imágenes") + '\n' +
'      <p class="pd-intro-line">' + esc(p.intro || p.summary) + '</p>\n' +
'      <div class="pd-intro-meta" data-pd-intro-meta></div>\n' +
'    </div>\n' +
'  </section>\n\n' +
'  <section class="pd-gallery inmo-dark" id="galeria">\n' +
'    <div class="wrap">\n' +
'      <div class="pd-gallery-frame">\n' +
'        <div class="pd-gallery-stage" data-gallery-stage>\n' +
'          <div class="pd-gallery-slide is-active"><img src="' + esc(url(g[0])) + '" alt="' + esc(p.altFotos[g[0]] || p.name) + '"></div>\n' +
'        </div>\n' +
'        <button type="button" class="pd-gallery-arrow prev" data-gallery-prev aria-label="Foto anterior">' + CHEVRON_L + '</button>\n' +
'        <button type="button" class="pd-gallery-arrow next" data-gallery-next aria-label="Foto siguiente">' + CHEVRON_R + '</button>\n' +
'        <div class="pd-gallery-counter" data-gallery-counter>01 / ' + String(g.length).padStart(2, "0") + '</div>\n' +
'      </div>\n' +
'      <div class="pd-gallery-thumbs" data-gallery-thumbs></div>\n' +
'    </div>\n' +
'  </section>\n\n' +
(p.investment ?
'  <section class="pd-section inmo-light">\n' +
'    <div class="wrap">\n' +
'      ' + h("Oportunidad de inversión") + '\n' +
'      <div data-pd-investment></div>\n' +
'    </div>\n' +
'  </section>\n\n' : '') +
(p.projection ?
'  <section class="pd-section inmo-deep">\n' +
'    <div class="wrap">\n' +
'      ' + k("Proyección para el nuevo dueño") + '\n' +
'      <div class="pd-proy" data-pd-projection></div>\n' +
'    </div>\n' +
'  </section>\n\n' : '') +
'  <section class="pd-body inmo-light">\n' +
'    <div class="wrap pd-grid">\n' +
'      <div>\n' +
'        <div class="pd-facts" data-pd-facts></div>\n' +
'        <div class="pd-block" data-pd-block>\n' +
'          ' + h("Ficha técnica") + '\n' +
'          <div class="pd-specs" data-pd-specs>' + filasHTML(p.specs) + '</div>\n' +
'        </div>\n' +
(p.legal ?
'        <div class="pd-block">\n' +
'          ' + h("Situación legal y costos") + '\n' +
'          <div class="pd-specs pd-legal" data-pd-legal>' + filasHTML(p.legal) + '</div>\n' +
'        </div>\n' : '') +
'        <div class="pd-block">\n' +
'          ' + h("Descripción") + '\n' +
'          <div class="pd-description" data-pd-description>' + p.description.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + '</div>\n' +
'        </div>\n' +
'        <div class="pd-block">\n' +
'          ' + h("Características") + '\n' +
'          <div data-pd-features>' + featuresHTML(p) + '</div>\n' +
'        </div>\n' +
'        <div class="pd-block">\n' +
'          ' + h("Ubicación y entorno") + '\n' +
(p.entorno ? '          <div class="pd-entorno" data-pd-entorno>' + entornoHTML(p) + '</div>\n' : '') +
(p.map ? '          <div class="pd-map"><iframe data-pd-map title="Mapa del sector" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>\n' : '') +
'          <p class="pd-map-note">El mapa muestra el sector. La dirección exacta se comparte por WhatsApp al coordinar la visita.</p>\n' +
'        </div>\n' +
'      </div>\n' +
'      <aside class="pd-sidebar">\n' +
'        ' + k(PRECIO_ROTULO[p.operation]) + '\n' +
'        <div class="pd-price">' + esc(p.price) + '</div>\n' +
(p.adminCop ? '        <div class="pd-admin">+ ' + cop(p.adminCop) + ' de administración</div>\n' : '') +
'        <div class="pd-usd" data-pd-usd hidden></div>\n' +
'        <ul class="pd-sidebar-list" data-pd-sidebar-list></ul>\n' +
'        <a class="btn btn-arena" data-whatsapp data-wa-msg="' + esc(msg) + '" href="#" hidden>Preguntar por WhatsApp</a>\n' +
'        <p class="pd-sidebar-note">Visitas, dirección y documentos, por WhatsApp.</p>\n' +
'      </aside>\n' +
'    </div>\n' +
'  </section>\n\n' +
(p.units ?
'  <section class="pd-section inmo-dark">\n' +
'    <div class="wrap">\n' +
'      ' + h("Las unidades") + '\n' +
'      <div class="pd-units" data-pd-units>' + unidadesHTML(p) + '</div>\n' +
'    </div>\n' +
'  </section>\n\n' : '') +
'</main>\n\n' +
footerHTML() + '\n' +
'<script defer src="/lib/gsap.min.js"></script>\n' +
'<script defer src="/lib/ScrollTrigger.min.js"></script>\n' +
'<script defer src="/lib/manifest.js?v=' + CACHE_V + '"></script>\n' +
'<script defer src="/main.js?v=' + CACHE_V + '"></script>\n' +
'<script defer src="/lib/inmobiliaria-catalogo.js?v=' + CACHE_V + '"></script>\n' +
'<script defer src="/inmobiliaria.js?v=' + CACHE_V + '"></script>\n' +
'</body>\n' +
'</html>\n';
}

async function main() {
  const properties = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
  const codigos = leerJSON(CODIGOS_PATH, {});
  validar(properties, codigos);
  const siguiente = registrarCodigos(properties, codigos);
  await actualizarTrm();
  properties.forEach(function (p) { p.altFotos = altFotos(p); });
  syncCatalogo(properties);
  CACHE_V = cacheVersion();

  properties.forEach(function (p) {
    fs.writeFileSync(path.join(ROOT, RUTAS[p.slug] + ".html"), pageHTML(p), "utf8");
    console.log("  ficha: /" + RUTAS[p.slug]);
  });

  escribirDisponible(properties);
  escribirSitemap(properties);
  console.log("  Disponible ahora: " + properties.length + " en el inicio y en la línea de arriba");

  console.log("\n" + properties.length + " ficha generada.");
  console.log("Próximo código de arriendo libre: " + siguiente);
}

main().catch(function (e) { console.error(e); process.exit(1); });
