// Genera las placas HTML de los carruseles oscuros.
// Uso: node brand/templates/build-carruseles-oscuros.mjs
//
// Tres direcciones de arte, una por carrusel (sin capturas ni marcas de clientes):
//   web-convierte → PLANO / Arquitectura digital  (guías de diseño, splits 50/50, diagramas de flujo)
//   panel         → PRODUCTO / Macro UI a sangre  (componentes enormes que cruzan la placa)
//   art           → EDITORIAL SUIZA / Contraste   (filetes de 1px, tipografía de impacto, sin cajas)
// Lo único común: firma @wearevisionpath + contador arriba y la placa final unificada.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));

const LOGO = `<svg viewBox="0 0 1092 1092" aria-label="VisionPath"><g fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"><path d="M200,755 V58 H880 V725 H200"/><path d="M200,58 L693,325 V1020 L200,755"/></g></svg>`;
const GRAIN = `<svg class="paper" width="1080" height="1350"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#g)"/></svg>`;

const pad = (n) => String(n).padStart(2, '0');
const G = (t) => `<span class="g">${t}</span>`;
const at = (css) => `style="${css}"`;

const page = (slug, i, n, cls, body) => `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><title>${slug}-${pad(i)}</title>
<link rel="stylesheet" href="dark.css"></head>
<body class="${cls}">${GRAIN}
<div class="hdr"><span>@wearevisionpath</span><span><b>${pad(i)}</b><span class="sep">/</span>${pad(n)}</span></div>
${cls === 'cierre' ? body : `<div class="canvas">${body}</div>`}
</body></html>`;

const endline = (a = 'wearevisionpath.com', b = 'Deslizá →') => `<div class="endline"><span>${a}</span><span>${b}</span></div>`;

// ───────── Cierre unificado (común a los tres) ─────────
const cierre = (pregunta) => ({
  cls: 'cierre',
  body: `<div class="stage"><p class="q">${pregunta}</p>${LOGO}<h2>Sistemas ${G('a medida')} para estudios jurídicos</h2><div class="cta">Escribinos por DM</div></div>`,
});

// ═════════════ CARRUSEL 1 · PLANO ═════════════
const xs = [80, 540, 1000];
const ys = [170, 675, 1250];
const GUIDES = `<div class="guides">${xs.map((x) => `<i class="v" style="left:${x}px"></i>`).join('')}${ys.map((y) => `<i class="h" style="top:${y}px"></i>`).join('')}${xs
  .flatMap((x) => ys.map((y) => `<b class="x" style="left:${x}px;top:${y}px">+</b>`))
  .join('')}${xs.map((x) => `<span class="t" style="left:${x}px">X ${String(x).padStart(4, '0')}</span>`).join('')}</div>`;

// Diagrama Tráfico → Filtro → Consulta
const dots = [[96, 70], [150, 118], [210, 64], [250, 150], [112, 176], [180, 214], [240, 262], [100, 276], [160, 318], [224, 332], [286, 96], [290, 214], [60, 230], [302, 300]];
const flowSvg = `<svg class="abs" style="left:0;top:640px" width="1080" height="400" viewBox="0 0 1080 400">
<defs><linearGradient id="og" x1="0" x2="1"><stop offset="0" stop-color="#FF5A1F"/><stop offset="1" stop-color="#FF8A3D"/></linearGradient>
<radialGradient id="gl"><stop offset="0" stop-color="#FF5A1F" stop-opacity=".45"/><stop offset="1" stop-color="#FF5A1F" stop-opacity="0"/></radialGradient></defs>
${dots.map(([x, y]) => `<line x1="${x}" y1="${y}" x2="512" y2="200" stroke="rgba(255,255,255,.13)" stroke-width="1"/>`).join('')}
${dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="rgba(255,255,255,.6)"/>`).join('')}
<rect x="512" y="168" width="64" height="64" fill="#09090B" stroke="#fff" stroke-width="1.5"/>
<path d="M528 190 H560 L548 206 V220 H540 V206 Z" fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>
<line x1="576" y1="200" x2="926" y2="200" stroke="#FF7A30" stroke-width="2"/>
<path d="M730 190 L742 200 L730 210" fill="none" stroke="#FF8A3D" stroke-width="2"/>
<circle cx="960" cy="200" r="120" fill="url(#gl)"/>
<circle cx="960" cy="200" r="36" fill="url(#og)"/>
<path d="M944 200 L956 212 L977 188" fill="none" stroke="#09090B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const plano = [
  // 01 · Portada: tipografía monumental que sangra
  {
    cls: 'plano',
    body: `<div class="glowp"></div>${GUIDES}
<div class="lab z" ${at('left:80px;top:196px')}><i>///</i>01 — Conversión</div>
<div class="z p-cover-a" ${at('left:72px;top:262px')}>Una web que</div>
<div class="z p-cover-b" ${at('left:26px;top:452px')}>convierte.</div>
<div class="z serif" ${at('left:80px;top:860px;font-size:76px;color:#A1A1AA')}>no una plantilla.</div>
<p class="z plead" ${at('left:540px;top:1020px;width:460px')}>Qué necesita la web de un estudio jurídico o una productora de seguros para generar consultas reales.</p>
${endline()}`,
  },
  // 02 · Split 50/50: plantilla vs. a medida
  {
    cls: 'plano',
    body: `<div class="half l"><div class="lab">A / Plantilla</div>
<h2 class="abs" ${at('left:80px;top:250px')}>Se ve<br>bien.</h2>
<ul class="list" ${at('top:700px')}><li>Carga lenta, imágenes sin optimizar</li><li>Formulario escondido en Contacto</li><li>Fotos de stock, no casos reales</li><li>Se desarma en el celular</li></ul></div>
<div class="half r"><div class="lab">B / A medida</div>
<h2 class="abs" ${at('left:62px;top:250px')}>Cierra<br>${G('consultas.')}</h2>
<ul class="list" ${at('top:700px')}><li>Carga inmediata</li><li>Formulario a un toque de la portada</li><li>Clientes y casos reales a la vista</li><li>Mobile-first de punta a punta</li></ul></div>`,
  },
  // 03 · Diagrama de flujo
  {
    cls: 'plano',
    body: `${GUIDES}
<div class="lab z" ${at('left:80px;top:196px')}><i>///</i>03 — Recorrido</div>
<h2 class="z serif" ${at('left:80px;top:250px;font-size:132px')}>Una visita,<br>un ${G('camino.')}</h2>
${flowSvg}
<div class="z" ${at('left:80px;top:1030px;width:300px')}><div class="flowlab"><i>01</i>Tráfico</div><p class="flowd">Visitas de todo tipo.</p></div>
<div class="z" ${at('left:460px;top:1030px;width:300px')}><div class="flowlab"><i>02</i>Filtro</div><p class="flowd">Un mensaje claro y una sola acción.</p></div>
<div class="z" ${at('left:800px;top:1030px;width:200px')}><div class="flowlab"><i>03</i>Consulta</div><p class="flowd">Llegan los casos que valen.</p></div>`,
  },
  // 04 · Split: titular + wireframe de formulario
  {
    cls: 'plano',
    body: `<div class="lab z" ${at('left:80px;top:172px')}><i>///</i>04 — Acción</div>
<div class="half r" ${at('background:linear-gradient(180deg,rgba(255,90,31,.07),rgba(255,90,31,.015) 70%)')}>
<div class="lab" ${at('left:62px')}>Formulario</div>
<div class="wf abs" ${at('left:62px;top:262px;width:416px')}>
<div class="f"><small>Nombre</small><span>Nombre y apellido</span></div>
<div class="f"><small>Teléfono</small><span>+54 9 …</span></div>
<div class="f"><small>Consulta</small><span>¿Qué pasó?</span></div>
<div class="btn">Enviar consulta <span>→</span></div></div>
<div class="dim" ${at('left:62px;top:900px')}>3 CAMPOS · 1 ACCIÓN</div>
<div class="abs" ${at('left:62px;top:930px;width:416px;height:1px;background:rgba(255,255,255,.2)')}></div>
</div>
<h2 class="z serif" ${at('left:80px;top:720px;font-size:98px;letter-spacing:-.04em;line-height:.95')}>Un formulario,<br>${G('a un toque.')}</h2>
<p class="z plead" ${at('left:80px;top:1010px;width:380px')}>Sin buscarlo en una página de Contacto. El cliente carga su caso desde el celular.</p>`,
  },
  // 05 · Grilla de plano 2×2
  {
    cls: 'plano',
    body: `<div class="lab z" ${at('left:80px;top:196px')}><i>///</i>05 — Auditoría</div>
<h2 class="z serif" ${at('left:80px;top:250px;font-size:104px')}>Las cuatro cosas<br>que ${G('revisamos.')}</h2>
<div class="rule" ${at('top:560px')}></div><div class="rule" ${at('top:900px')}></div><div class="rule" ${at('top:1240px')}></div>
<div class="vr" ${at('left:540px;top:560px;bottom:110px')}></div>
<b class="z mono" ${at('left:540px;top:900px;transform:translate(-50%,-52%);font-weight:400;font-size:28px;color:#FF8A3D')}>+</b>
<div class="cell z" ${at('left:0;top:560px;height:340px')}><div class="n">01</div><h3>Velocidad</h3><p>Imágenes livianas y carga inmediata.</p></div>
<div class="cell z" ${at('left:540px;top:560px;height:340px;padding-left:62px')}><div class="n">02</div><h3>Formulario</h3><p>A un toque desde la portada.</p></div>
<div class="cell z" ${at('left:0;top:900px;height:340px')}><div class="n">03</div><h3>Prueba social</h3><p>Casos reales a la vista.</p></div>
<div class="cell z" ${at('left:540px;top:900px;height:340px;padding-left:62px')}><div class="n">04</div><h3>Mobile-first</h3><p>Pensada primero para el celular.</p></div>`,
  },
  cierre('¿Tu web recibe visitas pero no consultas?'),
];

// ═════════════ CARRUSEL 2 · MACRO UI ═════════════
const rowT = (code, role, state, on = false, hot = false) => `<div class="mrow${hot ? ' hot' : ''}">
<div class="c">${code}<small><span class="bl" ${at('width:120px;height:20px')}></span></small></div>
<div><span class="chip" ${at('font-size:26px;padding:15px 26px')}>${role}</span></div>
<div><span class="sp${on ? ' on' : ''}">${on ? '<span class="dot" style="width:22px;height:22px;box-shadow:0 0 0 7px rgba(9,9,11,.18);background:#09090B"></span>' : ''}${state}</span></div></div>`;

const pill = (n, name, kind, tick) => `<div class="bp ${kind}"><span class="n">${n}</span>${name}<span class="tick">${tick}</span></div>`;

const panel = [
  // 01 · Portada: tarjeta de expediente con píldora de estado
  {
    cls: 'macro',
    body: `<div class="lab z" ${at('left:80px;top:150px')}><i>///</i>01 — Producto</div>
<div class="z mcard" ${at('top:200px')}>
  <div class="top"><span class="mcode">EXP-0247</span><span class="chip">Conductor</span></div>
  <div class="bigpill"><span class="dot"></span>Negociación</div>
  <div class="steps"><div class="step done"><i></i>Iniciado</div><div class="step done"><i></i>Recepcionado</div><div class="step now"><i></i>Negociación</div><div class="step"><i></i>Indemnizado</div></div>
</div>
<h1 class="z mh" ${at('left:80px;top:790px;font-size:118px')}>De las planillas<br>a ${G('un solo panel.')}</h1>
<p class="z plead" ${at('left:80px;top:1070px;width:700px')}>Un sistema a medida: cada expediente, con su estado, en un único lugar.</p>
${endline()}`,
  },
  // 02 · Macro: tabla a sangre, titular abajo
  {
    cls: 'macro',
    body: `<div class="z mt" ${at('top:140px')}>
<div class="mrow hd"><span>Código</span><span>Rol</span><span>Estado</span></div>
${rowT('#A3F2C1', 'Conductor', 'Iniciado')}
${rowT('#B07E22', 'Acompañante', 'Recepcionado')}
${rowT('#C19D5A', 'Conductor', 'Negociación', true, true)}
${rowT('#D4410F', 'Conductor', 'Indemnizado')}
</div>
<h2 class="z mh" ${at('left:80px;top:1080px;font-size:92px')}>Todos los expedientes,<br>${G('a la vista.')}</h2>`,
  },
  // 03 · Macro: píldoras de estado apiladas, titular arriba
  {
    cls: 'macro',
    body: `<h2 class="z mh" ${at('left:80px;top:172px;font-size:104px')}>Cada caso,<br>${G('un estado con nombre.')}</h2>
<div class="z stack-p" ${at('top:560px')}>
${pill('01', 'Iniciado', 'done', 'Completo')}
${pill('02', 'Recepcionado', 'done', 'Completo')}
${pill('03', 'Negociación', 'now', 'En curso')}
${pill('04', 'Indemnizado', '', 'Pendiente')}
</div>`,
  },
  // 04 · Macro: KPIs + buscador a ancho completo, titular abajo
  {
    cls: 'macro',
    body: `<div class="z kpis" ${at('top:170px')}>
<div class="kpi"><b>24</b><span>Expedientes en curso</span></div>
<div class="kpi hl"><b>01</b><span>Nuevo ingreso</span></div>
<div class="kpi"><b>23</b><span>Usuarios del equipo</span></div></div>
<div class="z search" ${at('top:610px')}><svg viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M16 16l5 5"/></svg><span class="ph">Buscar por nombre, DNI o código…</span></div>
<div class="z fchips" ${at('top:800px')}><span class="fchip on">Estado: Todos ▾</span><span class="fchip">Rol: Todos ▾</span><span class="fchip">Recientes ↕</span></div>
<h2 class="z mh" ${at('left:80px;top:960px;font-size:104px')}>Encontrá cualquier caso<br>${G('en segundos.')}</h2>`,
  },
  cierre('¿Tu estudio todavía vive en planillas?'),
];

// ═════════════ CARRUSEL 3 · SUIZO ═════════════
const ff = (top, k, v) => `<div class="ff" ${at(`top:${top}px`)}><span class="k">${k}</span><span class="v">${v}</span><span class="ok">✓</span></div>`;
const seg = ['Recepción', 'Carga', 'Revisión', 'Audiencia', 'Resolución'];
const bottlenecks = [
  [216, 'up', '01', 'Documentación incompleta'],
  [432, 'down', '02', 'Datos cargados dos veces'],
  [648, 'up', '03', 'El cliente llama a preguntar'],
  [864, 'down', '04', 'Nadie sabe en qué etapa está'],
];
const row = (top, n, t, r) => `<div class="row-s" ${at(`top:${top}px;height:170px`)}><span class="n">${n}</span><span class="t">${t}</span><span class="r">${r}</span></div>`;

const art = [
  // 01 · Portada: el 4 sangra a la izquierda, titular a la derecha con filetes
  {
    cls: 'suizo',
    body: `<div class="rule" ${at('top:170px')}></div>
<div class="giant4">4</div>
<div class="vr" ${at('left:520px')}></div>
<div class="smono z" ${at('left:560px;top:206px')}>01 — Diagnóstico</div>
<div class="rule z" ${at('top:262px;left:520px')}></div>
<h1 class="sw z" ${at('left:560px;top:300px;font-size:64px;width:440px')}>cuellos de botella en un estudio de ${G('ART.')}</h1>
<div class="rule z" ${at('top:700px;left:520px')}></div>
<p class="z plead" ${at('left:560px;top:736px;width:420px;font-size:27px')}>Dónde se frena un estudio de accidentes de trabajo y cómo se resuelve.</p>
${endline()}`,
  },
  // 02 · El caos real vs. el formulario estructurado
  {
    cls: 'suizo',
    body: `<div class="rule" ${at('top:170px')}></div>
<div class="smono z" ${at('left:80px;top:200px')}>01 — Hoy</div>
<h2 class="sw z" ${at('left:80px;top:236px;font-size:92px')}>Del caos<br>${G('al formulario.')}</h2>
<div class="msg" ${at('left:80px;top:470px;transform:rotate(-2deg)')}><span class="wave">▶ ▁▂▅▃▇▂▁▃▅▂ 0:47</span><small>Audio · sin escuchar</small></div>
<div class="msg" ${at('left:520px;top:488px;transform:rotate(1.5deg)')}>foto_dni_final(2).jpg<small>Archivo · 23:14</small></div>
<div class="msg hot" ${at('left:150px;top:582px;transform:rotate(1deg)')}>Buenas, ¿recibieron lo que mandé?<small>Mensaje · sin responder · 3 días</small></div>
<div class="msg" ${at('left:610px;top:620px;transform:rotate(-2deg)')}><span class="wave">▶ ▃▅▂▇▃▁▂▅▃ 1:12</span><small>Audio · sin escuchar</small></div>
<div class="msg" ${at('left:80px;top:688px;transform:rotate(-1deg)')}>ya les mandé todo ayer<small>Mensaje · 21:40</small></div>
<div class="rule" ${at('top:800px;background:rgba(255,138,61,.7)')}></div>
<div class="smono z" ${at('left:80px;top:830px;color:#FF8A3D')}>02 — Con sistema</div>
${ff(930, 'Nombre', 'Nombre y apellido')}${ff(1020, 'DNI', 'Documento cargado')}${ff(1110, 'Fecha', 'Fecha del accidente')}${ff(1200, 'Documentos', '3 de 3 adjuntos')}`,
  },
  // 03 · Etapas horizontales a ancho completo con los 4 cuellos
  {
    cls: 'suizo',
    body: `<div class="rule" ${at('top:170px')}></div>
<div class="smono z" ${at('left:80px;top:200px')}>03 — El recorrido</div>
<h2 class="sw z" ${at('left:80px;top:236px;font-size:112px')}>Dónde se<br>${G('frena')} el caso.</h2>
<div class="z abs" ${at('left:0;top:700px;width:1080px;height:150px;border-top:1px solid rgba(255,255,255,.28);border-bottom:1px solid rgba(255,255,255,.28);background:linear-gradient(90deg,rgba(255,90,31,.02),rgba(255,90,31,.17))')}>
${seg.map((s, i) => `<div class="seg" ${at(`left:${i * 216}px;${i === 0 ? 'border-left:0;padding-left:80px;' : ''}width:216px`)}>${s}</div>`).join('')}</div>
${bottlenecks
  .map(([x, d, n, t]) =>
    d === 'up'
      ? `<div class="pin2" ${at(`left:${x}px;top:500px;height:200px`)}><b ${at('top:-17px')}>${n}</b><span ${at('top:-12px')}>${t}</span></div>`
      : `<div class="pin2" ${at(`left:${x}px;top:850px;height:200px`)}><b ${at('bottom:-17px')}>${n}</b><span ${at('bottom:-12px')}>${t}</span></div>`,
  )
  .join('')}
<div class="rule" ${at('top:1180px')}></div>
<p class="smono z" ${at('left:80px;top:1204px')}>Cada punto naranja es un lugar donde el caso se frena.</p>`,
  },
  // 04 · Filetes y tipografía de alto impacto
  {
    cls: 'suizo',
    body: `<div class="rule" ${at('top:170px')}></div>
<div class="smono z" ${at('left:80px;top:200px')}>04 — La solución</div>
<h2 class="sw z" ${at('left:80px;top:236px;font-size:128px')}>Cómo se<br>${G('resuelve.')}</h2>
${row(560, '01', 'Carga digital', 'Cuello 01')}
${row(730, '02', 'Una sola carga', 'Cuello 02')}
${row(900, '03', 'Estado online', 'Cuello 03')}
${row(1070, '04', 'Etapa a la vista', 'Cuello 04')}
<div class="rule" ${at('top:1240px')}></div>`,
  },
  // 05 · Enunciado de alto impacto
  {
    cls: 'suizo',
    body: `<div class="rule" ${at('top:170px')}></div>
<div class="smono z" ${at('left:80px;top:200px')}>05 — Seguimiento</div>
<h2 class="sw z" ${at('left:80px;top:300px;font-size:168px;line-height:.92')}>El cliente<br>ve ${G('su caso.')}</h2>
<div class="rule" ${at('top:760px')}></div>
<p class="z plead" ${at('left:80px;top:796px;width:700px;font-size:36px;color:#fff;letter-spacing:-.02em;line-height:1.25')}>Y deja de llamar para preguntar cómo va.</p>
<div class="rule" ${at('top:960px')}></div>
<div class="vr" ${at('left:540px;top:960px;bottom:110px')}></div>
<div class="z" ${at('left:80px;top:990px;width:400px')}><div class="smono" ${at('color:#FF8A3D')}>Cuello 03</div><p class="plead" ${at('margin-top:16px;font-size:28px')}>El cliente consulta el estado en línea y no llama.</p></div>
<div class="z" ${at('left:580px;top:990px;width:400px')}><div class="smono" ${at('color:#FF8A3D')}>Cuello 04</div><p class="plead" ${at('margin-top:16px;font-size:28px')}>El estudio ve cada etapa en un mismo lugar.</p></div>
<div class="rule" ${at('top:1240px')}></div>`,
  },
  cierre('¿Cuántos casos se frenan en tu estudio?'),
];

const carruseles = { 'web-convierte': plano, panel, art };

for (const [slug, slides] of Object.entries(carruseles)) {
  slides.forEach(({ cls, body }, k) => {
    writeFileSync(join(dir, `${slug}-${pad(k + 1)}.html`), page(slug, k + 1, slides.length, cls, body));
  });
}
console.log('ok');
