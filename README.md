# Portfolio · Alesandro Mingarelli

Sitio estático (HTML + CSS, sin frameworks) listo para publicar en GitHub Pages.

```
docs/            ← el sitio publicado (esto es lo que sirve GitHub Pages)
                   inglés en docs/, español en docs/es/
content.en.mjs   ← textos y números en inglés
content.es.mjs   ← textos y números en español
illus.mjs        ← pantallas ilustrativas de cada caso (en los dos idiomas)
build.mjs        ← genera /docs a partir del contenido
src/             ← estilos, script, imagen de productos y los dos CV
cv-en/           ← fuente del CV en inglés (HTML → PDF)
```

## Publicarlo en GitHub Pages

1. Creá tu cuenta en github.com.
2. Creá un repositorio nuevo llamado **`TU-USUARIO.github.io`** (con tu usuario exacto) y marcalo como **Public**.
3. En el repositorio, entrá en **Add file → Upload files** y arrastrá todo el contenido de esta carpeta (incluida la carpeta `docs`). Confirmá con **Commit changes**.
4. Andá a **Settings → Pages**. En *Build and deployment* elegí **Deploy from a branch**, rama **main** y carpeta **/docs**. Guardá.
5. En uno o dos minutos el sitio queda en `https://TU-USUARIO.github.io`.

Si más adelante querés un dominio propio (por ejemplo `alesandromingarelli.com`), se configura en la misma pantalla de **Settings → Pages → Custom domain**.

## Cambiar textos o números

Editá `content.en.mjs` y `content.es.mjs` y regenerá el sitio (necesitás Node.js instalado):

```
node build.mjs
```

Después subí de nuevo la carpeta `docs` al repositorio. Para un cambio chico también podés editar directo el HTML dentro de `docs/`, pero se pisa la próxima vez que corras el build.

## Para revisar antes de publicar

- Los CV que se descargan desde el sitio (`docs/cv/`) incluyen tu teléfono. Si no querés que quede público, reemplazalo por una versión sin teléfono.
- Las pantallas del caso de wong.pe son ilustrativas: conviene reemplazarlas por capturas reales y el logo oficial, y confirmar con el cliente que podés mostrar la marca y las métricas.
- Hay un CV por idioma: `src/cv.pdf` (español) y `src/cv-en.pdf` (inglés). El inglés se edita en `cv-en/cv.html` y se exporta con `node cv-en/make-pdf.mjs`.
