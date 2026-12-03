// Contenido del portfolio en español (se publica en /es/).
// Editá textos y números acá; después corré `node build.mjs` para regenerar /docs.

export const site = {
  name: 'Alesandro Mingarelli',
  handle: 'alesandro.mingarelli',
  role: 'Lead Product Designer & Design Manager',
  email: 'alesandromingarelli@gmail.com',
  linkedin: 'https://www.linkedin.com/in/amingarelli/',
  location: 'Córdoba, Argentina',
  cv: 'cv/Alesandro-Mingarelli-CV.pdf',
  description:
    'Lead Product Designer & Design Manager. Lidero equipos de diseño que escalan productos digitales, con procesos claros, decisiones basadas en research y la IA integrada al trabajo de todos los días.',
};

export const home = {
  tag: 'UX/UI Manager @ PwC · Córdoba, Argentina',
  h1: 'Lead Product Designer & Design Manager.',
  h1Muted: 'Equipos que escalan, decisiones con datos.',
  lead:
    'Lidero equipos de diseño que escalan productos digitales, con procesos claros, decisiones basadas en research y la IA integrada al trabajo de todos los días.',
  kpis: [
    ['Iniciativas por trimestre', '6 → 16'],
    ['Adopción de IA en el equipo', '100%'],
    ['Reutilización del design system', '84%'],
    ['Tiempo por despacho aduanero', '−82%'],
  ],
  casesTitle: 'Cinco casos, medidos de punta a punta.',
  casesLead:
    'Cada caso cuenta el problema, las decisiones que tomé y qué cambió, con los números de antes y después.',
  pillarsTitle: 'Cómo lidero equipos de diseño',
  pillars: [
    ['Personas', 'Mentoría, planes de carrera y 1:1 quincenales. Cuatro años formando diseñadores como profesor titular en CoderHouse.', '100%', 'retención anual del equipo'],
    ['Operaciones', 'Intake único, critiques y plantillas compartidas para escalar la producción sin perder calidad.', '18 → 9', 'días de pedido a handoff'],
    ['Producto', 'Discovery continuo y dual-track para que el roadmap se apoye en evidencia, no en opiniones.', '85%', 'features validadas antes de desarrollo'],
    ['IA', 'Stack seguro, prompts validados y AI Labs: la IA como parte del trabajo real del equipo.', '12% → 100%', 'adopción de IA en el equipo'],
  ],
  aboutTitle: 'De diseño industrial a liderar diseño digital',
  about: [
    'Soy diseñador industrial de formación (UNC), y de ahí viene mi forma de pensar producto: entender cómo la gente usa las cosas y diseñar para eso. Empecé a liderar personas en 2015, antes de diseñar interfaces, y esa experiencia marca cómo armo equipos hoy.',
    'Desde 2022 soy UX/UI Manager en PwC, donde dirijo un equipo de 8 diseñadores y armé la operación de diseño (DesignOps) que nos permite escalar sin perder calidad. Entre 2021 y 2025 fui profesor titular de UX/UI en CoderHouse.',
    'Me enfoco en tres cosas: procesos claros, decisiones respaldadas por research y la IA generativa como parte del trabajo real del equipo, no como experimento.',
  ],
  experience: [
    ['Ago 2022 – hoy', 'UX/UI Manager', 'PwC'],
    ['Jun 2021 – Jun 2025', 'Profesor titular de UX/UI', 'CoderHouse'],
    ['Sep 2020 – Ago 2022', 'Lead UX/UI', 'Coderio'],
    ['2018 – hoy', 'Diseñador de producto', 'Freelance'],
  ],
  education: [
    ['Grado', 'Licenciatura en Diseño Industrial', 'Universidad Nacional de Córdoba'],
    ['Posgrado', 'Especialización en UX Research', 'Acámica'],
  ],
  tools: ['Figma', 'Framer', 'Design systems', 'Figma AI', 'Relume', 'Claude', 'Hotjar', 'Google Analytics', 'Maze', 'Jira', 'Inglés C2'],
  contactTitle: '¿Buscás a alguien para liderar tu equipo de diseño?',
  contactAccent: 'Hablemos.',
};

// Cada caso: datos para la fila de la home + la página completa.
// tiles / side: [etiqueta, antes, después, variación]
// chart.values se dibujan en una línea de 4 puntos.
export const cases = [
  {
    id: '01', slug: 'designops-pwc', illus: 'flow',
    tag: 'DesignOps · PwC',
    meta: 'Consultora Big Four (PwC) · 2022 – hoy',
    title: 'De 6 a 16 iniciativas por trimestre con el mismo equipo',
    short: 'De 6 a 16 iniciativas por trimestre',
    sub: 'DesignOps en una consultora Big Four',
    value: '2,7x', caption: 'iniciativas por trimestre',
    spark: [100, 145, 210, 265],
    facts: [
      ['Empresa', 'Consultora Big Four (PwC)'],
      ['Plataformas', '25+ productos B2B · 15.000+ usuarios'],
      ['Período', 'Ago 2022 – hoy'],
      ['Rol', 'UX/UI Manager & DesignOps Lead'],
      ['Equipo', '8 diseñadores · 6 PMs · 45+ devs'],
    ],
    tiles: [
      ['Iniciativas entregadas por trimestre', '6', '16', '2,7x'],
      ['Ciclo de pedido a handoff (días hábiles)', '18', '9', '−50%'],
      ['Retrabajo post-handoff (% de tickets)', '35%', '11%', '−24 pp'],
      ['Features validadas antes de desarrollo', '20%', '85%', '+65 pp'],
    ],
    challenge:
      'El equipo creció rápido pero trabajaba en silos: cada diseñador tenía su propio flujo y no había criterios de entrada para los pedidos. Diseño entraba tarde al ciclo, sin discovery, y los PMs pedían pantallas a último momento. El resultado era un 35% de retrabajo, cuellos de botella y un equipo agotado.',
    decisions: [
      ['Un intake único con triage semanal', 'Prioridad por impacto, y ningún pedido entra sin un discovery mínimo. Las iniciativas se separan en tres niveles (experimento rápido, feature estándar y producto nuevo) para no aplicarle a todo el mismo rigor.'],
      ['Rituales y estándares compartidos', 'Design critiques enfocadas en métricas de negocio y usabilidad; plantillas maestras en Figma para discovery, research y handoff; y discovery y delivery en paralelo (dual-track).'],
      ['Crecimiento del equipo', 'Matriz de carrera y 1:1 quincenales atados a OKRs, para que los perfiles senior ganen autonomía y el equipo no dependa de mi revisión.'],
    ],
    illusTitle: 'El proceso',
    chart: { title: 'Índice de velocidad de entrega · base 100', values: [100, 145, 210, 265], labels: ['Q3 22', 'Q1 23', 'Q3 23', 'Q1 24'], fmt: ['100', '145', '210', '265'], yMax: 300 },
    side: [
      ['Time-to-market de features core (semanas)', '10', '5', '−50%'],
      ['Satisfacción de los PMs (CSAT, 1 a 5)', '3,2', '4,7', '+1,5'],
      ['Retención anual del equipo', '75%', '100%', '+25 pp'],
    ],
    note: 'Un índice de 265 equivale a 2,7 veces la capacidad de entrega de la línea base, con el mismo equipo.',
    learn: [
      'Al principio el intake era demasiado rígido: los PMs lo vivían como burocracia y volvían a pedir cosas por chat. Sumé un carril rápido para ajustes de menos de 4 horas.',
      'Dejé de medir pantallas entregadas, porque premiaba entregas superficiales, y pasé a medir discovery completo, retrabajo y satisfacción de stakeholders. Y los rituales los co-creé con el equipo, algo que explica buena parte de la retención.',
    ],
    methods: ['Auditoría operativa', 'eNPS y encuestas internas', 'Kanban de capacidad en Jira', 'Design critiques', 'Retros trimestrales'],
    stakeholders: ['Partners de práctica', 'Product Managers', 'Engineering leads', 'Operaciones de tecnología'],
  },
  {
    id: '02', slug: 'ia-generativa', illus: 'aistack',
    tag: 'IA generativa · PwC',
    meta: 'Consultora Big Four (PwC) · 2024 – hoy',
    title: 'De 12% a 100% de adopción: IA generativa en el flujo de diseño',
    short: 'De 12% a 100% de adopción de IA',
    sub: 'Estrategia de IA y gestión del cambio en una consultora Big Four',
    value: '3,3x', caption: 'prototipos testeados con usuarios por trimestre',
    spark: [25, 62, 88, 100],
    facts: [
      ['Empresa', 'Consultora Big Four (PwC)'],
      ['Alcance', '12 proyectos B2B web y mobile'],
      ['Período', '2024 – hoy · 18 meses'],
      ['Rol', 'UX/UI Manager & AI Adoption Lead'],
      ['Equipo', '8 diseñadores · 6 PMs · Seguridad'],
    ],
    tiles: [
      ['Diseñadores usando IA en flujos productivos', '12%', '100%', '+88 pp'],
      ['Prototipos testeados con usuarios por trimestre', '4', '13', '3,3x'],
      ['Arquitectura y wireframing (horas por proyecto)', '24', '9', '−63%'],
      ['Síntesis de entrevistas (horas por estudio)', '16', '5', '−69%'],
    ],
    challenge:
      'Exploración, arquitectura de información, microcopy y prototipos se comían el 50% del sprint. Con ese costo, el equipo podía testear una sola hipótesis por ciclo. El uso de IA era aislado e informal, y generaba desconfianza por seguridad de datos y por miedo a perder calidad.',
    decisions: [
      ['Un stack seguro aprobado con Seguridad', 'Figma AI, Relume para sitemaps y wireframes, Adobe Firefly para assets y Claude o ChatGPT con prompts anonimizados para síntesis de research.'],
      ['Una librería de prompts validados', 'Plantillas por caso de uso (síntesis de entrevistas, edge cases, UX writing), con glosarios de dominio y un playbook vivo que entra en el onboarding de cada diseñador nuevo.'],
      ['AI Labs quincenales', 'Cada diseñador mostraba un caso real resuelto con IA. Fue lo que destrabó la resistencia del equipo.'],
    ],
    illusTitle: 'Cómo trabajamos',
    chart: { title: 'Adopción del stack de IA en el equipo · %', values: [25, 62, 88, 100], labels: ['Mes 1', 'Mes 3', 'Mes 6', 'Mes 12'], fmt: ['25%', '62%', '88%', '100%'], yMax: 110 },
    side: [
      ['Variantes exploradas antes de testear (por flujo)', '2', '5', '2,5x'],
      ['Síntesis de una ronda de entrevistas (días)', '3', '0,5', '−83%'],
    ],
    note: 'El piloto arrancó con 2 leads; al mes 12 el stack ya era parte del flujo estándar del equipo.',
    learn: [
      'Pedirle al equipo que use IA sin casos concretos no movió la aguja; mostrar cómo el armado de arquitectura y flujos en Relume bajaba de 2 días a 3 horas, sí.',
      'También marcamos límites: la UI final generada con IA rompía el design system, así que la IA quedó para arquitectura temprana, variantes de contenido y síntesis. Y el microcopy sin contexto de negocio salía genérico, por eso sumamos glosarios y revisión de UX writing.',
    ],
    methods: ['Benchmark de tiempos por etapa', 'AI Labs', 'Evaluación heurística de outputs', 'Encuestas de adopción'],
    stakeholders: ['Líderes de tecnología', 'Compliance y seguridad de datos', 'Product Managers'],
  },
  {
    id: '03', slug: 'design-system', illus: 'ds',
    tag: 'Design system · Coderio',
    meta: 'Software factory internacional · 2020 – 2022',
    title: 'Un design system para cuatro squads: de 22% a 84% de reutilización',
    short: 'Un design system para cuatro squads',
    sub: 'Sistemas y colaboración con ingeniería en una software factory internacional',
    value: '84%', caption: 'reutilización de componentes, desde 22%',
    spark: [22, 54, 73, 84],
    facts: [
      ['Empresa', 'Software factory internacional (Coderio)'],
      ['Clientes', 'SaaS, fintech y e-commerce · EE. UU. y LATAM'],
      ['Período', 'Sep 2020 – Ago 2022'],
      ['Rol', 'Lead UX/UI Designer'],
      ['Equipo', '5 diseñadores · 30+ devs · 4 squads'],
    ],
    tiles: [
      ['Reutilización de componentes en vistas nuevas', '22%', '84%', '+62 pp'],
      ['Handoff y aclaraciones (horas por sprint)', '14', '8', '−43%'],
      ['Tickets devueltos por QA por inconsistencias de UI', '40%', '12%', '−28 pp'],
      ['Bugs de UI en producción por mes', '24', '5', '−79%'],
    ],
    challenge:
      'Cada squad construía sus componentes desde cero, y lo mismo se veía distinto y se comportaba distinto en cada producto. Los desarrolladores perdían horas interpretando specs, y QA visual devolvía el 40% de los tickets. Esa fragmentación también le pegaba al onboarding de los usuarios finales.',
    decisions: [
      ['Empezar por una auditoría, no por una librería', 'Relevé los 4 productos principales y prioricé 35 componentes core, con la regla 80/20, en vez de diseñar cientos de piezas de golpe.'],
      ['Tokens semánticos sincronizados con código', 'Color, tipografía, espaciado y estados, preparados para theming multimarca y con WCAG 2.1 AA desde el token base.'],
      ['Gobernanza compartida con ingeniería', 'Design-dev pairing antes de cerrar cada sprint, un champion del sistema por squad, contribución federada y el 15% de la capacidad del sprint reservado para evolucionar el sistema.'],
    ],
    illusTitle: 'El sistema',
    chart: { title: 'Cobertura del design system · %', values: [22, 54, 73, 84], labels: ['Q1 21', 'Q2 21', 'Q3 21', 'Q4 21'], fmt: ['22%', '54%', '73%', '84%'], yMax: 100 },
    side: [
      ['Desarrollo frontend de una vista estándar (días)', '5', '2,8', '−44%'],
      ['Componentes que cumplen WCAG 2.1 AA', '45%', '96%', '+51 pp'],
    ],
    note: 'Hitos: auditoría y tokens base (Q1), kit core de 35 componentes (Q2), integración con los 4 squads (Q3) y gobernanza con WCAG 2.1 (Q4).',
    learn: [
      'La documentación en archivos externos no la leía nadie; funcionó cuando pasó a vivir dentro de los componentes de Figma, con propiedades claras y ejemplos de qué hacer y qué no.',
      'La v1 salió sin canal de soporte y los devs seguían creando variantes locales, hasta que sumamos un canal dedicado y revisiones semanales de 30 minutos. Y diseñamos variantes resilientes desde el inicio, porque componentes como las product cards se rompían con títulos o badges largos.',
    ],
    methods: ['Auditoría de UI', 'Inventario de componentes', 'Atomic design', 'Tokens en Figma y Zeplin', 'Pruebas de usabilidad de componentes', 'Métricas de ciclo en Jira'],
    stakeholders: ['VP de Ingeniería', 'Frontend tech leads', 'Product Owners internacionales'],
  },
  {
    id: '04', slug: 'plataforma-aduanera', illus: 'customs',
    tag: 'Producto 0 a 1 · IA',
    meta: 'Proyecto independiente · SaaS B2B · 2026',
    title: 'De 3,5 horas a 38 minutos por despacho: una plataforma aduanera con IA',
    short: 'De 3,5 horas a 38 minutos por despacho',
    sub: 'Producto de cero a producción, con validación humana sobre la IA',
    value: '−82%', caption: 'tiempo por despacho',
    spark: [210, 110, 55, 38],
    facts: [
      ['Cliente', 'Logística y comercio exterior (independiente)'],
      ['Usuarios', '450+ empresas: importadores y despachantes'],
      ['Período', '2026 · 6 meses'],
      ['Rol', 'Principal Product Designer & Product Architect'],
      ['Equipo', '1 diseñador · 1 PM/founder · 3 ingenieros'],
    ],
    tiles: [
      ['Tiempo por despacho (minutos)', '210', '38', '−82%'],
      ['Errores en la carga de datos críticos', '18%', '2,5%', '−15,5 pp'],
      ['Campos aceptados sin revisión manual completa', '15%', '88%', '+73 pp'],
      ['Onboarding completado sin soporte', '48%', '89%', '+41 pp'],
    ],
    challenge:
      'Los operadores manejaban documentación aduanera, clasificación arancelaria e inventario en planillas y PDFs dispersos. Un despacho podía llevar hasta 3,5 horas, con riesgo de multas por errores de carga. Además, el alta de una operación pedía 45 campos y muchos usuarios abandonaban la configuración inicial.',
    decisions: [
      ['Ingesta asistida por IA con validación humana', 'La interfaz resalta solo los campos de baja confianza, con un semáforo de certeza y la fuente del dato citada al lado del PDF original.'],
      ['Un panel único de control por excepciones', 'Unifica inventario y estado tributario, eliminó 6 pantallas intermedias y muestra 3 indicadores críticos. El onboarding pasó a divulgación progresiva, con autocompletado desde el PDF.'],
      ['Validar antes de escribir código', 'Prototipos de alta fidelidad con 12 despachantes reales, y después embudos y mapas de calor para iterar las primeras semanas en producción.'],
    ],
    illusTitle: 'Cómo se ve',
    chart: { title: 'Tiempo promedio por despacho · minutos', values: [210, 110, 55, 38], labels: ['Mes 1', 'Mes 3', 'Mes 5', 'Mes 6'], fmt: ['210', '110', '55', '38'], yMax: 240 },
    side: [
      ['Activación en la primera semana', '34%', '76%', '+42 pp'],
      ['Tickets de soporte por semana', '42', '9', '−79%'],
      ['NPS de usuarios activos', '18', '64', '+46'],
    ],
    note: 'Además, la usabilidad medida con SUS pasó de 54 a 84 sobre 100.',
    learn: [
      'El primer prototipo mostraba demasiado detalle técnico de la extracción y confundía a los usuarios; reducirlo a un semáforo de certeza aceleró las aprobaciones.',
      'Cuando la IA completaba campos sin explicar de dónde salían, los usuarios desconfiaban y revisaban todo igual; la cita directa al PDF eliminó esa doble revisión. Y los expertos no querían menos datos, sino una jerarquía que les muestre rápido qué necesita su atención.',
    ],
    methods: ['Contextual inquiry', 'Service blueprint', 'Prototipado en Figma y Framer', 'Tests de usabilidad moderados', 'Hotjar y Google Analytics'],
    stakeholders: ['Founders', 'Especialistas en comercio exterior', 'Ingeniería de IA', 'Usuarios beta'],
  },
  {
    id: '05', slug: 'wong-ecommerce', illus: 'shop',
    tag: 'Conversión · wong.pe',
    meta: 'wong.pe · e-commerce sobre VTEX · 2026',
    title: 'Conversión de 1,4% a 3,1%: catálogo y checkout sin fricción',
    short: 'Conversión de 1,4% a 3,1%',
    sub: 'Rediseño de la experiencia de compra de wong.pe, e-commerce sobre VTEX',
    value: '2,2x', caption: 'conversión de visita a compra',
    spark: [1.4, 2.1, 2.8, 3.1],
    facts: [
      ['Cliente', 'wong.pe · Perú'],
      ['Plataforma', 'VTEX · web responsive · 18.000+ usuarios/mes'],
      ['Período', '2026 · 6 meses'],
      ['Rol', 'Principal Product Designer'],
      ['Equipo', '1 diseñador · 1 PM · 3 ingenieros'],
    ],
    tiles: [
      ['Conversión de visita a compra', '1,4%', '3,1%', '2,2x'],
      ['Abandono en el checkout', '68%', '39%', '−29 pp'],
      ['Valor promedio de orden (índice base 100)', '100', '124', '+24%'],
    ],
    challenge:
      'El 68% de los carritos se abandonaba y la conversión en mobile era baja. La navegación confundía, la búsqueda no toleraba errores y el checkout tenía 5 pasos con registro obligatorio.',
    decisions: [
      ['Encontrar el producto más rápido', 'Rehice la arquitectura de categorías y sumé búsqueda predictiva y filtros dinámicos, pensados primero para mobile.'],
      ['Un checkout progresivo de 2 pasos', 'Con compra como invitado y el costo de envío visible desde el carrito.'],
      ['Validar cada flujo con datos', 'Mapas de calor y grabaciones en Hotjar, embudos en Google Analytics y tests de usabilidad con compradores reales.'],
    ],
    chart: { title: 'Conversión de visita a compra · %', values: [1.4, 2.1, 2.8, 3.1], labels: ['Mes 1', 'Mes 3', 'Mes 5', 'Mes 6'], fmt: ['1,4%', '2,1%', '2,8%', '3,1%'], yMax: 3.5 },
    side: [],
    note: 'Mes 3: nueva búsqueda y ficha de producto mobile. Mes 5: checkout de 2 pasos con compra como invitado. Mes 6: optimización en producción.',
    learn: [
      'Meter demasiadas recomendaciones cruzadas dentro del checkout distraía y subía el abandono. Pasamos el cross-sell al panel del carrito y dejamos el checkout libre de distracciones; desde ahí creció también el valor promedio de orden.',
    ],
    methods: ['Análisis de embudos', 'Heatmaps y grabaciones', 'Tree testing', 'Prototipado en Figma y Framer', 'Tests de usabilidad'],
    stakeholders: ['Founders', 'Operaciones y logística', 'Desarrollo', 'Compradores'],
  },
];
