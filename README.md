# Portfolio · Alesandro Mingarelli

Sitio estático (HTML + CSS, sin frameworks) listo para publicar en GitHub Pages.

```
docs/          ← el sitio publicado (esto es lo que sirve GitHub Pages)
content.mjs    ← todos los textos y números
build.mjs      ← genera /docs a partir de content.mjs
src/           ← estilos, script, imagen de productos y CV
```

## Publicarlo en GitHub Pages

1. Creá tu cuenta en github.com.
2. Creá un repositorio nuevo llamado **`TU-USUARIO.github.io`** (con tu usuario exacto) y marcalo como **Public**.
3. En el repositorio, entrá en **Add file → Upload files** y arrastrá todo el contenido de esta carpeta (incluida la carpeta `docs`). Confirmá con **Commit changes**.
4. Andá a **Settings → Pages**. En *Build and deployment* elegí **Deploy from a branch**, rama **main** y carpeta **/docs**. Guardá.
5. En uno o dos minutos el sitio queda en `https://TU-USUARIO.github.io`.

Si más adelante querés un dominio propio (por ejemplo `alesandromingarelli.com`), se configura en la misma pantalla de **Settings → Pages → Custom domain**.

## Cambiar textos o números

Editá `content.mjs` y regenerá el sitio (necesitás Node.js instalado):

```
node build.mjs
```

Después subí de nuevo la carpeta `docs` al repositorio. Para un cambio chico también podés editar directo el HTML dentro de `docs/`, pero se pisa la próxima vez que corras el build.

## Para revisar antes de publicar

- El CV que se descarga desde el sitio (`docs/cv/`) incluye tu teléfono. Si no querés que quede público, reemplazalo por una versión sin teléfono.
- Las pantallas del caso de wong.pe son ilustrativas: conviene reemplazarlas por capturas reales y el logo oficial, y confirmar con el cliente que podés mostrar la marca y las métricas.
- La versión en inglés todavía no está.
