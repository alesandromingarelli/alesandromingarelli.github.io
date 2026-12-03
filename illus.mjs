// Pantallas ilustrativas de cada caso, en inglés y español. Todas usan los mismos componentes:
// .fig (pantalla + epígrafe numerado), .mock (ventana de app en claro) y .phone (mobile).
// Las pantallas de productos peruanos (aduana y wong.pe) mantienen la interfaz en español en ambas versiones.

let LANG = 'es';
const x = (es, en) => (LANG === 'en' ? en : es);

const fig = (n, title, text, inner, wide = false) => `<figure class="fig" data-reveal>
  <div class="fig-media${wide ? ' scroll-x' : ''}">${inner}</div>
  <figcaption><span class="cap">${n} · ${title}</span><span>${text}</span></figcaption>
</figure>`;
const mock = (title, inner, cls = '') => `<div class="mock paper ${cls}"><div class="mock-bar" aria-hidden="true"><i></i><i></i><i></i><span>${title}</span></div>${inner}</div>`;
const note = (t) => `<p class="illus-note">${t}</p>`;

// ---------- 01 · DesignOps ----------
function flow() {
  return `<div class="card flow" role="img" aria-label="${x('Proceso antes y después del intake único', 'Process before and after the single intake')}">
  <div class="flow-row"><span class="label">${x('Antes', 'Before')}</span>
    <div class="flow-steps"><span class="step bad">${x('Pedido por chat', 'Request over chat')}</span><span class="arrow-s">→</span><span class="step bad">${x('Diseño sin discovery', 'Design without discovery')}</span><span class="arrow-s">→</span><span class="step bad">Handoff</span><span class="arrow-s">→</span><span class="step bad">${x('35% de retrabajo ↺', '35% rework ↺')}</span></div>
  </div>
  <div class="flow-row"><span class="label">${x('Después', 'After')}</span>
    <div class="flow-steps"><span class="step good">${x('Intake único', 'Single intake')}</span><span class="arrow-s">→</span><span class="step good">${x('Triage semanal con PMs', 'Weekly triage with PMs')}</span><span class="arrow-s">↓</span></div>
    <div class="lanes">
      <span class="step"><span>${x('Ajuste menor', 'Small tweak')}</span><em>${x('carril rápido · menos de 4 h', 'fast lane · under 4 h')}</em></span>
      <span class="step"><span>${x('Experimento rápido', 'Quick experiment')}</span><em>${x('nivel 1', 'level 1')}</em></span>
      <span class="step"><span>${x('Feature estándar', 'Standard feature')}</span><em>${x('nivel 2 · discovery mínimo', 'level 2 · minimum discovery')}</em></span>
      <span class="step"><span>${x('Producto nuevo', 'New product')}</span><em>${x('nivel 3 · discovery completo', 'level 3 · full discovery')}</em></span>
    </div>
    <div class="flow-steps"><span class="arrow-s">→</span><span class="step good">Design critique</span><span class="arrow-s">→</span><span class="step good">${x('Handoff con plantilla', 'Templated handoff')}</span><span class="arrow-s">→</span><span class="step good">${x('11% de retrabajo', '11% rework')}</span></div>
  </div>
</div>`;
}
function kanban() {
  const LV = { R: [x('Rápido', 'Fast'), 'lv-r'], N1: ['L1', 'lv-1'], N2: ['L2', 'lv-2'], N3: ['L3', 'lv-3'] };
  if (LANG === 'es') { LV.N1[0] = 'N1'; LV.N2[0] = 'N2'; LV.N3[0] = 'N3'; }
  const nw = x('nuevo', 'new');
  const cols = [
    ['Intake', [[x('Ajuste de copy en login', 'Login copy tweak'), 'R', 'UI', '1 d'], [x('Exportar conciliación a Excel', 'Export reconciliation to Excel'), 'N2', '', nw], [x('Nuevo portal de clientes', 'New client portal'), 'N3', '', nw]]],
    ['Triage', [[x('Filtros de auditoría', 'Audit filters'), 'N2', 'S2', '2 d'], [x('Alertas de vencimiento', 'Deadline alerts'), 'N1', 'M1', '1 d']]],
    [x('En diseño', 'In design'), [[x('Panel de declaraciones', 'Filings dashboard'), 'N3', 'S1', '6 d'], [x('Onboarding de clientes', 'Client onboarding'), 'N2', 'M2', '4 d'], [x('Permisos por cliente', 'Client permissions'), 'N2', 'S2', '3 d']]],
    ['Critique', [[x('Reporte de impuestos', 'Tax report'), 'N2', 'M1', '5 d'], [x('Búsqueda global', 'Global search'), 'N1', 'U2', '2 d']]],
    ['Handoff', [[x('Firma digital', 'Digital signature'), 'N2', 'S1', '8 d'], [x('Estados vacíos', 'Empty states'), 'R', 'U1', '1 d']]],
  ];
  return mock(x('Tablero de capacidad · sprint actual', 'Capacity board · current sprint'), `<div class="kb-head"><span><b>${x('Capacidad del equipo', 'Team capacity')}</b> · ${x('77% asignada', '77% allocated')}</span><span class="kb-legend">${Object.values(LV).map(([t, c]) => `<span class="lv ${c}">${t}</span>`).join('')}</span></div>
  <div class="kb">${cols.map(([name, cards]) => `<div class="kb-col"><p class="kb-name">${name}<span>${cards.length}</span></p>${cards.map(([t, l, a, d]) => `<div class="kb-card"><p>${t}</p><div><span class="lv ${LV[l][1]}">${LV[l][0]}</span>${a ? `<span class="av">${a}</span>` : ''}<small>${d}</small></div></div>`).join('')}</div>`).join('')}</div>`, 'kb-mock');
}
function health() {
  const people = [['Product Designer Sr 1', 85], ['Product Designer Sr 2', 78], ['Product Designer Mid 1', 90], ['Product Designer Mid 2', 72], ['UI Designer 1', 80], ['UI Designer 2', 76], ['UX Researcher', 64], ['Design System Specialist', 70]];
  return mock(x('Salud del equipo', 'Team health'), `<div class="hl-grid">
    <div class="hl-kpis"><div><small>${x('Ciclo promedio', 'Average cycle')}</small><b data-count>${x('9 días', '9 days')}</b></div><div><small>${x('Retrabajo', 'Rework')}</small><b data-count>11%</b></div><div><small>${x('CSAT de los PMs', 'PM CSAT')}</small><b data-count>${x('4,7 / 5', '4.7 / 5')}</b></div></div>
    <div class="hl-load"><p class="hl-t">${x('Carga por persona', 'Load per person')} <span>${x('umbral 85%', '85% threshold')}</span></p>
      <div class="bars">${people.map(([n, v]) => `<div class="bar-row"><span>${n}</span><span class="bar${v >= 85 ? ' hot' : ''}" style="--w:${v}%"><i></i></span><b>${v}%</b></div>`).join('')}<span class="thr"></span></div>
    </div>
  </div>`);
}

// ---------- 02 · IA ----------
function matrix() {
  const stages = [x('Arquitectura', 'Architecture'), 'Wireframes', 'Research', x('Assets y copy', 'Assets & copy'), x('UI final', 'Final UI')];
  const rows = [['Relume', [1, 1, 0, 0, 0]], ['Figma AI', [0, 1, 0, 1, 0]], ['Adobe Firefly', [0, 0, 0, 1, 0]], ['Claude / ChatGPT', [0, 0, 1, 1, 0]], [x('Tokens del design system', 'Design system tokens'), [0, 0, 0, 0, 2]]];
  const used = x('se usa en', 'used in');
  return `<div class="card">
  <p class="label" style="margin-bottom:20px">${x('Stack de IA aprobado, por etapa del flujo', 'Approved AI stack, by workflow stage')}</p>
  <div class="matrix-wrap"><table class="matrix">
    <thead><tr><th scope="col">${x('Herramienta', 'Tool')}</th>${stages.map((s) => `<th scope="col">${s}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([n, m]) => `<tr><td>${n}</td>${m.map((v, i) => `<td>${v === 1 ? `<span class="on" aria-label="${used} ${stages[i]}"></span>` : v === 2 ? `<span class="ring" aria-label="${used} ${stages[i]}"></span>` : '<span aria-hidden="true">—</span>'}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>
  <p class="small muted" style="margin-top:16px">${x('La UI final se construye sobre los tokens del design system: la IA queda en las etapas tempranas.', 'Final UI is built on the design system tokens; AI stays in the early stages.')}</p>
</div>`;
}
function sitemap() {
  const wf = (k) => {
    const L = [
      '<i class="w-h"></i><i class="w-b" style="height:34px"></i><i class="w-l"></i><i class="w-l s"></i><i class="w-btn"></i>',
      '<i class="w-h"></i><div class="w-2"><i class="w-b"></i><i class="w-b"></i></div><i class="w-l"></i><i class="w-btn"></i>',
      '<i class="w-h"></i><i class="w-l"></i><i class="w-in"></i><i class="w-in"></i><i class="w-in"></i><i class="w-btn"></i>',
      '<div class="w-side"><i class="w-nav"></i><div><i class="w-h"></i><i class="w-b" style="height:40px"></i><i class="w-l s"></i></div></div>',
      '<i class="w-h"></i><i class="w-steps"></i><i class="w-in"></i><i class="w-in"></i><i class="w-btn"></i>',
    ];
    return `<div class="wf${k === 2 ? ' pick' : ''}">${L[k]}<span>V${k + 1}${k === 2 ? x(' · a test', ' · to test') : ''}</span></div>`;
  };
  return mock(x('Sitemap y variantes · portal de declaraciones', 'Sitemap and variants · filings portal'), `<div class="sm-grid">
    <div class="tree"><p class="hl-t">${x('Sitemap generado', 'Generated sitemap')}</p>
      <ul><li><span>${x('Inicio', 'Home')}</span><ul>
        <li><span>${x('Declaraciones', 'Filings')}</span><ul><li><span class="hit">${x('Nueva declaración', 'New filing')}</span></li><li><span>${x('Historial', 'History')}</span></li></ul></li>
        <li><span>${x('Clientes', 'Clients')}</span><ul><li><span>${x('Alta de cliente', 'Add client')}</span></li><li><span>${x('Permisos', 'Permissions')}</span></li></ul></li>
        <li><span>${x('Reportes', 'Reports')}</span><ul><li><span>${x('Exportar', 'Export')}</span></li></ul></li>
      </ul></li></ul>
    </div>
    <div><p class="hl-t">${x('5 variantes de «Nueva declaración»', '5 variants of “New filing”')}</p><div class="wfs">${[0, 1, 2, 3, 4].map(wf).join('')}</div></div>
  </div>`);
}
function prompt() {
  const lines = LANG === 'en'
    ? [['Role', 'Senior researcher on B2B tax products.'], ['Context', '{domain glossary} + study goal.'], ['Input', 'Anonymized transcripts, 8 max.'], ['Task', 'Group findings by theme, with a verbatim quote and frequency.'], ['Format', 'Table: theme · evidence · number of mentions.']]
    : [['Rol', 'Researcher senior en productos B2B fiscales.'], ['Contexto', '{glosario del dominio} + objetivo del estudio.'], ['Input', 'Transcripciones anonimizadas, máximo 8.'], ['Tarea', 'Agrupar hallazgos por tema, con cita textual y frecuencia.'], ['Formato', 'Tabla: tema · evidencia · cantidad de menciones.']];
  return `<div class="card" style="display:grid;gap:16px">
  <div class="prompt-head"><h3 class="h4">${x('Plantilla · Síntesis de entrevistas', 'Template · Interview synthesis')}</h3><span class="delta">${x('Validada', 'Validated')}</span></div>
  <div class="code typing">${lines.map(([k, v]) => `<span><b>${k}:</b> ${v}</span>`).join('')}</div>
  <p class="small muted">${x('El output pasa por revisión de UX writing antes de usarse.', 'The output goes through a UX writing review before it is used.')}</p>
</div>`;
}
function synthesis() {
  const R = LANG === 'en'
    ? [['Report exports', '“I spend more time building the spreadsheet than analyzing it.”', 6], ['Deadline alerts', '“I find out about the deadline when it’s already too late.”', 5], ['Client permissions', '“Every time, I have to ask someone to give me access.”', 3], ['Finding filings', '“If I don’t know the number, I can’t find the filing.”', 3]]
    : [['Exportación de reportes', '“Paso más tiempo armando el Excel que analizando.”', 6], ['Alertas de vencimiento', '“Me entero del vencimiento cuando ya es tarde.”', 5], ['Permisos por cliente', '“Cada vez tengo que pedirle a alguien que me dé acceso.”', 3], ['Búsqueda de declaraciones', '“Si no sé el número, no encuentro la declaración.”', 3]];
  return mock(x('Síntesis · ronda de 8 entrevistas', 'Synthesis · round of 8 interviews'), `<table class="syn"><thead><tr><th>${x('Tema', 'Theme')}</th><th>${x('Evidencia', 'Evidence')}</th><th>${x('Menciones', 'Mentions')}</th></tr></thead><tbody>${R.map(([t, q, n]) => `<tr><td><b>${t}</b></td><td>${q}</td><td><span class="bar" style="--w:${(n / 8) * 100}%"><i></i></span><small>${n} ${x('de', 'of')} 8</small></td></tr>`).join('')}</tbody></table>
  <p class="syn-foot"><span class="badge b-ok">${x('Revisado por research', 'Reviewed by research')}</span> ${x('Generado con la plantilla validada · editado antes de compartir', 'Generated with the validated template · edited before sharing')}</p>`);
}

// ---------- 03 · Design system ----------
const SW = (n, c, ring) => `<div><i style="background:${c}${ring ? ';box-shadow:inset 0 0 0 1px #D1D5DB' : ''}"></i><span>${n}</span><span class="hex">${c}</span></div>`;
const PR = (s) => (LANG === 'en' ? s.replace('S/ ', '$') : s);
function tokens() {
  return `<div class="paper ds">
  <div class="ds-grid">
    <div class="ds-cell c2"><p class="lab">${x('Color · marca', 'Color · brand')}</p><div class="sw">${SW('primary', '#3B5BDB')}${SW('primary-strong', '#2F4AC0')}${SW('primary-soft', '#E7ECFD', 1)}</div></div>
    <div class="ds-cell c2"><p class="lab">${x('Color · neutros', 'Color · neutrals')}</p><div class="sw">${SW('text', '#111827')}${SW('text-muted', '#4B5563')}${SW('border', '#E5E7EB', 1)}${SW('surface', '#F9FAFB', 1)}</div></div>
    <div class="ds-cell c4"><p class="lab">${x('Color · estados', 'Color · states')}</p><div class="sw">${SW('success', '#16A34A')}${SW('warning', '#D97706')}${SW('error', '#DC2626')}${SW('info', '#2563EB')}</div></div>
    <div class="ds-cell c2"><p class="lab">${x('Tipografía', 'Typography')}</p><div class="ds-type">
      <div><span style="font:700 32px/1.1 var(--f-body)">Display</span><span class="tok">display · 32/36 · bold</span></div>
      <div><span style="font:600 20px/1.2 var(--f-body)">Heading</span><span class="tok">heading · 20/24 · semibold</span></div>
      <div><span style="font:400 16px/1.4 var(--f-body)">Body</span><span class="tok">body · 16/24 · regular</span></div>
      <div><span style="font:400 12px/1.3 var(--f-body)">Caption</span><span class="tok">caption · 12/16 · regular</span></div>
    </div></div>
    <div class="ds-cell"><p class="lab">${x('Espaciado', 'Spacing')}</p><div class="ds-space">${[4, 8, 12, 16, 24, 32, 48].map((s) => `<div><i style="width:${s * 2.5}px"></i><span class="tok">space/${s}</span></div>`).join('')}</div></div>
    <div class="ds-cell"><p class="lab">${x('Radios', 'Radii')}</p><div class="ds-rad">${[['4', 4], ['8', 8], ['12', 12], ['pill', 999]].map(([n, r]) => `<div><i style="border-radius:${r}px"></i><span class="tok">radius/${n}</span></div>`).join('')}</div></div>
    <div class="ds-cell c4"><p class="lab">${x('Elevación', 'Elevation')}</p><div class="ds-elev">${[['sm', '0 1px 2px rgb(17 24 39 / .08)'], ['md', '0 4px 12px rgb(17 24 39 / .10)'], ['lg', '0 16px 32px rgb(17 24 39 / .14)']].map(([n, s]) => `<div style="box-shadow:${s}"><span class="tok">shadow/${n}</span></div>`).join('')}</div></div>
  </div>
</div>`;
}
function components() {
  const it = x('interactivo', 'interactive');
  return `<div class="paper ds">
  <div class="ds-grid c3">
    <div class="ds-cell"><p class="lab">${x('Botones', 'Buttons')}</p>
      <div class="row-w"><span class="pbtn p">${x('Agregar', 'Add')}</span><span class="pbtn s">${x('Ver detalle', 'View details')}</span></div>
      <div class="row-w"><span class="pbtn g">${x('Cancelar', 'Cancel')}</span><span class="pbtn d">${x('Sin stock', 'Out of stock')}</span></div>
      <div class="row-w al"><span class="pbtn p sm">sm</span><span class="pbtn p">md</span><span class="pbtn p lg">lg</span></div>
    </div>
    <div class="ds-cell"><p class="lab">${x('Campos', 'Fields')}</p>
      <div class="inp">${x('Buscar productos', 'Search products')}</div>
      <div class="inp focus">${x('Leche ent', 'Whole mi')}</div>
      <div><div class="inp err">${x('correo@', 'email@')}</div><p class="inp-help">${x('Ingresá un correo válido', 'Enter a valid email')}</p></div>
      <div class="inp dis">${x('Deshabilitado', 'Disabled')}</div>
    </div>
    <div class="ds-cell"><p class="lab">${x('Selección', 'Selection')} <em>${it}</em></p>
      <label class="ck"><input type="checkbox" checked> ${x('Recibir ofertas', 'Get offers')}</label>
      <label class="ck"><input type="checkbox"> ${x('Guardar dirección', 'Save address')}</label>
      <label class="ck"><input type="radio" name="ds-r" checked> ${x('Envío a domicilio', 'Home delivery')}</label>
      <label class="ck"><input type="radio" name="ds-r"> ${x('Retiro en tienda', 'Store pickup')}</label>
      <label class="tg"><input type="checkbox" checked><span></span> ${x('Notificaciones', 'Notifications')}</label>
    </div>
    <div class="ds-cell"><p class="lab">${x('Badges y tags', 'Badges and tags')}</p>
      <div class="row-w"><span class="badge b-info">${x('Nuevo', 'New')}</span><span class="badge b-sale">−20%</span><span class="badge b-ok">${x('Envío gratis', 'Free shipping')}</span><span class="badge b-mute">${x('Agotado', 'Sold out')}</span></div>
      <div class="row-w"><span class="tag2">${x('Lácteos', 'Dairy')} ✕</span><span class="tag2">${x('Sin lactosa', 'Lactose-free')} ✕</span></div>
    </div>
    <div class="ds-cell"><p class="lab">Tabs <em>${it}</em></p>
      <div class="tabs" role="tablist"><button role="tab" class="on" aria-selected="true">${x('Descripción', 'Description')}</button><button role="tab" aria-selected="false">${x('Detalles', 'Details')}</button><button role="tab" aria-selected="false">${x('Opiniones', 'Reviews')}</button></div>
      <p class="crumbs">${x('Inicio › Lácteos y huevos › Yogurt', 'Home › Dairy & eggs › Yogurt')}</p>
      <div class="pager"><span>‹</span><span class="on">1</span><span>2</span><span>3</span><span>…</span><span>12</span><span>›</span></div>
    </div>
    <div class="ds-cell"><p class="lab">${x('Alertas', 'Alerts')}</p>
      <div class="alert a-info">${x('Tu pedido llega hoy entre 4 y 6 p. m.', 'Your order arrives today between 4 and 6 p.m.')}</div>
      <div class="alert a-warn">${x('Quedan 2 unidades.', 'Only 2 left.')}</div>
      <div class="alert a-err">${x('No pudimos procesar el pago.', 'We couldn’t process the payment.')}</div>
    </div>
    <div class="ds-cell"><p class="lab">${x('Cantidad y valoración', 'Quantity and rating')}</p>
      <div class="row-w al"><span class="qty"><span>−</span><b>2</b><span>+</span></span><span class="stars" aria-label="${x('4,2 de 5', '4.2 out of 5')}">★★★★<s>★</s> <small>${x('4,2', '4.2')} (128)</small></span></div>
    </div>
    <div class="ds-cell"><p class="lab">Toast</p><div class="toast">${x('Agregado al carrito', 'Added to cart')} <b>${x('Deshacer', 'Undo')}</b></div></div>
    <div class="ds-cell"><p class="lab">${x('Avatar y tooltip', 'Avatar and tooltip')}</p><div class="row-w al"><span class="pav">AT</span><span class="pav s2">MR</span><span class="tip">${x('Precio por kg', 'Price per kg')}</span></div></div>
  </div>
</div>`;
}
function anatomy() {
  const items = LANG === 'en'
    ? [['Container', 'padding space/12 · radius/12 · 1 px border'], ['Image', '4:3 ratio on surface'], ['Badge', 'top left, one at most'], ['Title', 'body/14, two lines, truncated'], ['Price', 'current in bold + previous struck through'], ['Action', 'full-width primary button']]
    : [['Contenedor', 'padding space/12 · radius/12 · borde 1 px'], ['Imagen', 'proporción 4:3 sobre surface'], ['Badge', 'arriba a la izquierda, uno como máximo'], ['Título', 'body/14, dos líneas y truncado'], ['Precio', 'actual en bold + anterior tachado'], ['Acción', 'botón primario de ancho completo']];
  return `<div class="paper ds anat">
  <div class="anat-stage">
    <div class="pcard big">
      <span class="mk" style="top:0;left:-11px">1</span>
      <div class="pimg img q0"><b>−20%</b><span class="mk" style="top:17px;right:-40px">3</span><span class="mk" style="top:50%;right:-40px">2</span></div>
      <p class="pt">${x('Pack familiar de yogurt griego natural sin azúcar 6 × 150 g', 'Family pack of unsweetened plain Greek yogurt 6 × 150 g')}<span class="mk" style="top:50%;right:-40px">4</span></p>
      <p class="pp">${PR('S/ 21.90')}<s>${PR('S/ 27.40')}</s><span class="mk" style="top:50%;right:-40px">5</span></p>
      <span class="pbtn p">${x('Agregar', 'Add')}<span class="mk" style="top:50%;right:-40px">6</span></span>
    </div>
  </div>
  <ol class="anat-list">${items.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('')}</ol>
</div>`;
}
function theming() {
  const P = [[0, x('Yogurt griego natural 1 kg', 'Plain Greek yogurt 1 kg'), PR('S/ 14.90'), x('Nuevo', 'New')], [1, x('Palta Hass x kg', 'Hass avocado per kg'), PR('S/ 8.90'), ''], [2, x('Pan de molde integral', 'Whole wheat sandwich bread'), PR('S/ 7.50'), '−10%']];
  const brand = x('Marca', 'Brand');
  return `<div class="theme-demo">
  <div class="seg" role="group" aria-label="${x('Elegí la marca', 'Choose a brand')}"><button type="button" class="on" data-brand="a" aria-pressed="true">${brand} A</button><button type="button" data-brand="b" aria-pressed="false">${brand} B</button></div>
  <div class="paper store brand-a">
    <div class="st-top"><span class="st-logo">${brand} <b>A</b></span><span class="st-search">${x('Buscar productos', 'Search products')}</span><span class="st-cart">${x('Carrito', 'Cart')} · 2</span></div>
    <div class="st-cats"><span class="on">${x('Lácteos', 'Dairy')}</span><span>${x('Frutas', 'Fruit')}</span><span>${x('Panadería', 'Bakery')}</span><span>${x('Bebidas', 'Drinks')}</span></div>
    <div class="st-grid">${P.map(([q, n, p, b]) => `<div class="pcard"><div class="pimg img q${q}">${b ? `<b>${b}</b>` : ''}</div><p class="pt">${n}</p><p class="pp">${p}</p><span class="pbtn p">${x('Agregar', 'Add')}</span></div>`).join('')}</div>
  </div>
</div>`;
}

// ---------- 04 · Plataforma aduanera (interfaz en español en ambas versiones) ----------
function validation() {
  const F = [['Importador', 'Importadora Demo S.A.C.', 'hi'], ['Partida arancelaria', '8471.30.00.00', 'mid'], ['Valor FOB', 'USD 48.250,00', 'hi'], ['Peso bruto', '1.240 kg', 'lo', 1], ['País de origen', 'China', 'hi'], ['Incoterm', 'FOB', 'hi']];
  const L = { hi: 'Alta', mid: 'Media', lo: 'Baja' };
  const lines = [100, 83, 92, 75, 100, 67, 96, 88, 79, 100, 71, 92, 83, 62];
  return mock('Despachos · DAM-2026-04811', `<div class="app">
  <div class="app-bar"><span class="ttl"><b>Validación de documentos</b></span><span class="st">En revisión</span></div>
  <div class="app-body">
    <div class="pdf"><small>factura_comercial.pdf · pág. 2 de 3</small><div class="page"><i class="h"></i>${lines.map((w, i) => `<i${i === 9 ? ' class="hl"' : ''} style="width:${w}%"></i>`).join('')}</div></div>
    <div class="fields"><header>Campos extraídos<span>Certeza</span></header>
      ${F.map(([l, v, c, s]) => `<div class="fld${s ? ' sel' : ''}"><div><small>${l}</small><b>${v}</b>${s ? '<a>Ver en el PDF · pág. 2 ↗</a>' : ''}</div><span class="conf ${c}">${L[c]}</span></div>`).join('')}
    </div>
  </div>
  <div class="app-foot"><span>4 de 6 campos con certeza alta · 2 para revisar</span><span class="go">Aprobar despacho</span></div>
</div>`);
}
function exceptions() {
  const R = [['DAM-2026-04799', 'Textiles Demo S.A.', 'Vence en 36 h', 'lo', 'Urgente'], ['DAM-2026-04811', 'Importadora Demo S.A.C.', 'Peso bruto con certeza baja', 'mid', 'Revisar'], ['DAM-2026-04807', 'Comercial Andes Demo', 'Partida arancelaria sin validar', 'mid', 'Revisar'], ['DAM-2026-04795', 'Importadora Demo S.A.C.', 'Listo para numerar', 'hi', 'OK']];
  return mock('Despachos · Panel de control', `<div class="exc">
  <div class="exc-filters"><span class="on">Todos</span><span>Con excepciones</span><span>Por vencer</span></div>
  <div class="exc-kpis"><div><small>Despachos en curso</small><b data-count>24</b></div><div class="w"><small>Con excepciones</small><b data-count>3</b></div><div class="e"><small>Vencen en 48 h</small><b data-count>5</b></div></div>
  <div class="exc-list">${R.map(([id, who, what, sev, lab]) => `<div class="exc-row s-${sev}"><span class="mono">${id}</span><span>${who}</span><span class="what">${what}</span><span class="conf ${sev}">${lab}</span></div>`).join('')}</div>
</div>`);
}
function onboarding() {
  return mock('Alta de operación', `<div class="onb">
  <div class="onb-steps"><span class="done">✓ Empresa</span><i></i><span class="cur">2 · Documentos</span><i></i><span>3 · Operación</span></div>
  <div class="onb-body">
    <div class="drop"><span class="file">factura_comercial.pdf</span><span class="upbar"><i></i></span><small>Subido · leímos 3 páginas</small></div>
    <div class="onb-fields">
      <p class="hl-t">Completamos estos campos desde el PDF. Revisá los resaltados.</p>
      ${[['Razón social', 'Importadora Demo S.A.C.', 1], ['RUC', '20 000 000 001', 1], ['Puerto de ingreso', 'Callao', 1], ['Régimen aduanero', 'Elegí una opción', 0]].map(([l, v, a]) => `<label class="of${a ? '' : ' need'}"><span>${l}${a ? '<em>Desde PDF</em>' : '<em class="req">Falta</em>'}</span><span class="ov">${v}</span></label>`).join('')}
    </div>
  </div>
  <div class="app-foot"><span class="ghost">Atrás</span><span class="go">Continuar</span></div>
</div>`);
}

// ---------- 05 · wong.pe (interfaz en español en ambas versiones) ----------
const SB = '<div class="sb"><span>9:41</span><span>5G 100%</span></div>';
function phones() {
  const P = [];
  P.push([x('Búsqueda predictiva', 'Predictive search'), x('Tolera errores de tipeo y sugiere categorías desde las primeras letras.', 'Tolerates typos and suggests categories from the first few letters.'), `<div class="phone" role="img" aria-label="${x('Búsqueda predictiva con sugerencias y productos', 'Predictive search with suggestions and products')}">${SB}
    <div class="s-red"><div class="top"><span class="logo">wong</span><span>Carrito · 0</span></div><div class="search"><span class="typed" data-type="yogur gri">yogur gri</span></div></div>
    <div class="sug"><small>Mostrando resultados para "yogurt griego"</small><span>Yogurt griego natural</span><span>Yogurt griego con fresa</span><span>Yogurt griego light</span><span class="cat">Ver todo en Lácteos y huevos →</span></div>
    <div class="pgrid"><div><div class="img q0"></div><span>Yogurt griego natural 1 kg</span><b>S/ 14.90</b><span class="add">+ Agregar</span></div><div><div class="img q3"></div><span>Leche entera 1 L</span><b>S/ 4.60</b><span class="add">+ Agregar</span></div></div>
  </div>`]);
  P.push([x('Filtros dinámicos', 'Dynamic filters'), x('Los filtros cambian según la categoría y muestran cuántos productos quedan antes de aplicar.', 'Filters adapt to each category and show how many products are left before applying.'), `<div class="phone" role="img" aria-label="${x('Panel de filtros sobre la lista de productos', 'Filter panel over the product list')}">${SB}
    <div class="s-head"><b style="font-size:15px">Lácteos y huevos</b><span>128 productos</span></div>
    <div class="pgrid dim"><div><div class="img q0"></div><span>Yogurt griego natural 1 kg</span><b>S/ 14.90</b></div><div><div class="img q3"></div><span>Leche entera 1 L</span><b>S/ 4.60</b></div></div>
    <div class="sheet"><i class="grab"></i><div class="sheet-h"><b>Filtrar</b><span>Limpiar</span></div>
      <p class="sl">Categoría</p><div class="chips2"><span class="on">Yogurt ✓</span><span>Leche</span><span>Quesos</span><span>Huevos</span></div>
      <p class="sl">Tipo</p><div class="chips2"><span class="on">Natural ✓</span><span>Light</span><span>Sin lactosa</span></div>
      <p class="sl">Precio <em>S/ 0 – S/ 30</em></p><div class="range"><i></i><span style="left:0"></span><span style="left:62%"></span></div>
      <div class="cta">Ver 24 productos</div></div>
  </div>`]);
  P.push([x('Carrito', 'Cart'), x('El costo de envío se ve desde el carrito, y el cross-sell vive acá, no en el checkout.', 'Shipping cost is visible from the cart, and cross-sell lives here, not in checkout.'), `<div class="phone" role="img" aria-label="${x('Carrito con costo de envío visible y recomendación', 'Cart with visible shipping cost and a recommendation')}">${SB}
    <div class="s-head"><b>Tu carrito (3)</b><span>✕</span></div>
    <div class="ship"><span>Envío a Miraflores · hoy 4–6 p. m.</span><b>S/ 9.90</b></div>
    ${[[0, 'Yogurt griego natural 1 kg', 'S/ 14.90', 1], [1, 'Palta Hass x kg', 'S/ 17.80', 2], [2, 'Pan de molde integral', 'S/ 15.00', 2]].map(([q, n, p, k]) => `<div class="item"><div class="img q${q}"></div><div><span>${n}</span><b>${p}</b></div><span class="stepper"><span>−</span><span>${k}</span><span>+</span></span></div>`).join('')}
    <div class="xsell"><b>Te puede interesar</b><div class="mini"><div class="img q3"></div><div><span>Leche entera 1 L</span><b>S/ 4.60</b></div><span>+</span></div></div>
    <div class="grow"></div>
    <div class="tot"><div class="kv"><span>Subtotal</span><b>S/ 47.70</b></div><div class="kv"><span>Envío</span><b>S/ 9.90</b></div><div class="kv big"><span>Total</span><b>S/ 57.60</b></div><div class="cta">Ir a pagar · S/ 57.60</div></div>
  </div>`]);
  P.push([x('Checkout en 2 pasos', '2-step checkout'), x('Compra como invitado, sin registro obligatorio.', 'Guest checkout, no mandatory sign-up.'), `<div class="phone" role="img" aria-label="${x('Checkout en dos pasos con compra como invitado', 'Two-step checkout with guest purchase')}">${SB}
    <div class="s-head" style="border:0"><b style="font-size:16px">← Checkout</b></div>
    <div class="prog"><div class="on"><i></i>1 · Datos y entrega</div><div><i></i>2 · Pago</div></div>
    <div class="opts"><div class="opt on"><i></i><div><b>Comprar como invitado</b><span>Sin crear cuenta: solo tu correo.</span></div></div><div class="opt"><i></i><div><b>Iniciar sesión</b><span>Usá tus direcciones guardadas.</span></div></div></div>
    <div class="form"><label>Correo<span class="ph">tu@correo.com</span></label><label>Celular<span class="ph">999 999 999</span></label><label>Dirección de entrega<span>Av. Larco 345, Miraflores</span></label></div>
    <div class="slots">Horario de entrega<div><span class="on">Hoy 4–6 p. m.</span><span>Mañana 9–11 a. m.</span></div></div>
    <div class="grow"></div>
    <div class="tot"><div class="kv big"><span>Total</span><b>S/ 57.60</b></div><div class="cta">Continuar al pago</div></div>
  </div>`]);
  P.push([x('Pedido confirmado', 'Order confirmed'), x('Confirma horario y dirección en la misma pantalla, sin tener que ir al correo.', 'Confirms the delivery window and address on the same screen, no need to check email.'), `<div class="phone" role="img" aria-label="${x('Confirmación del pedido con horario de entrega', 'Order confirmation with delivery window')}">${SB}
    <div class="done-box"><span class="check">✓</span><b>Tu pedido está confirmado</b><span>Pedido #WG-208431</span></div>
    <div class="dcard"><small>Entrega</small><b>Hoy, 4–6 p. m.</b><span>Av. Larco 345, Miraflores</span></div>
    <div class="dcard"><small>Resumen</small><div class="thumbs"><div class="img q0"></div><div class="img q1"></div><div class="img q2"></div></div><div class="kv"><span>3 productos</span><b>S/ 57.60</b></div><div class="kv"><span>Pago con tarjeta</span><b class="okc">Aprobado</b></div></div>
    <div class="grow"></div>
    <div class="tot" style="border:0"><div class="cta">Seguir comprando</div><div class="cta ghost">Ver mi pedido</div></div>
  </div>`]);
  return `<section class="band" aria-labelledby="pantallas">
  <div class="wrap">
    <div class="band-head"><div><p class="eyebrow">${x('// cómo se ve', '// what it looks like')}</p><h2 id="pantallas">${x('Del buscador a la confirmación, en cinco pantallas', 'From search to confirmation, in five screens')}</h2></div>
      <div class="band-side"><p>${x('Pantallas ilustrativas: reemplazar por capturas reales de wong.pe y su logo oficial.', 'Illustrative screens, with the interface in Spanish as used in Peru. To be replaced with real wong.pe screenshots and logo.')}</p>
      <div class="car-nav"><button type="button" class="car-btn" data-dir="-1" aria-label="${x('Pantalla anterior', 'Previous screen')}">←</button><button type="button" class="car-btn" data-dir="1" aria-label="${x('Pantalla siguiente', 'Next screen')}">→</button></div></div></div>
    <div class="phones" tabindex="0" aria-label="${x('Pantallas del flujo de compra', 'Shopping flow screens')}">
      ${P.map(([t, d, h], i) => `<div class="ph-col">${h}<p class="cap">0${i + 1} · ${t}</p><p>${d}</p></div>`).join('')}
    </div>
  </div>
</section>`;
}

const BUILD = {
  flow: () => [
    fig('01', x('El proceso', 'The process'), x('Del pedido por chat a un intake con cuatro carriles según el tamaño del trabajo.', 'From requests over chat to an intake with four lanes based on the size of the work.'), flow()),
    fig('02', x('Tablero de capacidad', 'Capacity board'), x('Cada pedido entra por el intake y se clasifica por nivel; el triage semanal decide qué se diseña.', 'Every request comes in through the intake and gets a level; weekly triage decides what gets designed.'), kanban(), true),
    fig('03', x('Salud del equipo', 'Team health'), x('Carga por persona y métricas del proceso a la vista, para equilibrar antes de que alguien se sature.', 'Load per person and process metrics in plain sight, to rebalance before anyone burns out.'), health(), true),
    note(x('Ilustrativo: tableros recreados con datos ficticios; los originales son internos.', 'Illustrative: boards recreated with sample data; the originals are internal.')),
  ].join(''),
  aistack: () => [
    fig('01', x('Stack por etapa', 'Stack by stage'), x('Qué herramienta se usa en cada etapa del flujo, aprobada junto con Seguridad.', 'Which tool is used at each stage of the workflow, approved together with Security.'), matrix()),
    fig('02', x('Del sitemap a cinco variantes', 'From sitemap to five variants'), x('La arquitectura sale en horas y el equipo explora cinco variantes por flujo antes de testear, en vez de dos.', 'Architecture takes hours, and the team explores five variants per flow before testing instead of two.'), sitemap(), true),
    fig('03', x('Plantilla validada', 'Validated template'), x('Cada caso de uso tiene su prompt con contexto de dominio, input acotado y formato de salida.', 'Each use case has its own prompt with domain context, a bounded input and an output format.'), prompt()),
    fig('04', x('Síntesis revisada', 'Reviewed synthesis'), x('La síntesis de una ronda pasó de 3 días a medio día; research la revisa antes de compartirla.', 'Synthesizing a round went from 3 days to half a day; research reviews it before sharing.'), synthesis(), true),
    note(x('Ilustrativo: contenidos recreados con datos ficticios por confidencialidad.', 'Illustrative: content recreated with sample data for confidentiality.')),
  ].join(''),
  ds: () => [
    fig('01', 'Tokens', x('Color, tipografía, espaciado, radios y elevación: la base que comparten diseño y código.', 'Color, typography, spacing, radii and elevation: the foundation shared by design and code.'), tokens()),
    fig('02', x('Componentes', 'Components'), x('Los 35 componentes core salen de estos tokens. Los controles de selección y los tabs se pueden probar.', 'The 35 core components are built from these tokens. The selection controls and tabs are interactive.'), components()),
    fig('03', x('Anatomía de la product card', 'Product card anatomy'), x('Cada parte documentada dentro del componente, con sus tokens y sus límites.', 'Every part documented inside the component, with its tokens and limits.'), anatomy()),
    fig('04', x('Theming multimarca', 'Multi-brand theming'), x('Mismos componentes con dos sets de tokens: cambian color, radios y tipografía; la estructura no. Probalo con el selector.', 'Same components with two token sets: color, radii and type change; the structure doesn’t. Try the switch.'), theming()),
    note(x('Ilustrativo: los productos reales son de clientes bajo NDA; acá se muestra la estructura del sistema con una marca genérica.', 'Illustrative: the real products belong to clients under NDA; this shows the system’s structure with a generic brand.')),
  ].join(''),
  customs: () => [
    fig('01', x('Validación asistida', 'Assisted validation'), x('La IA extrae los datos y solo marca lo dudoso; cada campo cita su lugar en el PDF.', 'AI extracts the data and flags only what’s uncertain; every field cites its place in the PDF.'), validation(), true),
    fig('02', x('Panel por excepciones', 'Exception dashboard'), x('Tres indicadores y una lista ordenada por urgencia reemplazaron seis pantallas intermedias.', 'Three indicators and a list sorted by urgency replaced six intermediate screens.'), exceptions(), true),
    fig('03', x('Alta de operación', 'Operation setup'), x('El alta de 45 campos pasó a tres pasos, con autocompletado desde el primer documento.', 'A 45-field setup became three steps, with autofill from the first document.'), onboarding(), true),
    note(x('Ilustrativo, con datos ficticios.', 'Illustrative, with sample data. The interface is in Spanish, as used in Peru.')),
  ].join(''),
  shop: phones,
};

export function illusFor(lang) {
  const wrap = {};
  for (const k of Object.keys(BUILD)) wrap[k] = () => { LANG = lang; return BUILD[k](); };
  return wrap;
}
