// Pantallas ilustrativas de cada caso. Todas usan los mismos componentes:
// .fig (pantalla + epígrafe numerado), .mock (ventana de app en claro) y .phone (mobile).

const fig = (n, title, text, inner, wide = false) => `<figure class="fig" data-reveal>
  <div class="fig-media${wide ? ' scroll-x' : ''}">${inner}</div>
  <figcaption><span class="cap">${n} · ${title}</span><span>${text}</span></figcaption>
</figure>`;
const mock = (title, inner, cls = '') => `<div class="mock paper ${cls}"><div class="mock-bar" aria-hidden="true"><i></i><i></i><i></i><span>${title}</span></div>${inner}</div>`;
const note = (t) => `<p class="illus-note">${t}</p>`;
const LV = { R: ['Rápido', 'lv-r'], N1: ['N1', 'lv-1'], N2: ['N2', 'lv-2'], N3: ['N3', 'lv-3'] };

// ---------- 01 · DesignOps ----------
function flow() {
  return `<div class="card flow" role="img" aria-label="Proceso antes y después del intake único">
  <div class="flow-row"><span class="label">Antes</span>
    <div class="flow-steps"><span class="step bad">Pedido por chat</span><span class="arrow-s">→</span><span class="step bad">Diseño sin discovery</span><span class="arrow-s">→</span><span class="step bad">Handoff</span><span class="arrow-s">→</span><span class="step bad">35% de retrabajo ↺</span></div>
  </div>
  <div class="flow-row"><span class="label">Después</span>
    <div class="flow-steps"><span class="step good">Intake único</span><span class="arrow-s">→</span><span class="step good">Triage semanal con PMs</span><span class="arrow-s">↓</span></div>
    <div class="lanes">
      <span class="step"><span>Ajuste menor</span><em>carril rápido · menos de 4 h</em></span>
      <span class="step"><span>Experimento rápido</span><em>nivel 1</em></span>
      <span class="step"><span>Feature estándar</span><em>nivel 2 · discovery mínimo</em></span>
      <span class="step"><span>Producto nuevo</span><em>nivel 3 · discovery completo</em></span>
    </div>
    <div class="flow-steps"><span class="arrow-s">→</span><span class="step good">Design critique</span><span class="arrow-s">→</span><span class="step good">Handoff con plantilla</span><span class="arrow-s">→</span><span class="step good">11% de retrabajo</span></div>
  </div>
</div>`;
}
function kanban() {
  const cols = [
    ['Intake', [['Ajuste de copy en login', 'R', 'UI', '1 d'], ['Exportar conciliación a Excel', 'N2', '', 'nuevo'], ['Nuevo portal de clientes', 'N3', '', 'nuevo']]],
    ['Triage', [['Filtros de auditoría', 'N2', 'S2', '2 d'], ['Alertas de vencimiento', 'N1', 'M1', '1 d']]],
    ['En diseño', [['Panel de declaraciones', 'N3', 'S1', '6 d'], ['Onboarding de clientes', 'N2', 'M2', '4 d'], ['Permisos por cliente', 'N2', 'S2', '3 d']]],
    ['Critique', [['Reporte de impuestos', 'N2', 'M1', '5 d'], ['Búsqueda global', 'N1', 'U2', '2 d']]],
    ['Handoff', [['Firma digital', 'N2', 'S1', '8 d'], ['Estados vacíos', 'R', 'U1', '1 d']]],
  ];
  return mock('Tablero de capacidad · sprint actual', `<div class="kb-head"><span><b>Capacidad del equipo</b> · 77% asignada</span><span class="kb-legend">${Object.values(LV).map(([t, c]) => `<span class="lv ${c}">${t}</span>`).join('')}</span></div>
  <div class="kb">${cols.map(([name, cards]) => `<div class="kb-col"><p class="kb-name">${name}<span>${cards.length}</span></p>${cards.map(([t, l, a, d]) => `<div class="kb-card"><p>${t}</p><div><span class="lv ${LV[l][1]}">${LV[l][0]}</span>${a ? `<span class="av">${a}</span>` : ''}<small>${d}</small></div></div>`).join('')}</div>`).join('')}</div>`, 'kb-mock');
}
function health() {
  const people = [['Product Designer Sr 1', 85], ['Product Designer Sr 2', 78], ['Product Designer Mid 1', 90], ['Product Designer Mid 2', 72], ['UI Designer 1', 80], ['UI Designer 2', 76], ['UX Researcher', 64], ['Design System Specialist', 70]];
  return mock('Salud del equipo', `<div class="hl-grid">
    <div class="hl-kpis"><div><small>Ciclo promedio</small><b data-count>9 días</b></div><div><small>Retrabajo</small><b data-count>11%</b></div><div><small>CSAT de los PMs</small><b data-count>4,7 / 5</b></div></div>
    <div class="hl-load"><p class="hl-t">Carga por persona <span>umbral 85%</span></p>
      <div class="bars">${people.map(([n, v]) => `<div class="bar-row"><span>${n}</span><span class="bar${v >= 85 ? ' hot' : ''}" style="--w:${v}%"><i></i></span><b>${v}%</b></div>`).join('')}<span class="thr" style="--x:85%"></span></div>
    </div>
  </div>`);
}

// ---------- 02 · IA ----------
function matrix() {
  const stages = ['Arquitectura', 'Wireframes', 'Research', 'Assets y copy', 'UI final'];
  const rows = [['Relume', [1, 1, 0, 0, 0]], ['Figma AI', [0, 1, 0, 1, 0]], ['Adobe Firefly', [0, 0, 0, 1, 0]], ['Claude / ChatGPT', [0, 0, 1, 1, 0]], ['Tokens del design system', [0, 0, 0, 0, 2]]];
  return `<div class="card">
  <p class="label" style="margin-bottom:20px">Stack de IA aprobado, por etapa del flujo</p>
  <div class="matrix-wrap"><table class="matrix">
    <thead><tr><th scope="col">Herramienta</th>${stages.map((s) => `<th scope="col">${s}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([n, m]) => `<tr><td>${n}</td>${m.map((v, i) => `<td>${v === 1 ? `<span class="on" aria-label="se usa en ${stages[i]}"></span>` : v === 2 ? `<span class="ring" aria-label="se usa en ${stages[i]}"></span>` : '<span aria-hidden="true">—</span>'}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>
  <p class="small muted" style="margin-top:16px">La UI final se construye sobre los tokens del design system: la IA queda en las etapas tempranas.</p>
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
    return `<div class="wf${k === 2 ? ' pick' : ''}">${L[k]}<span>V${k + 1}${k === 2 ? ' · a test' : ''}</span></div>`;
  };
  return mock('Sitemap y variantes · portal de declaraciones', `<div class="sm-grid">
    <div class="tree"><p class="hl-t">Sitemap generado</p>
      <ul><li><span>Inicio</span><ul>
        <li><span>Declaraciones</span><ul><li><span class="hit">Nueva declaración</span></li><li><span>Historial</span></li></ul></li>
        <li><span>Clientes</span><ul><li><span>Alta de cliente</span></li><li><span>Permisos</span></li></ul></li>
        <li><span>Reportes</span><ul><li><span>Exportar</span></li></ul></li>
      </ul></li></ul>
    </div>
    <div><p class="hl-t">5 variantes de «Nueva declaración»</p><div class="wfs">${[0, 1, 2, 3, 4].map(wf).join('')}</div></div>
  </div>`);
}
function prompt() {
  return `<div class="card" style="display:grid;gap:16px">
  <div class="prompt-head"><h3 class="h4">Plantilla · Síntesis de entrevistas</h3><span class="delta">Validada</span></div>
  <div class="code typing">
    <span><b>Rol:</b> Researcher senior en productos B2B fiscales.</span>
    <span><b>Contexto:</b> {glosario del dominio} + objetivo del estudio.</span>
    <span><b>Input:</b> Transcripciones anonimizadas, máximo 8.</span>
    <span><b>Tarea:</b> Agrupar hallazgos por tema, con cita textual y frecuencia.</span>
    <span><b>Formato:</b> Tabla: tema · evidencia · cantidad de menciones.</span>
  </div>
  <p class="small muted">El output pasa por revisión de UX writing antes de usarse.</p>
</div>`;
}
function synthesis() {
  const R = [['Exportación de reportes', '“Paso más tiempo armando el Excel que analizando.”', 6], ['Alertas de vencimiento', '“Me entero del vencimiento cuando ya es tarde.”', 5], ['Permisos por cliente', '“Cada vez tengo que pedirle a alguien que me dé acceso.”', 3], ['Búsqueda de declaraciones', '“Si no sé el número, no encuentro la declaración.”', 3]];
  return mock('Síntesis · ronda de 8 entrevistas', `<table class="syn"><thead><tr><th>Tema</th><th>Evidencia</th><th>Menciones</th></tr></thead><tbody>${R.map(([t, q, n]) => `<tr><td><b>${t}</b></td><td>${q}</td><td><span class="bar" style="--w:${(n / 8) * 100}%"><i></i></span><small>${n} de 8</small></td></tr>`).join('')}</tbody></table>
  <p class="syn-foot"><span class="badge b-ok">Revisado por research</span> Generado con la plantilla validada · editado antes de compartir</p>`);
}

// ---------- 03 · Design system ----------
const SW = (n, c, ring) => `<div><i style="background:${c}${ring ? ';box-shadow:inset 0 0 0 1px #D1D5DB' : ''}"></i><span>${n}</span><span class="hex">${c}</span></div>`;
function tokens() {
  return `<div class="paper ds">
  <div class="ds-grid">
    <div class="ds-cell c2"><p class="lab">Color · marca</p><div class="sw">${SW('primary', '#3B5BDB')}${SW('primary-strong', '#2F4AC0')}${SW('primary-soft', '#E7ECFD', 1)}</div></div>
    <div class="ds-cell c2"><p class="lab">Color · neutros</p><div class="sw">${SW('text', '#111827')}${SW('text-muted', '#4B5563')}${SW('border', '#E5E7EB', 1)}${SW('surface', '#F9FAFB', 1)}</div></div>
    <div class="ds-cell c4"><p class="lab">Color · estados</p><div class="sw">${SW('success', '#16A34A')}${SW('warning', '#D97706')}${SW('error', '#DC2626')}${SW('info', '#2563EB')}</div></div>
    <div class="ds-cell c2"><p class="lab">Tipografía</p><div class="ds-type">
      <div><span style="font:700 32px/1.1 var(--f-body)">Display</span><span class="tok">display · 32/36 · bold</span></div>
      <div><span style="font:600 20px/1.2 var(--f-body)">Heading</span><span class="tok">heading · 20/24 · semibold</span></div>
      <div><span style="font:400 16px/1.4 var(--f-body)">Body</span><span class="tok">body · 16/24 · regular</span></div>
      <div><span style="font:400 12px/1.3 var(--f-body)">Caption</span><span class="tok">caption · 12/16 · regular</span></div>
    </div></div>
    <div class="ds-cell"><p class="lab">Espaciado</p><div class="ds-space">${[4, 8, 12, 16, 24, 32, 48].map((s) => `<div><i style="width:${s * 2.5}px"></i><span class="tok">space/${s}</span></div>`).join('')}</div></div>
    <div class="ds-cell"><p class="lab">Radios</p><div class="ds-rad">${[['4', 4], ['8', 8], ['12', 12], ['pill', 999]].map(([n, r]) => `<div><i style="border-radius:${r}px"></i><span class="tok">radius/${n}</span></div>`).join('')}</div></div>
    <div class="ds-cell c4"><p class="lab">Elevación</p><div class="ds-elev">${[['sm', '0 1px 2px rgb(17 24 39 / .08)'], ['md', '0 4px 12px rgb(17 24 39 / .10)'], ['lg', '0 16px 32px rgb(17 24 39 / .14)']].map(([n, s]) => `<div style="box-shadow:${s}"><span class="tok">shadow/${n}</span></div>`).join('')}</div></div>
  </div>
</div>`;
}
function components() {
  return `<div class="paper ds">
  <div class="ds-grid c3">
    <div class="ds-cell"><p class="lab">Botones</p>
      <div class="row-w"><span class="pbtn p">Agregar</span><span class="pbtn s">Ver detalle</span></div>
      <div class="row-w"><span class="pbtn g">Cancelar</span><span class="pbtn d">Sin stock</span></div>
      <div class="row-w al"><span class="pbtn p sm">sm</span><span class="pbtn p">md</span><span class="pbtn p lg">lg</span></div>
    </div>
    <div class="ds-cell"><p class="lab">Campos</p>
      <div class="inp">Buscar productos</div>
      <div class="inp focus">Leche ent</div>
      <div><div class="inp err">correo@</div><p class="inp-help">Ingresá un correo válido</p></div>
      <div class="inp dis">Deshabilitado</div>
    </div>
    <div class="ds-cell"><p class="lab">Selección <em>interactivo</em></p>
      <label class="ck"><input type="checkbox" checked> Recibir ofertas</label>
      <label class="ck"><input type="checkbox"> Guardar dirección</label>
      <label class="ck"><input type="radio" name="ds-r" checked> Envío a domicilio</label>
      <label class="ck"><input type="radio" name="ds-r"> Retiro en tienda</label>
      <label class="tg"><input type="checkbox" checked><span></span> Notificaciones</label>
    </div>
    <div class="ds-cell"><p class="lab">Badges y tags</p>
      <div class="row-w"><span class="badge b-info">Nuevo</span><span class="badge b-sale">−20%</span><span class="badge b-ok">Envío gratis</span><span class="badge b-mute">Agotado</span></div>
      <div class="row-w"><span class="tag2">Lácteos ✕</span><span class="tag2">Sin lactosa ✕</span></div>
    </div>
    <div class="ds-cell"><p class="lab">Tabs <em>interactivo</em></p>
      <div class="tabs" role="tablist"><button role="tab" class="on" aria-selected="true">Descripción</button><button role="tab" aria-selected="false">Detalles</button><button role="tab" aria-selected="false">Opiniones</button></div>
      <p class="crumbs">Inicio › Lácteos y huevos › Yogurt</p>
      <div class="pager"><span>‹</span><span class="on">1</span><span>2</span><span>3</span><span>…</span><span>12</span><span>›</span></div>
    </div>
    <div class="ds-cell"><p class="lab">Alertas</p>
      <div class="alert a-info">Tu pedido llega hoy entre 4 y 6 p. m.</div>
      <div class="alert a-warn">Quedan 2 unidades.</div>
      <div class="alert a-err">No pudimos procesar el pago.</div>
    </div>
    <div class="ds-cell"><p class="lab">Cantidad y valoración</p>
      <div class="row-w al"><span class="qty"><span>−</span><b>2</b><span>+</span></span><span class="stars" aria-label="4,2 de 5">★★★★<s>★</s> <small>4,2 (128)</small></span></div>
    </div>
    <div class="ds-cell"><p class="lab">Toast</p><div class="toast">Agregado al carrito <b>Deshacer</b></div></div>
    <div class="ds-cell"><p class="lab">Avatar y tooltip</p><div class="row-w al"><span class="pav">AT</span><span class="pav s2">MR</span><span class="tip">Precio por kg</span></div></div>
  </div>
</div>`;
}
function anatomy() {
  return `<div class="paper ds anat">
  <div class="anat-stage">
    <div class="pcard big">
      <span class="mk" style="top:0;left:-11px">1</span>
      <div class="pimg img q0"><b>−20%</b><span class="mk" style="top:17px;right:-40px">3</span><span class="mk" style="top:50%;right:-40px">2</span></div>
      <p class="pt">Pack familiar de yogurt griego natural sin azúcar 6 × 150 g<span class="mk" style="top:50%;right:-40px">4</span></p>
      <p class="pp">S/ 21.90<s>S/ 27.40</s><span class="mk" style="top:50%;right:-40px">5</span></p>
      <span class="pbtn p">Agregar<span class="mk" style="top:50%;right:-40px">6</span></span>
    </div>
  </div>
  <ol class="anat-list">
    <li><b>Contenedor</b><span>padding space/12 · radius/12 · borde 1 px</span></li>
    <li><b>Imagen</b><span>proporción 4:3 sobre surface</span></li>
    <li><b>Badge</b><span>arriba a la izquierda, uno como máximo</span></li>
    <li><b>Título</b><span>body/14, dos líneas y truncado</span></li>
    <li><b>Precio</b><span>actual en bold + anterior tachado</span></li>
    <li><b>Acción</b><span>botón primario de ancho completo</span></li>
  </ol>
</div>`;
}
function theming() {
  const P = [[0, 'Yogurt griego natural 1 kg', 'S/ 14.90', 'Nuevo'], [1, 'Palta Hass x kg', 'S/ 8.90', ''], [2, 'Pan de molde integral', 'S/ 7.50', '−10%']];
  return `<div class="theme-demo">
  <div class="seg" role="group" aria-label="Elegí la marca"><button type="button" class="on" data-brand="a" aria-pressed="true">Marca A</button><button type="button" data-brand="b" aria-pressed="false">Marca B</button></div>
  <div class="paper store brand-a">
    <div class="st-top"><span class="st-logo">Marca <b>A</b></span><span class="st-search">Buscar productos</span><span class="st-cart">Carrito · 2</span></div>
    <div class="st-cats"><span class="on">Lácteos</span><span>Frutas</span><span>Panadería</span><span>Bebidas</span></div>
    <div class="st-grid">${P.map(([q, n, p, b]) => `<div class="pcard"><div class="pimg img q${q}">${b ? `<b>${b}</b>` : ''}</div><p class="pt">${n}</p><p class="pp">${p}</p><span class="pbtn p">Agregar</span></div>`).join('')}</div>
  </div>
</div>`;
}

// ---------- 04 · Plataforma aduanera ----------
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

// ---------- 05 · wong.pe ----------
const SB = '<div class="sb"><span>9:41</span><span>5G 100%</span></div>';
function phones() {
  const P = [];
  P.push(['Búsqueda predictiva', 'Tolera errores de tipeo y sugiere categorías desde las primeras letras.', `<div class="phone" role="img" aria-label="Búsqueda predictiva con sugerencias y productos">${SB}
    <div class="s-red"><div class="top"><span class="logo">wong</span><span>Carrito · 0</span></div><div class="search"><span class="typed" data-type="yogur gri">yogur gri</span></div></div>
    <div class="sug"><small>Mostrando resultados para "yogurt griego"</small><span>Yogurt griego natural</span><span>Yogurt griego con fresa</span><span>Yogurt griego light</span><span class="cat">Ver todo en Lácteos y huevos →</span></div>
    <div class="pgrid"><div><div class="img q0"></div><span>Yogurt griego natural 1 kg</span><b>S/ 14.90</b><span class="add">+ Agregar</span></div><div><div class="img q3"></div><span>Leche entera 1 L</span><b>S/ 4.60</b><span class="add">+ Agregar</span></div></div>
  </div>`]);
  P.push(['Filtros dinámicos', 'Los filtros cambian según la categoría y muestran cuántos productos quedan antes de aplicar.', `<div class="phone" role="img" aria-label="Panel de filtros sobre la lista de productos">${SB}
    <div class="s-head"><b style="font-size:15px">Lácteos y huevos</b><span>128 productos</span></div>
    <div class="pgrid dim"><div><div class="img q0"></div><span>Yogurt griego natural 1 kg</span><b>S/ 14.90</b></div><div><div class="img q3"></div><span>Leche entera 1 L</span><b>S/ 4.60</b></div></div>
    <div class="sheet"><i class="grab"></i><div class="sheet-h"><b>Filtrar</b><span>Limpiar</span></div>
      <p class="sl">Categoría</p><div class="chips2"><span class="on">Yogurt ✓</span><span>Leche</span><span>Quesos</span><span>Huevos</span></div>
      <p class="sl">Tipo</p><div class="chips2"><span class="on">Natural ✓</span><span>Light</span><span>Sin lactosa</span></div>
      <p class="sl">Precio <em>S/ 0 – S/ 30</em></p><div class="range"><i></i><span style="left:0"></span><span style="left:62%"></span></div>
      <div class="cta">Ver 24 productos</div></div>
  </div>`]);
  P.push(['Carrito', 'El costo de envío se ve desde el carrito, y el cross-sell vive acá, no en el checkout.', `<div class="phone" role="img" aria-label="Carrito con costo de envío visible y recomendación">${SB}
    <div class="s-head"><b>Tu carrito (3)</b><span>✕</span></div>
    <div class="ship"><span>Envío a Miraflores · hoy 4–6 p. m.</span><b>S/ 9.90</b></div>
    ${[[0, 'Yogurt griego natural 1 kg', 'S/ 14.90', 1], [1, 'Palta Hass x kg', 'S/ 17.80', 2], [2, 'Pan de molde integral', 'S/ 15.00', 2]].map(([q, n, p, k]) => `<div class="item"><div class="img q${q}"></div><div><span>${n}</span><b>${p}</b></div><span class="stepper"><span>−</span><span>${k}</span><span>+</span></span></div>`).join('')}
    <div class="xsell"><b>Te puede interesar</b><div class="mini"><div class="img q3"></div><div><span>Leche entera 1 L</span><b>S/ 4.60</b></div><span>+</span></div></div>
    <div class="grow"></div>
    <div class="tot"><div class="kv"><span>Subtotal</span><b>S/ 47.70</b></div><div class="kv"><span>Envío</span><b>S/ 9.90</b></div><div class="kv big"><span>Total</span><b>S/ 57.60</b></div><div class="cta">Ir a pagar · S/ 57.60</div></div>
  </div>`]);
  P.push(['Checkout en 2 pasos', 'Compra como invitado, sin registro obligatorio.', `<div class="phone" role="img" aria-label="Checkout en dos pasos con compra como invitado">${SB}
    <div class="s-head" style="border:0"><b style="font-size:16px">← Checkout</b></div>
    <div class="prog"><div class="on"><i></i>1 · Datos y entrega</div><div><i></i>2 · Pago</div></div>
    <div class="opts"><div class="opt on"><i></i><div><b>Comprar como invitado</b><span>Sin crear cuenta: solo tu correo.</span></div></div><div class="opt"><i></i><div><b>Iniciar sesión</b><span>Usá tus direcciones guardadas.</span></div></div></div>
    <div class="form"><label>Correo<span class="ph">tu@correo.com</span></label><label>Celular<span class="ph">999 999 999</span></label><label>Dirección de entrega<span>Av. Larco 345, Miraflores</span></label></div>
    <div class="slots">Horario de entrega<div><span class="on">Hoy 4–6 p. m.</span><span>Mañana 9–11 a. m.</span></div></div>
    <div class="grow"></div>
    <div class="tot"><div class="kv big"><span>Total</span><b>S/ 57.60</b></div><div class="cta">Continuar al pago</div></div>
  </div>`]);
  P.push(['Pedido confirmado', 'Confirma horario y dirección en la misma pantalla, sin tener que ir al correo.', `<div class="phone" role="img" aria-label="Confirmación del pedido con horario de entrega">${SB}
    <div class="done-box"><span class="check">✓</span><b>Tu pedido está confirmado</b><span>Pedido #WG-208431</span></div>
    <div class="dcard"><small>Entrega</small><b>Hoy, 4–6 p. m.</b><span>Av. Larco 345, Miraflores</span></div>
    <div class="dcard"><small>Resumen</small><div class="thumbs"><div class="img q0"></div><div class="img q1"></div><div class="img q2"></div></div><div class="kv"><span>3 productos</span><b>S/ 57.60</b></div><div class="kv"><span>Pago con tarjeta</span><b class="okc">Aprobado</b></div></div>
    <div class="grow"></div>
    <div class="tot" style="border:0"><div class="cta">Seguir comprando</div><div class="cta ghost">Ver mi pedido</div></div>
  </div>`]);
  return `<section class="band" aria-labelledby="pantallas">
  <div class="wrap">
    <div class="band-head"><div><p class="eyebrow">// cómo se ve</p><h2 id="pantallas">Del buscador a la confirmación, en cinco pantallas</h2></div>
      <div class="band-side"><p>Pantallas ilustrativas: reemplazar por capturas reales de wong.pe y su logo oficial.</p>
      <div class="car-nav"><button type="button" class="car-btn" data-dir="-1" aria-label="Pantalla anterior">←</button><button type="button" class="car-btn" data-dir="1" aria-label="Pantalla siguiente">→</button></div></div></div>
    <div class="phones" tabindex="0" aria-label="Pantallas del flujo de compra">
      ${P.map(([t, d, h], i) => `<div class="ph-col">${h}<p class="cap">0${i + 1} · ${t}</p><p>${d}</p></div>`).join('')}
    </div>
  </div>
</section>`;
}

export const ILLUS = {
  flow: () => [
    fig('01', 'El proceso', 'Del pedido por chat a un intake con cuatro carriles según el tamaño del trabajo.', flow()),
    fig('02', 'Tablero de capacidad', 'Cada pedido entra por el intake y se clasifica por nivel; el triage semanal decide qué se diseña.', kanban(), true),
    fig('03', 'Salud del equipo', 'Carga por persona y métricas del proceso a la vista, para equilibrar antes de que alguien se sature.', health(), true),
    note('Ilustrativo: tableros recreados con datos ficticios; los originales son internos.'),
  ].join(''),
  aistack: () => [
    fig('01', 'Stack por etapa', 'Qué herramienta se usa en cada etapa del flujo, aprobada junto con Seguridad.', matrix()),
    fig('02', 'Del sitemap a cinco variantes', 'La arquitectura sale en horas y el equipo explora cinco variantes por flujo antes de testear, en vez de dos.', sitemap(), true),
    fig('03', 'Plantilla validada', 'Cada caso de uso tiene su prompt con contexto de dominio, input acotado y formato de salida.', prompt()),
    fig('04', 'Síntesis revisada', 'La síntesis de una ronda pasó de 3 días a medio día; research la revisa antes de compartirla.', synthesis(), true),
    note('Ilustrativo: contenidos recreados con datos ficticios por confidencialidad.'),
  ].join(''),
  ds: () => [
    fig('01', 'Tokens', 'Color, tipografía, espaciado, radios y elevación: la base que comparten diseño y código.', tokens()),
    fig('02', 'Componentes', 'Los 35 componentes core salen de estos tokens. Los controles de selección y los tabs se pueden probar.', components()),
    fig('03', 'Anatomía de la product card', 'Cada parte documentada dentro del componente, con sus tokens y sus límites.', anatomy()),
    fig('04', 'Theming multimarca', 'Mismos componentes con dos sets de tokens: cambian color, radios y tipografía; la estructura no. Probalo con el selector.', theming()),
    note('Ilustrativo: los productos reales son de clientes bajo NDA; acá se muestra la estructura del sistema con una marca genérica.'),
  ].join(''),
  customs: () => [
    fig('01', 'Validación asistida', 'La IA extrae los datos y solo marca lo dudoso; cada campo cita su lugar en el PDF.', validation(), true),
    fig('02', 'Panel por excepciones', 'Tres indicadores y una lista ordenada por urgencia reemplazaron seis pantallas intermedias.', exceptions(), true),
    fig('03', 'Alta de operación', 'El alta de 45 campos pasó a tres pasos, con autocompletado desde el primer documento.', onboarding(), true),
    note('Ilustrativo, con datos ficticios.'),
  ].join(''),
  shop: phones,
};
