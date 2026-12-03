// Genera el sitio estático bilingüe en /docs (listo para GitHub Pages) y una vista previa en /preview.
// Inglés en la raíz (/), español en /es/. Uso: node build.mjs   (sin dependencias)
import { mkdirSync, writeFileSync, copyFileSync, rmSync, readFileSync } from 'node:fs';
import * as EN from './content.en.mjs';
import * as ES from './content.es.mjs';
import { illusFor } from './illus.mjs';

const OUT = 'docs';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FONTS = 'https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400;500;600;700&family=Hanken+Grotesk:wght@400;500;600;700;800&family=Fragment+Mono&display=swap';

// Textos de interfaz por idioma
const UI = {
  en: {
    ids: { cases: 'cases', leadership: 'leadership', about: 'about', contact: 'contact' },
    nav: ['/cases', '/leadership', '/about', '/contact'], home: 'home', sections: 'Sections', menu: 'Open menu',
    viewCases: 'View cases ↓', contact: 'Contact', kpisAria: 'Highlighted results',
    eCases: '// case studies', eLead: '// leadership', eAbout: '// about', eContact: '// contact',
    exp: 'Experience', edu: 'Education', tools: 'Tools',
    email: 'Email me', copy: 'Copy', copied: 'Copied ✓', cv: 'View CV ↗',
    crumb: '← cases', challenge: 'The challenge', decided: 'What I decided', looks: 'What it looks like', results: 'Results',
    learned: 'What I learned', methodsT: 'Methods and stakeholders', methods: 'Methods', stake: 'Stakeholders',
    next: 'Next case', first: 'Back to the first case', fromTo: (f, t) => `from ${f} to ${t}`, langName: 'English',
  },
  es: {
    ids: { cases: 'casos', leadership: 'liderazgo', about: 'sobre-mi', contact: 'contacto' },
    nav: ['/casos', '/liderazgo', '/sobre-mí', '/contacto'], home: 'inicio', sections: 'Secciones', menu: 'Abrir menú',
    viewCases: 'Ver casos ↓', contact: 'Contacto', kpisAria: 'Resultados destacados',
    eCases: '// casos de estudio', eLead: '// liderazgo', eAbout: '// sobre mí', eContact: '// contacto',
    exp: 'Experiencia', edu: 'Formación', tools: 'Herramientas',
    email: 'Escribime', copy: 'Copiar', copied: 'Copiado ✓', cv: 'Ver CV ↗',
    crumb: '← casos', challenge: 'El desafío', decided: 'Qué decidí', looks: 'Cómo se ve', results: 'Resultados',
    learned: 'Lo que aprendí', methodsT: 'Métodos y stakeholders', methods: 'Métodos', stake: 'Stakeholders',
    next: 'Siguiente caso', first: 'Volver al primer caso', fromTo: (f, t) => `de ${f} a ${t}`, langName: 'Español',
  },
};
const LANGS = { en: { dir: '', data: EN }, es: { dir: 'es/', data: ES } };
const OTHER = { en: 'es', es: 'en' };

function headTags({ title, desc, base, lang, page }) {
  return `<title>${esc(title)}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'es_AR'}">
<meta name="theme-color" content="#0A0C0F">
<link rel="alternate" hreflang="en" href="${base}${page}">
<link rel="alternate" hreflang="es" href="${base}es/${page}">
<link rel="alternate" hreflang="x-default" href="${base}${page}">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${base}assets/site.css">`;
}
const doc = (meta, body) => `<!doctype html>
<html lang="${meta.lang}">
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

// ctx = { lang, base (ruta a la raíz de docs), home (ruta al index del idioma), page (ruta de esta página relativa al idioma) }
function nav(ctx) {
  const t = UI[ctx.lang], data = LANGS[ctx.lang].data, h = ctx.home, o = OTHER[ctx.lang];
  const ids = Object.values(t.ids);
  const switchHref = `${ctx.base}${LANGS[o].dir}${ctx.page}`;
  const cur = `<span aria-current="true">${ctx.lang.toUpperCase()}</span>`;
  const alt = `<a href="${switchHref}" hreflang="${o}" lang="${o}" title="${UI[o].langName}">${o.toUpperCase()}</a>`;
  return `<header class="nav">
  <div class="wrap">
    <a class="brand" href="${h}" aria-label="${esc(data.site.name)}, ${t.home}"><i></i>${esc(data.site.handle)}</a>
    <div class="nav-right">
      <nav class="nav-links" aria-label="${t.sections}">
        ${t.nav.map((l, i) => `<a href="${h}#${ids[i]}">${l}</a>`).join('')}
      </nav>
      <span class="lang">${ctx.lang === 'en' ? cur + alt : alt + cur}</span>
      <button class="menu-btn" type="button" aria-label="${t.menu}" aria-expanded="false"><span></span><span></span></button>
    </div>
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

const tileFor = (t) => ([l, f, to, d]) => `<div class="card tile">
  <p class="l">${esc(l)}</p>
  <p class="v num" aria-label="${esc(t.fromTo(f, to))}"><s>${esc(f)}</s><b data-count>${esc(to)}</b></p>
  <span class="delta">${esc(d)}</span>
</div>`;

const chips = (items) => `<div class="chips">${items.map((i) => `<span class="chip">${esc(i)}</span>`).join('')}</div>`;

function contactBlock(ctx) {
  const t = UI[ctx.lang], { site, home } = LANGS[ctx.lang].data;
  return `<section class="contact" id="${t.ids.contact}">
  <div class="wrap">
    <p class="eyebrow">${t.eContact}</p>
    <h2>${esc(home.contactTitle)} <span>${esc(home.contactAccent)}</span></h2>
    <div class="mail">
      <a class="btn btn-primary" href="mailto:${site.email}">${t.email}</a>
      <code id="mail">${site.email}</code>
      <button class="btn" type="button" data-copy="${site.email}" data-done="${t.copied}" aria-controls="mail">${t.copy}</button>
    </div>
    <div class="btns">
      <a class="btn" href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>
      <a class="btn" href="${ctx.base}${site.cv}" target="_blank" rel="noopener">${t.cv}</a>
    </div>
    <footer class="footer"><span>© ${new Date().getFullYear()} ${esc(site.name)}</span><span>${esc(site.location)}</span></footer>
  </div>
</section>`;
}

function homeBody(ctx) {
  const t = UI[ctx.lang], { home, cases } = LANGS[ctx.lang].data;
  const row = ([p, r, c]) => `<div class="row"><span class="p">${esc(p)}</span><div><b>${esc(r)}</b><span>${esc(c)}</span></div></div>`;
  return `${nav(ctx)}
<main>
<section class="hero">
  <div class="wrap">
    <p class="tag"><i></i>${esc(home.tag)}</p>
    <h1 class="h1">${esc(home.h1)} <span>${esc(home.h1Muted)}</span></h1>
    <div class="hero-sub">
      <p class="lead">${esc(home.lead)}</p>
      <div class="btns"><a class="btn btn-primary" href="#${t.ids.cases}">${t.viewCases}</a><a class="btn" href="#${t.ids.contact}">${t.contact}</a></div>
    </div>
  </div>
</section>
<section class="kpis" aria-label="${t.kpisAria}">
  <div class="wrap">${home.kpis.map(([l, v]) => `<div class="kpi"><span class="label">${esc(l)}</span><b data-count>${esc(v)}</b></div>`).join('')}</div>
</section>
<section class="block" id="${t.ids.cases}">
  <div class="wrap">
    <div class="block-head"><div><p class="eyebrow">${t.eCases}</p><h2 class="h2">${esc(home.casesTitle)}</h2></div><p>${esc(home.casesLead)}</p></div>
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
<section class="block" id="${t.ids.leadership}">
  <div class="wrap">
    <div class="block-head"><div><p class="eyebrow">${t.eLead}</p><h2 class="h2">${esc(home.pillarsTitle)}</h2></div></div>
    <div class="pillars">${home.pillars.map(([ti, d, v, c]) => `<div class="card pillar"><h3 class="h4">${esc(ti)}</h3><p>${esc(d)}</p><span></span><div class="foot"><b class="num" data-count>${esc(v)}</b><span class="small muted">${esc(c)}</span></div></div>`).join('')}</div>
  </div>
</section>
<section class="block" id="${t.ids.about}">
  <div class="wrap about">
    <div class="about-text"><p class="eyebrow">${t.eAbout}</p><h2 class="h2">${esc(home.aboutTitle)}</h2>${home.about.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    <div class="timeline">
      <div class="rows"><p class="label">${t.exp}</p>${home.experience.map(row).join('')}</div>
      <div class="rows"><p class="label">${t.edu}</p>${home.education.map(row).join('')}</div>
      <div class="rows"><p class="label">${t.tools}</p>${chips(home.tools)}</div>
    </div>
  </div>
</section>
</main>
${contactBlock(ctx)}`;
}

function caseBody(ctx, c, i) {
  const t = UI[ctx.lang], { cases } = LANGS[ctx.lang].data, ILLUS = illusFor(ctx.lang), tile = tileFor(t);
  const nextC = cases[(i + 1) % cases.length];
  let n = 0;
  const sec = (title, inner) => `<section class="sec"><div class="sec-head"><p class="eyebrow">// 0${++n}</p><h2 class="h3">${esc(title)}</h2></div><div class="sec-body">${inner}</div></section>`;
  const band = c.illus === 'shop' ? ILLUS.shop() : '';
  const parts = [
    sec(t.challenge, `<p class="prose">${esc(c.challenge)}</p>`),
    sec(t.decided, c.decisions.map(([ti, d], k) => `<div class="card decision"><span class="n">0${k + 1}</span><div><h3 class="h4">${esc(ti)}</h3><p>${esc(d)}</p></div></div>`).join('')),
  ];
  if (c.illus && c.illus !== 'shop') parts.push(sec(c.illusTitle || t.looks, ILLUS[c.illus]()));
  parts.push(sec(t.results, `<div class="results${c.side.length ? '' : ' single'}">${chart(c.chart, c.id)}${c.side.length ? `<div class="side">${c.side.map(tile).join('')}</div>` : ''}</div>${c.note ? `<p class="small muted">${esc(c.note)}</p>` : ''}`));
  parts.push(sec(t.learned, `<div class="quote">${c.learn.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`));
  parts.push(sec(t.methodsT, `<p class="label">${t.methods}</p>${chips(c.methods)}<p class="label" style="margin-top:8px">${t.stake}</p>${chips(c.stakeholders)}`));
  return `${nav(ctx)}
<main>
<section class="case-head">
  <div class="wrap">
    <p class="crumb"><a href="${ctx.home}#${t.ids.cases}">${t.crumb}</a> &nbsp;/&nbsp; ${c.id} · ${esc(c.tag.split(' · ')[0].toLowerCase())}</p>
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
<div class="wrap next"><a href="${nextC.slug}.html"><span><span class="label">${i === cases.length - 1 ? t.first : t.next}</span><span class="h3" style="display:block">${nextC.id} · ${esc(nextC.title)}</span></span><span aria-hidden="true">→</span></a></div>
</main>
${contactBlock(ctx)}`;
}

// ---------- Escritura ----------
rmSync(OUT, { recursive: true, force: true });
for (const p of ['assets', 'casos', 'cv', 'es/casos']) mkdirSync(`${OUT}/${p}`, { recursive: true });
writeFileSync(`${OUT}/assets/site.css`, readFileSync('src/site.css', 'utf8') + '\n' + readFileSync('src/screens.css', 'utf8'));
copyFileSync('src/site.js', `${OUT}/assets/site.js`);
copyFileSync('src/productos.jpg', `${OUT}/assets/productos.jpg`);
copyFileSync('src/cv.pdf', `${OUT}/${ES.site.cv}`);
copyFileSync('src/cv-en.pdf', `${OUT}/${EN.site.cv}`);
writeFileSync(`${OUT}/assets/favicon.svg`, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#0A0C0F"/><rect x="11" y="11" width="10" height="10" fill="#B8F24A"/></svg>');
writeFileSync(`${OUT}/.nojekyll`, '');

const pages = [];
for (const lang of ['en', 'es']) {
  const { dir, data } = LANGS[lang];
  const depth = dir ? '../' : '';
  const homeCtx = { lang, base: depth, home: 'index.html', page: 'index.html' };
  const meta = { title: data.site.name, desc: data.site.description, base: depth, lang, page: 'index.html' };
  writeFileSync(`${OUT}/${dir}index.html`, doc(meta, homeBody(homeCtx)));
  pages.push(`${dir}index.html`);
  data.cases.forEach((c, i) => {
    const page = `casos/${c.slug}.html`;
    const ctx = { lang, base: depth + '../', home: '../index.html', page };
    writeFileSync(`${OUT}/${dir}${page}`, doc({ title: `${c.short} · ${data.site.name}`, desc: `${c.title}. ${c.sub}.`, base: ctx.base, lang, page }, caseBody(ctx, c, i)));
    pages.push(`${dir}${page}`);
  });
}

// Vista previa (artifact): la home en inglés sin el esqueleto <html>, que la plataforma agrega al publicar.
mkdirSync('preview', { recursive: true });
const pCtx = { lang: 'en', base: '', home: 'index.html', page: 'index.html' };
writeFileSync('preview/index.html', `${headTags({ title: EN.site.name, desc: EN.site.description, base: '', lang: 'en', page: 'index.html' })}\n${homeBody(pCtx)}\n<script src="assets/site.js"></script>\n`);
console.log(`OK: ${pages.length} páginas →`, pages.join(', '));
