# bayronlondono.com

Sitio web personal de **Bayron Londoño** — turismo experiencial, hospitalidad, café y fotografía.
*La elegancia de servir en silencio.*

## Stack

HTML + CSS + JavaScript vanilla. Sin frameworks, sin build step. GSAP + ScrollTrigger locales en `lib/`.

## Estructura

```
index.html        página principal (one-page)
creditos.html     atribución de imágenes provisionales (Creative Commons)
branding/         manual de marca interno — solo por URL directa, no indexado
styles.css        estilos (design system de marca)
main.js           interacciones (reveals, nav, parallax)
lib/manifest.js   datos de contacto y marca (editar aquí WhatsApp/Instagram)
assets/img/       imágenes
vercel.json       cache y cabeceras para Vercel
```

## Deploy

Vercel, conectado a este repositorio. Cada push a `main` publica automáticamente.

## Notas

- Las fotos actuales son provisionales (stock CC) — se reemplazarán por fotografía propia.
- WhatsApp único: +57 304 523 3103 (`contact.whatsapp` en `lib/manifest.js`).
- Al cambiar CSS o JS, actualizar el `?v=YYYYMMDD` en los HTML.

## Inmobiliaria (/inmobiliaria)

Catálogo de propiedades en venta, arriendo y operación hotelera, con buscador
y una ficha por propiedad en `/inmobiliaria/<slug>`.

```
inmobiliaria.html              catálogo y buscador (se edita a mano)
inmobiliaria/<slug>.html       fichas — las escribe el generador, no se editan
inmobiliaria.css / .js         estilos y lógica (tarjetas, filtros, galería)
lib/inmobiliaria-catalogo.js   comodidades, operaciones, TRM y el bloque generado
data/properties.json           los datos de cada propiedad (fuente de verdad)
data/codigos.json              códigos de arriendo usados (CA-101…), no se reciclan
assets/inmobiliaria/<slug>/    fotos web de cada propiedad
nuevas propiedades/            originales y LEEME — no se publica
tools/                         generador, servidor local y herramientas de fotos
```

Para agregar o cambiar una propiedad: editar `data/properties.json`, poner las
fotos en `assets/inmobiliaria/<slug>/` y correr:

```
export PATH="$HOME/.local/bin:$PATH"
node tools/generate-property.js
```

Revisa campos, fotos (GPS y peso), códigos y términos privados; regenera las
fichas, el catálogo y `sitemap.xml`. Para verla en local: `node tools/servidor.js`.
El paso a paso completo está en `nuevas propiedades/LEEME.txt`.
