// Genera el sitio estático en /docs (listo para GitHub Pages) y una variante de vista previa en /preview.
// Uso: node build.mjs   (sin dependencias)
import { mkdirSync, writeFileSync, copyFileSync, rmSync, readFileSync } from 'node:fs';
import { site, home, cases } from './content.mjs';
import { ILLUS } from './illus.mjs';

const OUT = 'docs';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FONTS = 'https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400;500;600;700&family=Hanken+Grotesk:wght@400;500;600;700;800&family=Fragment+Mono&display=swap';

function headTags({ title, desc, base }) {
  return `<title>${esc(title)}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0A0C0F">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${base}assets/site.css">`;
}
const doc = (meta, body) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${headTags(meta)}
</head>
<body>
${body}
<script src="${meta.base}assets/site.js"></script>
</body>
</html>
`;

function nav(base) {
  const h = `${base}index.html`;
  return `<header class="nav">
  <div class="wrap">
    <a class="brand" href="${h}" aria-label="${esc(site.name)}, inicio"><i></i>${esc(site.handle)}</a>
    <nav class="nav-links" aria-label="Secciones">
      <a href="${h}#casos">/casos</a><a href="${h}#liderazgo">/liderazgo</a><a href="${h}#sobre-mi">/sobre-mí</a><a href="${h}#contacto">/contacto</a>
    </nav>
    <button class="menu-btn" type="button" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span></button>
  </div>
</header>`;
}

function spark(vals) {
  const mn = Math.min(...vals), mx = Math.max(...vals);
  const pts = vals.map((v, i) => [6 + (i * 128) / 3, 38 - ((v - mn) / (mx - mn)) * 32]);
  const d = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
  const [lx, ly] = pts[3];
  return `<svg class="spark" viewBox="0 0 140 44" aria-hidden="true"><path d="${d}"/><circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="4"/></svg>`;
}

function chart(c, id) {
  const xs = [40, 170, 300, 420];
  const ys = c.values.map((v) => 250 - (v / c.yMax) * 210);
  const P = xs.map((x, i) => `${x} ${ys[i].toFixed(1)}`).join(' L');
  const label = `${c.title}: ` + c.labels.map((l, i) => `${l} ${c.fmt[i]}`).join(', ');
  return `<div class="card chart-card">
  <p class="label">${esc(c.title)}</p>
  <svg class="chart" viewBox="0 0 460 290" role="img" aria-label="${esc(label)}">
    <defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.28"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></linearGradient></defs>
    ${[40, 110, 180, 250].map((y) => `<line class="grid" x1="20" y1="${y}" x2="440" y2="${y}"/>`).join('')}
    <path d="M${P} L420 250 L40 250 Z" fill="url(#g${id})"/>
    <path class="line" d="M${P}"/>
    ${[0, 1, 2].map((i) => `<circle class="dot" cx="${xs[i]}" cy="${ys[i].toFixed(1)}" r="5"/>`).join('')}
    <circle class="end" cx="420" cy="${ys[3].toFixed(1)}" r="6"/>
    ${xs.map((x, i) => `<text class="v${i === 3 ? ' last' : ''}" x="${x}" y="${(ys[i] - 14).toFixed(1)}" text-anchor="middle">${esc(c.fmt[i])}</text>`).join('')}
    ${xs.map((x, i) => `<text class="x" x="${x}" y="280" text-anchor="middle">${esc(c.labels[i].toUpperCase())}</text>`).join('')}
  </svg>
</div>`;
}

const tile = ([l, f, t, d]) => `<div class="card tile">
  <p class="l">${esc(l)}</p>
  <p class="v num" aria-label="de ${esc(f)} a ${esc(t)}"><s>${esc(f)}</s><b data-count>${esc(t)}</b></p>
  <span class="delta">${esc(d)}</span>
</div>`;

const chips = (items) => `<div class="chips">${items.map((i) => `<span class="chip">${esc(i)}</span>`).join('')}</div>`;

// ---------- Páginas ----------
function contactBlock(base) {
  return `<section class="contact" id="contacto">
  <div class="wrap">
    <p class="eyebrow">// contacto</p>
    <h2>${esc(home.contactTitle)} <span>${esc(home.contactAccent)}</span></h2>
    <div class="mail">
      <a class="btn btn-primary" href="mailto:${site.email}">Escribime</a>
      <code id="mail">${site.email}</code>
      <button class="btn" type="button" data-copy="${site.email}" aria-controls="mail">Copiar</button>
    </div>
    <div class="btns">
      <a class="btn" href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>
      <a class="btn" href="${base}${site.cv}" target="_blank" rel="noopener">Ver CV ↗</a>
    </div>
    <footer class="footer"><span>© ${new Date().getFullYear()} ${esc(site.name)}</span><span>${esc(site.location)}</span></footer>
  </div>
</section>`;
}

function homeBody() {
  const base = '';
  return `${nav(base)}
<main>
<section class="hero">
  <div class="wrap">
    <p class="tag"><i></i>${esc(home.tag)}</p>
    <h1 class="h1">${esc(home.h1)} <span>${esc(home.h1Muted)}</span></h1>
    <div class="hero-sub">
      <p class="lead">${esc(home.lead)}</p>
      <div class="btns"><a class="btn btn-primary" href="#casos">Ver casos ↓</a><a class="btn" href="#contacto">Contacto</a></div>
    </div>
  </div>
</section>
<section class="kpis" aria-label="Resultados destacados">
  <div class="wrap">${home.kpis.map(([l, v]) => `<div class="kpi"><span class="label">${esc(l)}</span><b data-count>${esc(v)}</b></div>`).join('')}</div>
</section>
<section class="block" id="casos">
  <div class="wrap">
    <div class="block-head"><div><p class="eyebrow">// casos de estudio</p><h2 class="h2">${esc(home.casesTitle)}</h2></div><p>${esc(home.casesLead)}</p></div>
    <div class="case-list">
      ${cases.map((c) => `<a class="case-row" href="casos/${c.slug}.html">
        <span class="idx">${c.id}</span>
        <span class="txt"><span class="tg">${esc(c.tag)}</span><span class="t">${esc(c.title)}</span><span class="m">${esc(c.meta)}</span></span>
        ${spark(c.spark)}
        <span class="val"><b class="num" data-count>${esc(c.value)}</b><span>${esc(c.caption)}</span></span>
        <span class="arrow" aria-hidden="true">→</span>
      </a>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="block" id="liderazgo">
  <div class="wrap">
    <div class="block-head"><div><p class="eyebrow">// liderazgo</p><h2 class="h2">${esc(home.pillarsTitle)}</h2></div></div>
    <div class="pillars">${home.pillars.map(([t, d, v, c]) => `<div class="card pillar"><h3 class="h4">${esc(t)}</h3><p>${esc(d)}</p><span></span><div class="foot"><b class="num" data-count>${esc(v)}</b><span class="small muted">${esc(c)}</span></div></div>`).join('')}</div>
  </div>
</section>
<section class="block" id="sobre-mi">
  <div class="wrap about">
    <div class="about-text"><p class="eyebrow">// sobre mí</p><h2 class="h2">${esc(home.aboutTitle)}</h2>${home.about.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    <div class="timeline">
      <div class="rows"><p class="label">Experiencia</p>${home.experience.map(([p, r, c]) => `<div class="row"><span class="p">${esc(p)}</span><div><b>${esc(r)}</b><span>${esc(c)}</span></div></div>`).join('')}</div>
      <div class="rows"><p class="label">Formación</p>${home.education.map(([p, r, c]) => `<div class="row"><span class="p">${esc(p)}</span><div><b>${esc(r)}</b><span>${esc(c)}</span></div></div>`).join('')}</div>
      <div class="rows"><p class="label">Herramientas</p>${chips(home.tools)}</div>
    </div>
  </div>
</section>
</main>
${contactBlock(base)}`;
}

function caseBody(c, i) {
  const base = '../';
  const nextC = cases[(i + 1) % cases.length];
  let n = 0;
  const sec = (title, inner) => `<section class="sec"><div class="sec-head"><p class="eyebrow">// 0${++n}</p><h2 class="h3">${esc(title)}</h2></div><div class="sec-body">${inner}</div></section>`;
  const band = c.illus === 'shop' ? ILLUS.shop() : '';
  const parts = [
    sec('El desafío', `<p class="prose">${esc(c.challenge)}</p>`),
    sec('Qué decidí', c.decisions.map(([t, d], k) => `<div class="card decision"><span class="n">0${k + 1}</span><div><h3 class="h4">${esc(t)}</h3><p>${esc(d)}</p></div></div>`).join('')),
  ];
  if (c.illus && c.illus !== 'shop') parts.push(sec(c.illusTitle || 'Cómo se ve', ILLUS[c.illus]()));
  parts.push(sec('Resultados', `<div class="results${c.side.length ? '' : ' single'}">${chart(c.chart, c.id)}${c.side.length ? `<div class="side">${c.side.map(tile).join('')}</div>` : ''}</div>${c.note ? `<p class="small muted">${esc(c.note)}</p>` : ''}`));
  parts.push(sec('Lo que aprendí', `<div class="quote">${c.learn.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`));
  parts.push(sec('Métodos y stakeholders', `<p class="label">Métodos</p>${chips(c.methods)}<p class="label" style="margin-top:8px">Stakeholders</p>${chips(c.stakeholders)}`));
  return `${nav(base)}
<main>
<section class="case-head">
  <div class="wrap">
    <p class="crumb"><a href="../index.html#casos">← casos</a> &nbsp;/&nbsp; ${c.id} · ${esc(c.tag.split(' · ')[0].toLowerCase())}</p>
    <h1 class="case-title">${esc(c.title)}</h1>
    <p class="lead">${esc(c.sub)}</p>
    <div class="facts">${c.facts.map(([l, v]) => `<div><span class="label">${esc(l)}</span><span>${esc(v)}</span></div>`).join('')}</div>
  </div>
</section>
<div class="wrap"><div class="tiles">${c.tiles.map(tile).join('')}</div></div>
${band}
<div class="wrap">
${parts.join('\n')}
</div>
<div class="wrap next"><a href="${nextC.slug}.html"><span><span class="label">${i === cases.length - 1 ? 'Volver al primer caso' : 'Siguiente caso'}</span><span class="h3" style="display:block">${nextC.id} · ${esc(nextC.title)}</span></span><span aria-hidden="true">→</span></a></div>
</main>
${contactBlock(base)}`;
}

// ---------- Escritura ----------
rmSync(OUT, { recursive: true, force: true });
mkdirSync(`${OUT}/assets`, { recursive: true });
mkdirSync(`${OUT}/casos`, { recursive: true });
mkdirSync(`${OUT}/cv`, { recursive: true });
writeFileSync(`${OUT}/assets/site.css`, readFileSync('src/site.css', 'utf8') + '\n' + readFileSync('src/screens.css', 'utf8'));
copyFileSync('src/site.js', `${OUT}/assets/site.js`);
copyFileSync('src/productos.jpg', `${OUT}/assets/productos.jpg`);
copyFileSync('src/cv.pdf', `${OUT}/${site.cv}`);
writeFileSync(`${OUT}/assets/favicon.svg`, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#0A0C0F"/><rect x="11" y="11" width="10" height="10" fill="#B8F24A"/></svg>');
writeFileSync(`${OUT}/.nojekyll`, '');

const homeMeta = { title: site.name, desc: site.description, base: '' };
writeFileSync(`${OUT}/index.html`, doc(homeMeta, homeBody()));
cases.forEach((c, i) => {
  writeFileSync(`${OUT}/casos/${c.slug}.html`, doc({ title: `${c.short} · ${site.name}`, desc: `${c.title}. ${c.sub}.`, base: '../' }, caseBody(c, i)));
});

// Vista previa (artifact): la página principal sin el esqueleto <html>, que la plataforma agrega al publicar.
mkdirSync('preview', { recursive: true });
writeFileSync('preview/index.html', `${headTags(homeMeta)}\n${homeBody()}\n<script src="assets/site.js"></script>\n`);
console.log(`OK: ${OUT}/index.html + ${cases.length} casos`);
