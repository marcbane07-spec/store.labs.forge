/* ===== ENERO: la cuesta =====
   Todo lo de temporada vive aquí: nieve, personajes, los 31 focos, la guirnalda y la marimba.
   Se apaga completo con TEMPORADA = false, al inicio de tienda.js. La tienda no depende de este archivo. */
if (TEMPORADA && document.documentElement.classList.contains('temporada')) (() => {
const reducido = matchMedia('(prefers-reduced-motion: reduce)');
const css = getComputedStyle(document.documentElement), color = n => css.getPropertyValue(n).trim();
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const poner = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
/* Quieto = la persona lo pidió en su equipo o con el botón "Pausar movimiento" (se recuerda). Todo lo que se mueve pregunta aquí. */
const SK_PAUSA = 'lf_pausa';
let pausa = leer(SK_PAUSA, false) === true;
const quieto = () => reducido.matches || pausa;
const hay = $('escena');
const entre = (a, v, b) => Math.max(a, Math.min(b, v));

/* ---------- Productos en la nieve de la portada ----------
   [llave del producto, recorte, ancho y alto del recorte]. Al tocar uno se abre su ficha. */
const EN_LA_NIEVE = [
  ['BIRDMAN|Creatina Birdman|90 SERV', 'producto-birdman.webp', 254, 444],
  ['NUTREX|Creatina Nutrex|60 SERV', 'producto-nutrex.webp', 364, 449],
  ['OPTIMUM NUTRITION|Creatina Micronizada ON|120 SERV', 'producto-on.webp', 245, 437],
  ['BIRDMAN|Fitmingo|1.7 KG · 50 SERV', 'producto-fitmingo.webp', 338, 448]
];
$('enterrados').innerHTML = EN_LA_NIEVE.map(([k, f, w, h], n) => { const x = P[KI[k]]; return `<li class="ent-${n + 1}"><button type="button" data-ver="${x.i}" aria-label="Ver ${esc(x.n)} de ${esc(marca(x.b))}, ${q$(x.a)}"><span><img src="enero/${f}" width="${w}" height="${h}" alt=""></span><b>${q$(x.a)}</b></button></li>`; }).join('');

/* ---------- Los 31 focos ----------
   Se guarda en localStorage la lista de días encendidos. Para probar otra fecha: ?hoy=2027-01-14 en la dirección. */
const ANIO = 2027, SK_FOCOS = 'lf_enero_2027';
const pedido = (new URLSearchParams(location.search).get('hoy') || '').match(/^(\d{4})-(\d\d)-(\d\d)$/);
const hoy = pedido ? new Date(+pedido[1], pedido[2] - 1, +pedido[3]) : new Date();
/* 0 = todavía no empieza, 1 a 31 = día de enero, 32 = ya terminó */
const dia = hoy < new Date(ANIO, 0, 1) ? 0 : hoy >= new Date(ANIO, 1, 1) ? 32 : hoy.getDate();
const lista31 = Array.from({length: 31}, (_, i) => i + 1);
let focos = new Set((Array.isArray(leer(SK_FOCOS, [])) ? leer(SK_FOCOS, []) : []).filter(d => lista31.includes(d) && d <= dia));
const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
/* Cinco hilos, uno por semana, de lunes a domingo: enero de 2027 empieza en viernes y termina en domingo. */
const primero = (new Date(ANIO, 0, 1).getDay() + 6) % 7, COMBA = 26;
const combaEn = u => 4 * COMBA * u * (1 - u);
const FOCO = '<svg class="foco-d" viewBox="0 0 40 60" aria-hidden="true"><use href="#foco"/></svg>';
$('tendido').innerHTML = `<div class="semana" aria-hidden="true">${DIAS.map(d => `<span>${d.slice(0, 3)}</span>`).join('')}</div>` +
  Array.from({length: Math.ceil((31 + primero) / 7)}, (_, s) => `<div class="hilo"><svg class="cable" viewBox="0 0 700 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 3Q350 ${2 * COMBA + 3} 700 3"/></svg>${DIAS.map((_, c) => {
    const d = s * 7 + c - primero + 1; if (d < 1 || d > 31) return '';
    return `<button type="button" class="foco" data-d="${d}" style="--col:${c + 1};--cae:${combaEn((c + .5) / 7).toFixed(1)}px;--gira:${((d * 37) % 11) - 5}deg" aria-label="Día ${d}, entrené">${FOCO}<b>${d}</b></button>`;
  }).join('')}</div>`).join('');
function pintarFocos(aviso) {
  document.querySelectorAll('.foco').forEach(b => {
    const d = +b.dataset.d;
    b.setAttribute('aria-pressed', focos.has(d));
    b.classList.toggle('es-hoy', d === dia); d === dia ? b.setAttribute('aria-current', 'date') : b.removeAttribute('aria-current');
    dia > 31 || d > dia ? b.setAttribute('aria-disabled', 'true') : b.removeAttribute('aria-disabled');
  });
  const n = focos.size, uds = n === 1 ? 'un foco encendido' : n + ' focos encendidos';
  $('focos-cuenta').textContent = aviso ||
    (!dia ? `Empieza el 1 de enero de ${ANIO}. Vuelve ese día y enciende el primero.`
    : dia > 31 ? (n ? `Enero terminó con ${uds}. Aquí queda de recuerdo.` : 'Enero ya terminó. Nos vemos en el siguiente.')
    : !n ? `Hoy es ${dia} de enero. Enciende el primero.`
    : `Llevas ${uds}.` + (focos.has(dia) ? ' El de hoy ya está.' : ' Falta el de hoy.'));
}
$('tendido').addEventListener('click', e => {
  const b = e.target.closest('.foco'); if (!b) return; const d = +b.dataset.d;
  if (dia > 31) return pintarFocos();
  if (!dia) return pintarFocos();
  if (d > dia) return pintarFocos(`El día ${d} todavía no llega.`);
  focos.has(d) ? focos.delete(d) : focos.add(d);
  if (focos.has(d)) { b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta'); marimba.toque(focos.size); }
  poner(SK_FOCOS, [...focos].sort((a, b) => a - b)); pintarFocos();
});

/* Si la pestaña quedó abierta de un día para otro, se actualiza sola; focos y carrito ya están guardados. */
document.addEventListener('visibilitychange', () => { if (!document.hidden && !pedido && !document.querySelector('dialog[open]') && new Date().toDateString() !== hoy.toDateString()) location.reload(); });

/* ---------- Guirnalda del encabezado: siempre encendida, un foco Oro y uno Hielo ----------
   No depende de los 31 focos de abajo. Cada 2.4 s los colores se intercambian de golpe (clase "cambio", ver ciclo). */
function tender() {
  const g = $('guirnalda'), w = g.clientWidth, chico = w < 700, tramos = chico ? 3 : Math.max(4, Math.round(w / 260)), a = w / tramos, comba = chico ? 11 : 17, pts = [];
  const y = x => { const u = (x % a) / a; return 4 * comba * u * (1 - u); };
  let cable = `M0 0`; for (let i = 0; i < tramos; i++) cable += `Q${(i + .5) * a} ${2 * comba} ${(i + 1) * a} 0`;
  lista31.forEach(d => { const x = (d - .5) * w / 31; pts.push([d, x, y(x)]); });
  const e = Math.min(.62, w / 31 / 40);
  g.innerHTML = `<svg width="${w}" height="60" viewBox="0 0 ${w} 60"><path class="cable-g" d="${cable}"/>${pts.map(([d, x, h]) => `<g transform="translate(${(x - 20 * e).toFixed(1)} ${(h - 2).toFixed(1)}) scale(${e}) rotate(${((d * 29) % 13) - 6} 20 4)"><use href="#foco" width="40" height="60"/></g>`).join('')}</svg>`;
}

/* ---------- Personajes ---------- */
const FRASES = {
  zeus: ['En diciembre me jalaban. En enero me toca empujar.', 'Este trineo no trae motor. Ya lo busqué.', 'Subo un volcán entero y todavía me preguntan si hago cardio.', 'El gorro me lo quito el 31. Abajo vengo despeinado.'],
  a: ['Toda la vida jalando el trineo. Este mes pedí cambio de rutina.', '¿Cuántas te faltan en esa máquina? Es para un amigo. El amigo soy yo.', 'Mi banda es para el sudor. Bueno, también es por estilo.', 'Si ves una máquina libre en enero, corre. Yo ya voy corriendo.'],
  b: ['Hoy toca pierna. Y yo tengo cuatro.', 'Hay más gente en la polea que en la Sexta un domingo.', 'Devuelve los discos a su lugar. Zeus sí está viendo.', 'Dijimos «la última» hace tres series.']
};
const van = {zeus: 0, a: 0, b: 0};
const globo = document.createElement('p'); globo.className = 'globo'; globo.setAttribute('role', 'status'); document.body.append(globo);
let habla = null, calla = 0, sitio = {};
function decir(b) {
  const q = b.dataset.quien, f = FRASES[q][van[q]++ % FRASES[q].length];
  habla = b; globo.textContent = f; buscarSitio(); globo.classList.add('ver'); ubicarGlobo();
  b.classList.remove('brinca'); void b.offsetWidth; b.classList.add('brinca');
  clearTimeout(calla); calla = setTimeout(callar, 3200 + f.length * 55); marimba.toque(q === 'zeus' ? 0 : q === 'a' ? 4 : 7);
}
function callar() { habla = null; globo.classList.remove('ver'); }
const caja = e => { const q = e.getBoundingClientRect(); return {l: q.left, r: q.right, t: q.top, b: q.bottom}; };
const renglones = e => { const g = document.createRange(); g.selectNodeContents(e); return caja(g); };   /* solo lo que ocupan las letras */
/* Zeus no trae la cabeza en un grupo aparte: sale de la proporción de su dibujo. */
function cabeza(b) {
  const c = b.querySelector('.rn-cabeza'); if (c) return caja(c);
  const r = b.getBoundingClientRect(); return {l: r.left + r.width * .3, r: r.left + r.width * .57, t: r.top + r.height * .2, b: r.top + r.height * .55};
}
function medirGlobo(ancho) {
  globo.style.width = ''; globo.style.maxWidth = ancho + 'px'; const t = renglones(globo); globo.style.width = Math.ceil(t.r - t.l) + 29 + 'px';
  return [globo.offsetWidth, globo.offsetHeight];
}
/* En la portada el globo prueba sitios junto a la cabeza (encima, corrido a la derecha, a los lados) y se queda con el que menos tapa:
   la propia cara, el titular, el texto y el buscador pesan más; las otras caras y el escudo, menos. En el tren va siempre encima. */
function buscarSitio() {
  sitio = {lado: 'arriba', ancho: Math.min(270, innerWidth - 20)};
  if (habla.closest('.portada')) {
    const c = cabeza(habla), medio = (c.l + c.r) / 2, alto = (c.t + c.b) / 2, cruce = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
    const textos = [renglones($('titular')), renglones(document.querySelector('.portada-texto > p')), ...[...document.querySelectorAll('.portada .buscar,.portada .boton-linea')].filter(e => e.offsetWidth).map(caja)];
    const otros = [...gente.filter(p => p !== habla).map(cabeza), caja(document.querySelector('.escudo-temporada'))], piso = textos[2].b + 8;
    let menos = Infinity;
    const probar = (lado, ancho, donde) => {
      if (ancho < 120) return;
      const [w, h] = medirGlobo(ancho), [x, y] = donde(w, h), g = {l: x, r: x + w, t: y, b: y + h};
      if (x < 8 || g.r > innerWidth - 8 || y < 66 || g.b > innerHeight - 9) return;
      const peso = cruce(g, c) * 6 + textos.reduce((s, t) => s + cruce(g, t) * 3, 0) + otros.reduce((s, t) => s + cruce(g, t), 0) + 14 * Math.max(0, x - c.r, c.l - g.r);
      if (peso < menos) { menos = peso; sitio = {lado, ancho, dx: x - c.l, dy: y - c.t}; }
    };
    const sobre = h => c.t - h - 14;
    for (const a of [270, 200]) {
      probar('arriba', a, (w, h) => [entre(10, medio - w / 2, innerWidth - w - 10), sobre(h)]);
      for (const t of textos) probar('arriba', a, (w, h) => [t.r + 12, sobre(h)]);
      for (const y of [h => Math.min(alto - h / 2, innerHeight - h - 10), h => Math.min(piso, innerHeight - h - 10)]) {
        probar('der', Math.min(a, innerWidth - c.r - 26), (w, h) => [c.r + 17, y(h)]);
        probar('izq', Math.min(a, c.l - 26), (w, h) => [c.l - w - 17, y(h)]);
      }
    }
  }
  medirGlobo(sitio.ancho); globo.dataset.lado = sitio.lado;
}
function ubicarGlobo() {
  if (!habla) return;
  const c = cabeza(habla), w = globo.offsetWidth, h = globo.offsetHeight, medio = (c.l + c.r) / 2;
  if (c.b < 60 || c.t > innerHeight || c.r <= c.l) return callar();
  const fijo = sitio.dx !== undefined, x = fijo ? c.l + sitio.dx : entre(10, medio - w / 2, innerWidth - w - 10), y = fijo ? c.t + sitio.dy : Math.max(66, c.t - h - 14);
  const pico = sitio.lado === 'arriba' ? entre(16, medio - x - 10, w - 36) : entre(18, (c.t + c.b) / 2 - y, h - 18);
  globo.style.setProperty('--pico', pico + 'px'); globo.style.setProperty('--punta', entre(0, medio - x - pico + 24, 44) + 'px');
  globo.style.transform = `translate(${x}px,${y}px)`;
}
addEventListener('keydown', e => { if (e.key === 'Escape') callar(); });
document.addEventListener('click', e => { const b = e.target.closest('.perso'); if (b) decir(b); else if (habla) callar(); });

/* El tren que camina abajo: son los mismos dibujos de la portada. Zeus nunca sale dos veces en pantalla:
   mientras se ve la cuesta de la portada, o la cima del pie, el tren espera. */
const tren = document.createElement('div'); tren.className = 'tren'; tren.id = 'tren'; tren.setAttribute('role', 'group'); tren.setAttribute('aria-label', 'Zeus y los renos');
['b', 'zeus', 'a'].forEach(q => tren.append(document.querySelector(`#ladera [data-quien="${q}"]`).cloneNode(true)));
tren.insertAdjacentHTML('beforeend', '<button type="button" class="tren-quitar" aria-label="Quitar a Zeus y los renos" title="Quitar a Zeus y los renos"><span aria-hidden="true">×</span></button>');
document.querySelector('main').after(tren);
let quitado = leer('lf_personajes', 'si') === 'no', enPortada = true, enCima = false, tapa = false, x = 0, meta = 0, atras = false, antesT = 0, corre = false;
const estado = () => {
  const si = !quitado && !enPortada && !enCima && !(tapa && !tren.contains(document.activeElement));
  tren.classList.toggle('fuera', !si); $('traer').hidden = !quitado;
  if (!si) tren.classList.remove('anda');
  if (!si && habla && tren.contains(habla)) callar();
};
/* Un toque sobre una foto o un botón siempre es para la foto o el botón, aunque el tren vaya pasando encima. Con teclado (detail 0) habla el personaje. */
tren.addEventListener('click', e => {
  if (!e.detail || e.target.closest('.tren-quitar')) return;
  const abajo = document.elementsFromPoint(e.clientX, e.clientY).filter(n => !tren.contains(n)).map(n => n.closest('main :is(button,a,input,select),.pie :is(a,button)')).find(Boolean);
  if (abajo) { e.stopPropagation(); e.preventDefault(); abajo.focus({preventScroll: true}); abajo.click(); }
}, true);
tren.lastElementChild.addEventListener('click', () => { quitado = true; poner('lf_personajes', 'no'); callar(); estado(); });
$('traer').addEventListener('click', () => { quitado = false; poner('lf_personajes', 'si'); estado(); $('traer').blur(); });
new IntersectionObserver(e => { hay.classList.toggle('viva', e[0].isIntersecting); }).observe(hay);
new IntersectionObserver(e => { enPortada = e[0].isIntersecting; if (!enPortada) { medir(); x = meta = base; colocar(); tapa = true; if (!revisa) revisa = setTimeout(revisar, 60); } estado(); }, {rootMargin: '-60px 0px 0px'}).observe($('ladera').querySelector('.perso-zeus'));
new IntersectionObserver(e => { enCima = e[0].isIntersecting; estado(); }, {threshold: .35}).observe($('cima'));
/* Nunca se paran sobre un precio, un botón ni un texto: buscan el hueco libre más cercano.
   Si para llegar tendrían que cruzar uno, se agachan en la nieve y salen del otro lado; si no hay hueco, esperan agachados. */
let revisa = 0, base = 0, salto = 0, pasoTren = 0;
const DUROS = 'main :is(h2,h3,h4,p,dt,dd,button:not(.prod-foto):not(.perso),a,select,input),.pie :is(h2,p,a,button)';
function revisar() {
  revisa = 0; if (quitado || enPortada || enCima || salto) return;
  const w = tren.offsetWidth, tope = topeTren() - w, techo = innerHeight - tren.offsetHeight - parseFloat(getComputedStyle(tren).bottom) - 4;
  const enFranja = q => [...document.querySelectorAll(q)].map(e => e.getBoundingClientRect()).filter(r => r.width && r.bottom > techo && r.top < innerHeight - 10).map(r => [r.left - 8, r.right + 8]);
  /* Tampoco se paran encima de los envases de la tienda. */
  const duros = enFranja(DUROS + ',.prod-foto'), choca = (L, a, b) => L.some(([l, r]) => r > a && l < b);
  const hueco = L => [base, ...L.flatMap(([l, r]) => [l - w, r])].filter(v => v >= 0 && v <= tope && !choca(L, v + .5, v + w - .5)).sort((a, b) => Math.abs(a - base) - Math.abs(b - base))[0];
  /* Quieto no buscan hueco: se quedan en su sitio, y si ahí tapan algo, se esconden. */
  if (quieto()) { x = meta = base; colocar(); tapa = base > tope || choca(duros, base + .5, base + w - .5); return estado(); }
  const va = hueco(duros);
  if (va === undefined) { tapa = true; return estado(); }
  if (tapa || choca(duros, Math.min(x, va), Math.max(x, va) + w)) {
    tapa = true; estado(); salto = setTimeout(() => { salto = 0; tapa = false; x = meta = va; colocar(); estado(); revisa = setTimeout(revisar, 60); }, 300); return;
  }
  meta = va; caminar();
}
const topeTren = () => { const b = $('barra-pedido'); return innerWidth >= 700 && b.offsetWidth ? b.getBoundingClientRect().left - 12 : innerWidth - 4; };
function medir() {
  const alto = document.documentElement.scrollHeight - innerHeight;
  base = quieto() ? 8 : 8 + entre(0, scrollY / Math.max(1, alto), 1) * Math.max(0, topeTren() - tren.offsetWidth - 8);
}
function colocar() { tren.style.setProperty('--x', (x + pasoTren).toFixed(1) + 'px'); tren.classList.toggle('atras', atras); }
function andar(t) {
  const dt = Math.min(50, t - (antesT || t)) / 1000; antesT = t;
  const f = meta - x, paso = Math.sign(f) * Math.min(Math.abs(f), Math.max(26, Math.abs(f) * 2.2) * dt);
  if (Math.abs(f) < .6) { x = meta; corre = false; tren.classList.remove('anda'); colocar(); return; }
  atras = f < 0; x += paso; colocar(); tren.classList.toggle('anda', !tren.classList.contains('fuera') && !document.querySelector('dialog[open]')); if (habla) ubicarGlobo(); requestAnimationFrame(andar);
}
function mover_() {
  medir(); if (!revisa) revisa = setTimeout(revisar, 110);
}
/* La barra "Ver carrito" los sube o baja: al terminar se vuelve a mirar qué queda debajo. */
tren.addEventListener('transitionend', e => { if (e.target === tren && e.propertyName === 'bottom') mover_(); });
function caminar() {
  if (quieto()) { x = meta; return colocar(); }
  if (!corre && Math.abs(meta - x) > .6) { corre = true; antesT = 0; requestAnimationFrame(andar); }
}

/* ---------- Portada: profundidad y Zeus que sube con el desplazamiento ---------- */
/* Línea por donde se camina, en las coordenadas de cada dibujo: capa-4-ladera.svg (1600 x 900) y capa-4-ladera-movil.svg (800 x 1000). */
const CUESTA = {ancha: {w: 1600, h: 900, linea: [[0, 850], [500, 780], [1000, 660], [1600, 480]], zeus: [770, 870], a: 262, b: -285},
  angosta: {w: 800, h: 1000, linea: [[0, 860], [400, 790], [800, 660]], zeus: [358, 430], a: 258, b: -258}};
const alta = matchMedia('(max-width:759px), (max-aspect-ratio:1/1)');
const gente = [...document.querySelectorAll('#ladera .perso')];
function enCuesta(c, x) {
  const L = c.linea; let k = 0; while (k < L.length - 2 && x > L[k + 1][0]) k++;
  const [x0, y0] = L[k], [x1, y1] = L[k + 1], m = (y1 - y0) / (x1 - x0); return [y0 + m * (x - x0), Math.atan(m) * 57.3];
}
/* Productos medio enterrados: centro x, pie y, ancho (en las coordenadas de cada ladera) y giro. */
const NIEVE_X = {ancha: [[1040, 896, 122, -5], [1190, 872, 170, 4], [1352, 858, 118, -3], [1490, 822, 152, 6]], angosta: [[132, 1080, 124, -6], [312, 1040, 164, 4], [500, 1016, 118, -3], [676, 996, 154, 6]]};
function plantar() {
  const v = alta.matches ? 'angosta' : 'ancha', c = CUESTA[v];
  document.querySelectorAll('.enterrados li').forEach((l, i) => { const [x, y, w, g] = NIEVE_X[v][i]; Object.entries({'--ex': (x - w / 2) / c.w * 100, '--ey': (c.h - y) / c.h * 100, '--ew': w / c.w * 100}).forEach(([k, n]) => l.style.setProperty(k, n.toFixed(2))); l.style.setProperty('--er', g + 'deg'); });
}
function subir(p) {
  const c = CUESTA[alta.matches ? 'angosta' : 'ancha'], z = c.zeus[0] + (c.zeus[1] - c.zeus[0]) * p;
  gente.forEach(b => { const q = b.dataset.quien, x = q === 'zeus' ? z : z + c[q], [y, r] = enCuesta(c, x);
    b.style.setProperty('--px', (x / c.w * 100).toFixed(2)); b.style.setProperty('--py', ((c.h - y) / c.h * 100).toFixed(2)); b.style.setProperty('--pr', (r * (q === 'zeus' ? 1 : .6)).toFixed(2)); });
}
const capas = [...document.querySelectorAll('[data-fondo]')];
/* Ajuste al alto real de la ventana. En las bajas y anchas los volcanes se hunden hasta 70 px, para que la cumbre nevada (y = 408 en su dibujo) no quede
   detrás del titular. Y la punta de la erupción nunca topa con el buscador (celular) ni con la guirnalda (escritorio): si no hay alto, el Fuego sale más chico. */
const fuego = document.querySelector('.cl2-erupcion');
function medirFuego() {
  if (!fuego) return; hay.style.setProperty('--baja', '0px');
  const antes = fuego.ownerSVGElement.getBoundingClientRect(), baja = alta.matches ? 0 : entre(0, $('titular').getBoundingClientRect().bottom + 4 - antes.top - 408 * antes.width / 1600, 70);
  hay.style.setProperty('--baja', baja.toFixed(0) + 'px');
  const v = fuego.ownerSVGElement.getBoundingClientRect(), k = v.width / 1600, c = fuego.getBBox(), pie = v.top + (c.y + c.height) * k;
  const techo = alta.matches ? document.querySelector('.portada .buscar').getBoundingClientRect().bottom + 16 : hay.getBoundingClientRect().top + 66;
  fuego.style.setProperty('--fuego', entre(.3, (pie - techo) / (c.height * k * 1.05), 1).toFixed(3));
}
/* Al abrir, Zeus llega empujando hasta su lugar: una sola vez, un segundo y medio. */
let llega = 0, antesP = -1, movio = 0, pasito = 0;
function entrada() {
  if (quieto() || scrollY > 200) return;
  const t0 = performance.now(), dura = 1500; llega = -.55; fondo();
  requestAnimationFrame(function paso(t) { const u = quieto() ? 1 : entre(0, (t - t0) / dura, 1); llega = -.55 * (1 - u) ** 3; fondo(); if (u < 1) requestAnimationFrame(paso); });
}
function fondo() {
  const s = scrollY; if (s > innerHeight * 1.2) return;
  /* Quieto se congela donde iba: las capas no regresan y Zeus se queda en su último paso. */
  if (quieto()) return subir((antesP === -1 ? 0 : antesP) + pasito);
  capas.forEach(c => { c.style.translate = `0 ${(s * c.dataset.fondo * 3).toFixed(1)}px`; });
  const p = entre(0, s / 520, 1) + llega; subir(p + pasito);
  if (Math.abs(p - antesP) > .0015 && antesP !== -1) movio = performance.now();
  antesP = p;
}
/* En reposo: cada seis segundos Zeus gana tres pasos con los renos, y el peso del trineo se los cobra despacio.
   Lo mismo hace el tren de abajo cuando está parado. */
let reposo = 0;
function respirar(t) {
  if (!reposo) reposo = t + 3200;   /* primero termina de llegar */
  const u = t < reposo ? 6 : ((t - reposo) / 1000) % 6, pasa = u < 1.26, v = pasa ? (1 - Math.cos(Math.PI * u / 1.26)) / 2 : u < 2.6 ? 1 : u < 5 ? (1 + Math.cos(Math.PI * (u - 2.6) / 2.4)) / 2 : 0;
  const enCuesta_ = hay.classList.contains('viva'); if (!enCuesta_) $('ladera').classList.remove('anda');
  if (enCuesta_) {
    const n = v * .34; if (Math.abs(n - pasito) > .0005) { pasito = n; subir(antesP + pasito); }
    const anda = pasa || t - movio < 140; $('ladera').classList.toggle('anda', anda); if (anda) rociar(t);
  } else if (!corre && !tren.classList.contains('fuera')) {
    const n = v * 9 * (atras ? -1 : 1); if (Math.abs(n - pasoTren) > .05) { pasoTren = n; colocar(); if (habla) ubicarGlobo(); }
    tren.classList.toggle('anda', pasa);
  }
}
/* Nieve que levanta la punta del trineo al avanzar: rombos planos que saltan y caen. */
let polvo = [], rocio = 0;
function rociar(t) {
  if (t - rocio < (modesto ? 90 : 45) || polvo.length > 60) return; rocio = t;
  const c = CUESTA[alta.matches ? 'angosta' : 'ancha'], r = $('ladera').getBoundingClientRect(), k = r.width / c.w, z = c.zeus[0] + (c.zeus[1] - c.zeus[0]) * (antesP + pasito);
  const xx = z + gente.find(b => b.dataset.quien === 'zeus').offsetWidth / k * .43, f = alta.matches ? .6 : 1;
  for (let i = 0; i < 2; i++) polvo.push({x: r.left + xx * k, y: r.top + scrollY + (enCuesta(c, xx)[0] - 6) * k, fin: r.top + scrollY + (enCuesta(c, xx)[0] + 4) * k, vx: azar(-70, 60) * f, vy: azar(-200, -70) * f, r: azar(1.6, 4.4) * f, c: Math.random() < .6 ? NIEVE : HIELO, v: 0});
}
function caer(dt) {
  polvo = polvo.filter(q => q.v < .9 && q.y < q.fin);
  for (const q of polvo) { q.v += dt; q.vy += 430 * dt; q.x += q.vx * dt; q.y += q.vy * dt; const y = q.y - scrollY, r = q.r; cx.globalAlpha = 1; cx.fillStyle = q.c; cx.beginPath(); cx.moveTo(q.x, y - r); cx.lineTo(q.x + r, y); cx.lineTo(q.x, y + r); cx.lineTo(q.x - r, y); cx.fill(); }
}

/* ---------- Nieve ----------
   Tres planos en un solo lienzo que va detrás de los textos (z-index 1; el contenido lleva 2) y un segundo lienzo, bajito,
   donde se acumula. El plano cercano usa los copos dibujados de copos.svg. */
const cielo = document.createElement('canvas'), suelo = document.createElement('canvas');
cielo.className = 'nieve'; suelo.className = 'nieve-suelo'; [cielo, suelo].forEach(c => { c.setAttribute('aria-hidden', 'true'); document.body.append(c); });
const cx = cielo.getContext('2d'), sx = suelo.getContext('2d');
const HIELO = color('--hielo'), SOMBRA = color('--sombra-nieve'), NIEVE = color('--nieve');
const modesto = (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4;
let W = 0, H = 0, R = 1, copos = [], calma = [], montes = [], ANCHO = 14, TOPE = 24, viento = 0, dibujos = [], ultimo = 0, cuadro = 0, lento = 0, factor = 1;
const azar = (a, b) => a + Math.random() * (b - a);
/* Cada símbolo se pasa una sola vez a un lienzo chico; después solo se copia. */
document.querySelectorAll('#copos symbol').forEach((s, n) => {
  const [, , w, h] = (s.getAttribute('viewBox') || '0 0 40 40').split(/\s+/).map(Number), i = new Image();
  i.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 72; c.getContext('2d').drawImage(i, 0, 0, 72, 72); dibujos[n] = c; if (quieto()) nevar(0); };
  i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="${s.getAttribute('viewBox') || `0 0 ${w} ${h}`}" color="${HIELO}">${s.innerHTML}</svg>`);
});
function copo(plano, alInicio) {
  const c = {plano, x: Math.random() * W, y: alInicio ? Math.random() * H : -30, f: Math.random() * 6.28};
  if (plano === 0) { c.r = azar(.7, 1.5); c.v = azar(12, 20); }
  else if (plano === 1) { c.r = azar(1.8, 3.2); c.v = azar(26, 42); }
  else { c.r = azar(8, 15); c.v = azar(38, 60); c.n = Math.random() < .75 ? Math.floor(Math.random() * 2) : 3;   /* copo-3 y copo-5 no se usan: chicos parecen íconos rotos */ c.g = azar(-.5, .5); c.op = 0; }
  return c;
}
function sembrar() {
  const a = W * H, m = (modesto ? .5 : 1) * factor, n = [Math.min(70, a / 15000), Math.min(42, a / 26000), Math.min(16, a / 62000)].map(v => Math.round(v * m));
  copos = n.flatMap((k, p) => Array.from({length: k}, () => copo(p, true)));
}
function medida() {
  W = innerWidth; H = innerHeight; R = Math.min(modesto ? 1 : 1.5, devicePixelRatio || 1);
  cielo.width = W * R; cielo.height = H * R; cx.setTransform(R, 0, 0, R, 0, 0);
  TOPE = W < 700 ? 16 : 24; const h = TOPE + 14; suelo.style.height = h + 'px'; suelo.width = W * R; suelo.height = h * R; sx.setTransform(R, 0, 0, R, 0, 0);
  const n = Math.ceil(W / ANCHO) + 2; if (montes.length !== n) montes = Array.from({length: n}, (_, i) => TOPE * (.42 + .2 * Math.sin(i * .37) + .1 * Math.sin(i * 1.3)));
  calma = [document.querySelector('.portada-texto > p'), $('titular'), document.querySelector('.portada .buscar'), document.querySelector('.portada .boton-linea'), document.querySelector('.escudo-temporada'), ...document.querySelectorAll('.enterrados li')].map(e => { const t = e.getBoundingClientRect(); return {l: t.left - 14, r: t.right + 14, a: t.top + scrollY - 12, b: t.bottom + scrollY + 12}; });
  sembrar(); pintarSuelo();
}
function pintarSuelo() {
  const h = TOPE + 14, y = i => h - montes[i]; sx.clearRect(0, 0, W, h);
  const perfil = (baja, c, cada) => { sx.fillStyle = c; sx.beginPath(); sx.moveTo(0, h); for (let i = 0; i < montes.length; i += cada) sx.lineTo(i * ANCHO, y(i) + baja); sx.lineTo(W + ANCHO, h); sx.fill(); };
  perfil(-1.5, SOMBRA, 1); perfil(0, NIEVE, 1); perfil(TOPE * .42, HIELO, 3);
}
function nevar(t) {
  const q = quieto(), dt = q ? 0 : Math.min(.05, (t - ultimo) / 1000 || .016); ultimo = t;
  viento = 14 * Math.sin(t / 7300) + 9 * Math.sin(t / 2900 + 1.7);
  cx.clearRect(0, 0, W, H);
  const s = scrollY, arriba = s < H * .85; nieveArriba = arriba;
  /* Quieta, la nieve no se redibuja al bajar por la portada: se quita todo copo que algún texto pueda alcanzar. */
  const calmo = (x, y) => arriba && calma.some(z => x > z.l && x < z.r && (q ? y - s > z.a - H * .85 && y - s < z.b : y > z.a && y < z.b));
  for (const c of copos) {
    c.y += c.v * dt; c.x += (viento * (.3 + c.plano * .45) + Math.sin(t / 1400 + c.f) * (4 + c.plano * 5)) * dt;
    if (c.x < -30) c.x = W + 25; else if (c.x > W + 30) c.x = -25;
    if (!q && c.y > H - (c.plano ? 8 : 0)) { if (c.plano) posar(c.x, c.plano === 2 ? 3.4 : 1.3); Object.assign(c, copo(c.plano)); }
    if (c.plano === 2 || calmo(c.x, c.y + s)) continue;
    cx.fillStyle = c.plano ? HIELO : SOMBRA; cx.globalAlpha = c.plano ? (arriba ? .8 : .3) : (arriba ? .6 : .35);
    const r = c.r; cx.beginPath(); cx.moveTo(c.x, c.y - r); cx.lineTo(c.x + r, c.y); cx.lineTo(c.x, c.y + r); cx.lineTo(c.x - r, c.y); cx.fill();
  }
  if (dibujos.length) for (const c of copos) if (c.plano === 2) {
    const enTexto = calmo(c.x, c.y + s), quiere = !arriba ? (c.n < 2 ? .26 : 0) : enTexto ? 0 : .95;
    c.op = q ? quiere : c.op + (quiere - c.op) * .08; cx.globalAlpha = c.op; cx.save(); cx.translate(c.x, c.y); cx.rotate(c.f + (q ? 0 : t) / 1000 * c.g); if (dibujos[c.n]) cx.drawImage(dibujos[c.n], -c.r, -c.r, c.r * 2, c.r * 2); cx.restore();
  }
  caer(dt); cx.globalAlpha = 1;
}
let nieveArriba = true;
function posar(x, cuanto) { const i = Math.round(x / ANCHO); if (montes[i] !== undefined) montes[i] = Math.min(TOPE, montes[i] + cuanto); }
function asentar() {
  for (let i = 0; i < montes.length; i++) { const a = montes[i - 1] ?? montes[i], b = montes[i + 1] ?? montes[i]; montes[i] += (a + b - 2 * montes[i]) * .02; if (montes[i] < TOPE * .5) montes[i] += .012; }
  /* La pala del trineo abre camino: baja la nieve donde va y la deja amontonada adelante. */
  if (!tren.classList.contains('fuera') && innerWidth >= 700 || (!tren.classList.contains('fuera') && $('barra-pedido').hidden)) {
    const r = tren.querySelector('.perso-zeus').getBoundingClientRect(), l = Math.floor(r.left / ANCHO), d = Math.ceil(r.right / ANCHO), punta = atras ? l - 1 : d + 1;
    for (let i = l; i <= d; i++) if (montes[i] !== undefined) montes[i] += (TOPE * .16 - montes[i]) * .06;
    if (tren.classList.contains('anda') && montes[punta] !== undefined) montes[punta] = Math.min(TOPE, montes[punta] + .5);
  }
}
let luz = 0;
function ciclo(t) {
  cuadro = 0; if (document.hidden || quieto()) return;
  if (t - ultimo < 10) { cuadro = requestAnimationFrame(ciclo); return; }   /* pantallas de 120 Hz o más: menos cuadros, misma nieve y menos batería */
  if (!document.querySelector('dialog[open]')) {
    const d = t - ultimo; if (d < 200) lento = lento * .96 + d * .04;
    if (lento > 26 && factor > .3) { factor *= .7; lento = 16; sembrar(); }   /* equipo modesto: menos copos */
    respirar(t); nevar(t); asentar(); pintarSuelo();
    if (t - luz > 2400) { luz = t; if (scrollY < 200) $('guirnalda').classList.toggle('cambio'); }
  } else { ultimo = t; $('ladera').classList.remove('anda'); tren.classList.remove('anda'); }
  cuadro = requestAnimationFrame(ciclo);
}
const arrancar = () => { if (!cuadro && !document.hidden) { ultimo = performance.now(); if (quieto()) { nevar(ultimo); pintarSuelo(); } else cuadro = requestAnimationFrame(ciclo); } };
document.addEventListener('visibilitychange', () => { document.hidden ? (cancelAnimationFrame(cuadro), cuadro = 0) : arrancar(); });
/* "Pausar movimiento": botón en la barra, en el menú y en el pie. Detiene nieve, luces, pasos, Fuego y la cinta de marcas. */
function aquietar() {
  document.documentElement.classList.toggle('pausa', pausa);
  document.querySelectorAll('[data-pausa]').forEach(b => { const t = pausa ? 'Reanudar movimiento' : 'Pausar movimiento', s = b.querySelector('[data-pausa-t]'); if (s) s.textContent = t; else { b.setAttribute('aria-label', t); b.title = t; } });
  cancelAnimationFrame(cuadro); cuadro = 0;
  if (quieto()) { pasoTren = llega = 0; polvo = []; clearTimeout(salto); salto = 0; $('ladera').classList.remove('anda'); tren.classList.remove('anda'); colocar(); }
  fondo(); arrancar(); mover_();
}
document.querySelectorAll('[data-pausa]').forEach(b => b.addEventListener('click', () => { pausa = !pausa; poner(SK_PAUSA, pausa); aquietar(); }));
reducido.addEventListener('change', aquietar);

/* ===== LA PERSECUCIÓN ===== El video corre solo a la vista, y se detiene con la pausa o con movimiento reducido. */
{
  const v = document.getElementById('persecucion');
  let visible = false;
  const correr = () => { if (visible && !quieto()) v.play().catch(() => {}); else v.pause(); };
  new IntersectionObserver(e => { visible = e[0].isIntersecting; correr(); }, {threshold: .15}).observe(v);
  new MutationObserver(correr).observe(document.documentElement, {attributeFilter: ['class']});
  reducido.addEventListener('change', correr);
}

/* ---------- Marimba ----------
   Melodía original de 16 compases en 6/8, hecha con WebAudio: nada se descarga. Apagada hasta que alguien toque el botón. */
const marimba = (() => {
  let ac, salida, suena = false, sigue = 0, i = 0, reloj = 0;
  const CORCHEA = .235, N = m => 440 * 2 ** ((m - 69) / 12);
  /* Seis corcheas por compás. Número = nota MIDI; 0 = silencio. La segunda voz va una tercera o sexta abajo, como en la marimba doble. */
  const MELODIA = [
    [67, 0, 71, 74, 0, 71], [76, 0, 74, 71, 0, 67], [69, 0, 72, 74, 0, 72], [71, 69, 0, 66, 0, 0],
    [69, 0, 72, 78, 0, 74], [76, 74, 72, 69, 0, 66], [67, 0, 71, 74, 71, 74], [79, 0, 0, 74, 0, 0],
    [77, 0, 74, 71, 0, 74], [76, 0, 72, 67, 0, 72], [76, 77, 76, 72, 0, 69], [74, 0, 71, 67, 0, 71],
    [72, 0, 69, 66, 0, 69], [74, 72, 0, 69, 66, 0], [67, 71, 74, 79, 0, 74], [67, 0, 0, 0, 0, 0]];
  const SEGUNDA = [[62, 67], [67, 62], [66, 66], [62, 62], [66, 69], [69, 62], [62, 67], [71, 71], [71, 67], [67, 64], [72, 64], [67, 62], [69, 62], [66, 62], [62, 71], [59, 0]];
  const BAJO = [[43, 50, 55], [43, 50, 55], [38, 54, 57], [38, 54, 57], [38, 54, 60], [38, 54, 60], [43, 50, 55], [43, 50, 55],
    [43, 53, 59], [48, 52, 55], [48, 52, 57], [43, 50, 55], [38, 54, 57], [38, 54, 60], [43, 50, 55], [43, 50, 0]];
  function nota(m, t, v, largo) {
    if (!m) return; const f = N(m);
    /* Tecla de hormigo: fundamental, el armónico 4 y un golpe breve de baqueta. */
    [[1, 1, largo], [3.98, .2, largo * .28], [9.6, .05, .05]].forEach(([k, a, d]) => {
      if (f * k > 9000) return; const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f * k;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * a, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(salida); o.start(t); o.stop(t + d + .03); });
  }
  function compas(n, t) {
    MELODIA[n].forEach((m, k) => nota(m, t + k * CORCHEA, k % 3 ? .15 : .2, .85));
    SEGUNDA[n].forEach((m, k) => nota(m, t + k * 3 * CORCHEA, .1, .8));
    BAJO[n].forEach((m, k) => { nota(m, t + k * 2 * CORCHEA, k ? .1 : .22, k ? .6 : 1.3); });
  }
  const programar = () => { while (sigue < ac.currentTime + .6) { compas(i, sigue); sigue += 6 * CORCHEA; i = (i + 1) % MELODIA.length; } };
  const abrir = (c = new (window.AudioContext || window.webkitAudioContext)()) => { ac = c; salida = ac.createGain(); salida.gain.value = .55; const f = ac.createDynamicsCompressor(); salida.connect(f).connect(ac.destination); };
  const botones = document.querySelectorAll('[data-musica]');
  function poner(on) {
    if (on && !ac) abrir(); suena = on; clearInterval(reloj);
    if (on) { ac.resume(); sigue = ac.currentTime + .08; i = 0; programar(); reloj = setInterval(programar, 200); } else if (ac) ac.suspend();
    botones.forEach(b => { b.setAttribute('aria-pressed', on); if (b.id) b.title = on ? 'Quitar la marimba' : 'Poner la marimba de enero'; });
  }
  botones.forEach(b => b.addEventListener('click', () => poner(!suena)));
  document.addEventListener('visibilitychange', () => { if (!suena) return; clearInterval(reloj); if (document.hidden) ac.suspend(); else { ac.resume(); sigue = Math.max(sigue, ac.currentTime + .05); reloj = setInterval(programar, 200); } });
  const ESCALA = [67, 69, 71, 74, 76, 79, 81, 83, 86];
  return {toque(n) { if (suena) nota(ESCALA[n % ESCALA.length] + 12, ac.currentTime + .01, .3, .9); }, largo: MELODIA.length * 6 * CORCHEA,
    async ensayo() { const c = new OfflineAudioContext(1, 44100 * 24, 44100); abrir(c); MELODIA.forEach((_, n) => compas(n, n * 6 * CORCHEA)); const r = await c.startRendering(); ac = null; return r; }};
})();
window.LF_ENERO = {marimba, dia, estadoNieve: () => ({copos: copos.length, factor, alto: Math.max(...montes)})};

/* ---------- Arranque ---------- */
let pide = 0;
addEventListener('scroll', () => { if (pide) return; pide = requestAnimationFrame(() => { pide = 0; fondo(); mover_(); ubicarGlobo(); document.documentElement.classList.toggle('bajo', scrollY > 140); if (quieto() && nieveArriba !== scrollY < H * .85) nevar(0); }); }, {passive: true});
let ajusta = 0, anchoAntes = innerWidth;
addEventListener('resize', () => { clearTimeout(ajusta); ajusta = setTimeout(() => { if (innerWidth !== anchoAntes || Math.abs(innerHeight - H) > 140) { anchoAntes = innerWidth; tender(); plantar(); medida(); medirFuego(); fondo(); if (quieto()) arrancar(); } mover_(); }, 160); });
tender(); pintarFocos(); plantar(); medida(); medirFuego(); mover_(); estado(); aquietar(); entrada();
document.fonts.ready.then(() => { medida(); medirFuego(); if (quieto()) arrancar(); });
document.documentElement.classList.add('lista');
})();
