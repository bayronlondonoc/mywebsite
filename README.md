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
raices.html       página de Raíces, con sus propios raices.css y raices.js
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

## Disponible ahora

La sección "Disponible ahora" del inicio y la línea de arriba de Fotografía, IA,
Raíces, Vereda y Portafolio las escribe `tools/generate-property.js` entre las
marcas `DISPONIBLE`. Salen de `data/properties.json` (campo `inicio`: título,
texto, datos, línea y fotos). Para sumar una propiedad: agregarla ahí, poner su
dirección en `RUTAS` y publicar sus fotos en `.vercelignore`. Para quitarla:
sacarla del archivo. Sin propiedades, la sección y la línea desaparecen.

## Ficha de las cabañas (/casa-los-curazaos)

La sección Inmobiliaria y la página de Property Management salieron de la web el
23-dic-2026. Queda solo la ficha de venta de las cabañas, que no está en el
menú pero sí en el inicio y en Google: el generador escribe su título, descripción,
datos estructurados y sitemap desde el campo `seo` de `data/properties.json`.

```
casa-los-curazaos.html            la escribe el generador, no se edita a mano
inmobiliaria.css / .js               estilos y lógica de la ficha
lib/inmobiliaria-catalogo.js         bloque de datos generado
data/properties.json                 los datos de la ficha (fuente de verdad)
data/properties-archivadas.json      las otras 12 propiedades, guardadas
assets/inmobiliaria/<slug>/          fotos (solo se publican las de las cabañas)
```

Para cambiar un dato: editar `data/properties.json` y correr
`node tools/generate-property.js`. Las páginas quitadas siguen en el historial de
git, antes del commit que las sacó. Las direcciones viejas redirigen desde
`vercel.json`.
