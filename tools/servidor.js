#!/usr/bin/env node
/*
 * Servidor local para revisar la web antes de publicar. Imita a Vercel con
 * cleanUrls: /inmobiliaria sirve inmobiliaria.html y /inmobiliaria/<slug>
 * sirve inmobiliaria/<slug>.html.
 *
 *   node tools/servidor.js        → http://localhost:4321
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const PORT = parseInt(process.env.PORT || "4321", 10);
const TIPOS = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".png": "image/png", ".webp": "image/webp", ".mp4": "video/mp4", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8"
};

function archivo(p) {
  const candidatos = [p, p + ".html", path.join(p, "index.html")];
  for (const c of candidatos) {
    if (c.startsWith(ROOT) && fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

http.createServer(function (req, res) {
  const ruta = decodeURIComponent(req.url.split("?")[0]);
  const f = archivo(path.join(ROOT, ruta === "/" ? "/index.html" : ruta.replace(/\/$/, "")));
  if (!f) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("No existe: " + ruta); }
  const stat = fs.statSync(f);
  const tipo = TIPOS[path.extname(f).toLowerCase()] || "application/octet-stream";
  const rango = req.headers.range;
  if (rango && tipo === "video/mp4") {
    const [a, b] = rango.replace("bytes=", "").split("-");
    const ini = parseInt(a, 10), fin = b ? parseInt(b, 10) : stat.size - 1;
    res.writeHead(206, { "Content-Type": tipo, "Content-Range": "bytes " + ini + "-" + fin + "/" + stat.size, "Accept-Ranges": "bytes", "Content-Length": fin - ini + 1 });
    return fs.createReadStream(f, { start: ini, end: fin }).pipe(res);
  }
  res.writeHead(200, { "Content-Type": tipo, "Content-Length": stat.size, "Cache-Control": "no-cache" });
  fs.createReadStream(f).pipe(res);
}).listen(PORT, function () { console.log("Web local en http://localhost:" + PORT); });
