/* ===== TEMPORADA =====
   Un solo interruptor para toda la web de enero.
   true  = nieve, Zeus y los renos, guirnalda y los 31 focos, escudo con gorro, marimba y la escena de la cuesta.
   false = todo eso se apaga y queda la portada sobria con el escudo oficial y la foto del coach.
   La tienda, los precios, el carrito y el pedido por WhatsApp no cambian en ningún caso.
   Para apagarla: escribir false aquí y guardar. (Opcional: quitar class="temporada" de la etiqueta <html> de index.html,
   para que la portada de enero no alcance a verse al cargar.) */
const TEMPORADA = true;

/* ===== AJUSTES =====
   PROMO: descuento por producto en el carrito. 0 = sin promoción y sin ninguna mención en la página.
   Para volver a activar el 10 % del sitio anterior: const PROMO = .10; */
const PROMO = 0;
/* RECARGO_CE: recargo por pago contra entrega, .04 = 4 %, igual que en el sitio anterior.
   Si cambia, cambiar también el "4 %" escrito en index.html (condiciones, Cómo pedir, ficha y carrito). */
const RECARGO_CE = .04;
const WA = 'https://wa.me/50257155488';
const POR_PAGINA = 24;
/* Muestra de cada categoría al abrir la tienda: una fila en cada tamaño. */
const CELULAR = matchMedia('(max-width:759px)');
const porCategoria = () => CELULAR.matches ? 2 : 4;

/* Productos con los que abre la tienda ("Ocho para empezar"; si cambia la cantidad, cambiar el título aquí abajo y en index.html): ocho marcas y precios distintos,
   solo creatinas y proteínas cuya foto muestra la misma presentación. No son "más vendidos". */
const PARA_EMPEZAR = [
  'NUTREX|Creatina Nutrex|60 SERV', 'MUSCLETECH|Nitro-Tech Whey Protein|4 LBS',
  'GAT SPORT|Creatina GAT Sport|60 SERV', 'BIRDMAN|Fitmingo|1.7 KG · 50 SERV',
  'BPI SPORT|Creatina BPI Sport|60 SERV', 'RONNIE COLEMAN|King Whey|5 LBS',
  'OPTIMUM NUTRITION|Creatina Micronizada ON|120 SERV', 'DYMATIZE|ISO 100|5 LBS'];
/* La foto no corresponde a la presentación: se avisa en la tienda y en la ficha. Al cambiar la foto, quitar de aquí. */
const FOTO_REFERENCIA = new Set([
  'INSANE LABZ|Psychotic Red|60 SERV', 'MUSCLETECH|Hydroxycut Hardcore Elite|110 CAPS', 'META NUTRITION|Full Protein|5 LBS · 65 SERV', 'RONNIE COLEMAN|Creatina Ronnie Coleman|120 SERV',   /* etiqueta distinta o sello ajeno */
  'BPI SPORT|ISO HD|4.4 LBS', 'OPTIMUM NUTRITION|Amino Energy + Electrolitos|30 SERV',   /* la etiqueta de la foto dice 4.9 lb */
  'NUTREX|Lipo 6 Black|120 CAPS', 'NUTREX|BCAA 6000|35 SERV', "RAW|Christopher's Secret Stuff|40 SERV", 'RAW|Creatina RAW|100 SERV',
  'DRAGON PHARMA|Omega 3 Dragon|90 CAPS', 'DRAGON PHARMA|Hydra|120 CAPS', 'DRAGON PHARMA|Creatina Dragon Pharma (todos los sabores)|45 SERV',
  'META NUTRITION|Creatina Meta Nutrition|50 SERV', 'META NUTRITION|Creatina Meta Nutrition|200+10 SERV', 'META NUTRITION|Creatina Meta Nutrition|140+10 SERV',
  'MUTANT|Creakong (creatina)|250 SERV', 'OPTIMUM NUTRITION|Creatina Micronizada ON|60 SERV', 'OPTIMUM NUTRITION|Creatina Micronizada ON|240 SERV',
  'OPTIMUM NUTRITION|Gold Standard 100% Whey|10 LBS',
  'OPTIMUM NUTRITION|Gold Standard 100% Whey|5 LBS'   /* la foto trae el sello de otra tienda: no destacarla */
]);
/* Polvos cuya etiqueta en la foto dice "sin sabor" o "unflavored": no se pregunta el sabor.
   Las cápsulas, tabletas, sobres y packs tampoco lo llevan (ver llevaSabor). */
const SIN_SABOR = new Set([
  'BIRDMAN|Creatina Birdman|90 SERV', 'BPI SPORT|Creatina BPI Sport|60 SERV', 'BPI SPORT|Creatina BPI Sport|120 SERV',
  'DRAGON PHARMA|Creatina Dragon Pharma|60 SERV', 'DRAGON PHARMA|Creatina Dragon Pharma|200 SERV', 'DRAGON PHARMA|Glutamina Dragon|60 SERV',
  'DYMATIZE|Creatina Dymatize|60 SERV', 'EVOGEN|Creatina Evogen|60 SERV', 'GAT SPORT|Creatina GAT Sport|60 SERV', 'GAT SPORT|Creatina GAT Sport|200 SERV',
  'META NUTRITION|Creatina Meta Nutrition|100 SERV', 'META NUTRITION|Creatina Creapure Meta Nutrition|60 SERV', 'META NUTRITION|BCAA Powder|60 SERV',
  'META NUTRITION|Citrulina Meta|100 SERV', 'META NUTRITION|Beta Alanina Meta|100 SERV', 'MUSCLETECH|Creatina MuscleTech|80 SERV',
  'MUTANT|Creakong (creatina)|75 SERV', 'NUTREX|Creatina Nutrex|200 SERV', 'NUTREX|Creatina Nutrex|80 SERV', 'NUTREX|Creatina Nutrex|60 SERV',
  'OPTIMUM NUTRITION|Creatina Micronizada ON|120 SERV', 'RAW|Creatina RAW|30 SERV',
  'RONNIE COLEMAN|Creatina Ronnie Coleman|120 SERV', 'RONNIE COLEMAN|Creatina Ronnie Coleman|400 SERV']);
/* Servicios que trae la presentación ("60 SERV", "1.7 KG · 50 SERV", "200+10 SERV"). 0 = la presentación no los indica. */
const servicios = p => { const m = p.match(/(\d+)(?:\+(\d+))? SERV/); return m ? +m[1] + +(m[2] || 0) : 0; };
const llevaSabor = x => !/CAPS|TABS|SOBRES|PACKS/.test(x.p) && !SIN_SABOR.has(x.k);

const $ = i => document.getElementById(i);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const q$ = n => 'Q' + n.toLocaleString('en-US', {minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2});
const porServicio = x => x.s ? 'Q' + (x.a / x.s).toFixed(2) + ' por servicio' : '';
const plano = t => (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const OBJETIVOS = {
  musculo: ['Ganar músculo', 'músculo proteina'],
  peso: ['Subir de peso', 'ganador masa peso'],
  fuerza: ['Fuerza', 'creatina'],
  energia: ['Energía pre-entreno', 'pre entreno preentreno energia'],
  grasa: ['Quemar grasa', 'quemador de grasa'],
  recup: ['Recuperación y rendimiento', 'aminoacidos bcaa'],
  salud: ['Salud y bienestar', 'salud bienestar vitaminas omega']
};
/* Presupuesto: los conteos salen de los datos. */
const PRESUPUESTOS = {
  'hasta-300': ['Hasta Q300', x => x.a <= 300],
  '301-500': ['De Q301 a Q500', x => x.a > 300 && x.a <= 500],
  'mas-500': ['Más de Q500', x => x.a > 500]
};
/* Categorías en el orden en que salen en la tienda, con su objetivo y qué es en palabras llanas. El modo de uso es el de la etiqueta. */
const ETIQUETA = 'Revisa el modo de uso en la etiqueta del producto.';
const CATEGORIAS = {
  'Proteínas': ['musculo', 'Proteína en polvo para completar la que comes en el día.'],
  'Proteínas veganas': ['musculo', 'Proteína de origen vegetal para completar la que comes en el día.'],
  'Mass gainers': ['peso', 'Combina carbohidratos y proteína. Suma calorías a lo que ya comes.'],
  'Creatinas': ['fuerza', 'Se usa en entrenos de fuerza y esfuerzos cortos.'],
  'Pre-entrenos': ['energia', 'Se toma antes de entrenar. Muchos contienen cafeína: evita tomarlos de noche.'],
  'Quemadores': ['grasa', 'Muchos contienen cafeína: no excedas la dosis de la etiqueta. No reemplazan la comida ni el entreno.'],
  'Aminoácidos': ['recup', 'Se toman alrededor del entreno, según la etiqueta.'],
  'Rendimiento': ['recup', 'Complementos para entrenar. Cada uno trae ingredientes distintos.'],
  'Omega 3': ['salud', 'Ácidos grasos omega 3.'],
  'Multivitamínicos': ['salud', 'Vitaminas y minerales. No sustituyen una comida variada.'],
  'Bienestar': ['salud', 'Cada producto trae ingredientes distintos. Pregúntanos si tienes duda.'],
  'Otros': ['salud', 'Cada producto trae ingredientes distintos. Pregúntanos si tienes duda.']
};
const ORDEN_CAT = Object.keys(CATEGORIAS);
const NOMBRE_CAT = {'Mass gainers': 'Ganadores de peso', 'Otros': 'Otros suplementos'};
const nombreCat = c => NOMBRE_CAT[c] || c;
const LOS = ['Mass gainers', 'Pre-entrenos', 'Quemadores', 'Aminoácidos', 'Multivitamínicos'];
/* "Ver las 30 creatinas"; las categorías que no son un plural contable dicen "Ver los 11 de Rendimiento". */
const verCat = (c, n) => ['Rendimiento', 'Bienestar', 'Omega 3', 'Otros'].includes(c) ? `Ver los ${n} de ${nombreCat(c)}` : `Ver ${LOS.includes(c) ? 'los' : 'las'} ${n} ${nombreCat(c).toLowerCase()}`;
const MARCAS = {
  'BIRDMAN': ['Birdman'], 'BPI SPORT': ['BPI Sport', 'f01622da4f03'], 'DRAGON PHARMA': ['Dragon Pharma', '6913025c83fe'],
  'DYMATIZE': ['Dymatize'], 'EVOGEN': ['Evogen'], 'GAT SPORT': ['GAT Sport'], 'INSANE LABZ': ['Insane Labz', '358398a2f319'],
  'META NUTRITION': ['Meta Nutrition', '89b6cccecb4d'], 'MUSCLEMEDS': ['MuscleMeds', '9e5e0897a6c8'], 'MUSCLETECH': ['MuscleTech', '0c4fab1db8ee'],
  'MUTANT': ['Mutant', '80daa2c9a1bd'], 'NUTREX': ['Nutrex', '75d8d881a4fe'], 'OPTIMUM NUTRITION': ['Optimum Nutrition', 'cdca5d401914'],
  'RAW': ['RAW'], 'RONNIE COLEMAN': ['Ronnie Coleman', '63d3da21a912'], 'UNIVERSAL': ['Universal', 'd12811ea318d']
};
const marca = n => (MARCAS[n] || [n])[0];
/* La presentación se escribe completa solo en pantalla; el pedido usa el dato original. */
const pres = p => p.replace(/SERV/g, 'servicios').replace(/CAPS/g, 'cápsulas').replace(/TABS/g, 'tabletas').replace(/SOBRES/g, 'sobres').replace(/PACKS/g, 'packs').replace(/LBS/g, 'lb').replace(/KG/g, 'kg').replace(/ML/g, 'ml').replace(' · ', ', ');

/* ===== PRODUCTOS ===== */
const P = [], KI = {};
CATALOGO.forEach(b => b.s.forEach(s => s.r.forEach(r => {
  const k = b.n + '|' + r[0] + '|' + r[1], g = CATEGORIAS[s.n][0];
  KI[k] = P.length;
  P.push({i: P.length, b: b.n, n: r[0], p: r[1], a: r[2], s: servicios(r[1]), k, c: s.n, g, t: plano([b.n, r[0], r[1], pres(r[1]), s.n, OBJETIVOS[g].join(' ')].join(' '))});
})));

/* ===== CARRITO (misma llave que el sitio anterior, para no perder carritos guardados) ===== */
const SK = 'lfc_pub';
let cart = {}, previo = null;
try { cart = JSON.parse(localStorage.getItem(SK)) || {}; } catch (e) {}
if (typeof cart !== 'object' || Array.isArray(cart)) cart = {};
/* Lo demás del pedido (entrega, pago, dirección, nombre, sabores y número) va en su propia llave; lfc_pub no cambia. */
const DK = 'lfc_pub_datos';
let datos = {};
try { datos = JSON.parse(localStorage.getItem(DK)) || {}; } catch (e) {}
/* Sin saltos de línea ni medios caracteres: con uno suelto, encodeURIComponent falla y el pedido no sale. */
const texto = (v, n) => typeof v === 'string' ? v.slice(0, n).replace(/[\u0000-\u001f]|\p{Cs}/gu, ' ') : '';
let sabores = {};
Object.keys(KI).forEach(k => { const v = texto(datos.sab && datos.sab[k], 40); if (v) sabores[k] = v; });
let pago = datos.pg === 'ce' ? 'ce' : 'tr';   /* lo que escogió la persona: departamentos lo tapa, no lo borra */
let numero = datos.num && typeof datos.num.n === 'string' && /^LF-\d{6}-\d{4}$/.test(datos.num.n) ? datos.num : null;
let enviado = false, quitado = null;
const guardarDatos = () => { try { localStorage.setItem(DK, JSON.stringify({ze: val('ze'), pg: pago, ad: $('ad').value, nm: $('nm').value, sab: sabores, num: numero})); } catch (e) {} };
/* Se llama en cada cambio del carrito: el número, el aviso de enviado y el "Quitaste" dejan de valer. */
const guardar = () => { numero = null; enviado = false; quitado = null; try { localStorage.setItem(SK, JSON.stringify(cart)); } catch (e) {} guardarDatos(); };
/* Un número por carrito: el mismo en el mensaje y en el ticket mientras no cambie el contenido. */
function numeroPedido() {
  const f = JSON.stringify(calc().l.map(x => [x.k, x.q])), d = new Date(), z = n => String(n).padStart(2, '0');
  if (!numero || numero.f !== f) { numero = {f, n: 'LF-' + z(d.getFullYear() % 100) + z(d.getMonth() + 1) + z(d.getDate()) + '-' + z(d.getHours()) + z(d.getMinutes())}; guardarDatos(); }
  return numero.n;
}
function calc() {
  const l = Object.keys(cart).filter(k => k in KI && cart[k] > 0).map(k => {
    const x = P[KI[k]], q = cart[k], lt = x.a * q, d = Math.round(lt * PROMO);
    return {...x, q, lt, d, net: lt - d};
  });
  const s = f => l.reduce((a, x) => a + f(x), 0);
  return {l, u: s(x => x.q), dsc: s(x => x.d), tot: s(x => x.net)};
}

/* ===== PRODUCTOS EN LA TIENDA ===== */
const cantidad = x => {
  const q = cart[x.k] || 0, n = esc(x.n + ', ' + pres(x.p));
  return `<div class="cant${q ? ' con' : ''}" data-i="${x.i}"><button type="button" class="agregar" data-a="1" aria-label="Agregar ${n}"><span>Agregar</span><i aria-hidden="true">+</i></button><div class="pasos"><button type="button" data-a="-1" aria-label="Quitar uno: ${n}">−</button><b>${q}</b><button type="button" data-a="1" aria-label="Agregar uno más: ${n}">+</button></div></div>`;
};
const pieza = x => `<article class="prod"><button type="button" class="prod-foto" data-ver="${x.i}" aria-label="Ver ${esc(x.n)} en grande"><img src="${FOTOS[x.k]}" alt="${esc(x.n + ' de ' + marca(x.b))}" width="480" height="480" loading="lazy" decoding="async"></button><p class="precio">${q$(x.a)}</p><div class="prod-texto"><h4>${esc(x.n)}</h4><p>${esc(marca(x.b))}, ${esc(pres(x.p))}</p>${x.s ? `<p class="serv">${porServicio(x)}</p>` : ''}${FOTO_REFERENCIA.has(x.k) ? '<p class="ref">Foto de referencia; confirma la presentación</p>' : ''}<div class="prod-compra">${cantidad(x)}</div></div></article>`;

/* ===== FILTROS ===== */
/* q búsqueda, g objetivo, m presupuesto, b marca, c categoría, o orden, todo = lista completa en vez de la selección de inicio */
const F = {q: '', g: '', m: '', b: '', c: '', o: 'cat', n: POR_PAGINA, todo: false};
let lista = [];
const cuenta = f => P.filter(f).length;
/* Cada objetivo se ve con un envase real de esa parte de la tienda (assets/objetivos/); la etiqueta dice cuántos productos hay. "Ver todo" es un disco de pesas. */
const DISCO = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" class="disco-1"/><circle cx="50" cy="50" r="46.5" class="disco-2"/><path class="disco-3" d="M12 41C15 25 27 12 42 8l1 4C30 16 20 26 16 42ZM72 10c8 4 14 10 18 18l-4 2C82 22 77 17 70 13Z"/><circle cx="50" cy="50" r="25.5" class="disco-1"/><circle cx="50" cy="50" r="23" class="disco-4"/><path class="disco-1" d="M31 46a19 19 0 0 1 8-11l5 8-4 5ZM69 46a19 19 0 0 0-8-11l-5 8 4 5ZM39 66a19 19 0 0 0 22 0l-6-7H45Z"/><circle cx="50" cy="50" r="9.5" class="disco-1"/><circle cx="50" cy="50" r="7" class="disco-6"/><circle cx="50" cy="50" r="3" class="disco-1"/></svg>`;
const disco = (g, t, n) => `<li><a href="#resultados" data-g="${g}"><span class="disco">${g ? `<img src="assets/objetivos/${g}.webp" alt="" height="300">` : `<span class="disco-c">${DISCO}</span>`}</span><span class="disco-t"><b>${n}</b> <span class="solo-lector">productos: </span><span>${t}</span></span></a></li>`;
$('objetivos').innerHTML = Object.entries(OBJETIVOS).map(([g, v]) => disco(g, v[0], cuenta(x => x.g === g))).join('') + disco('', 'Ver todo', P.length);
$('presupuestos').innerHTML = Object.entries(PRESUPUESTOS).map(([m, v]) => `<li><a href="#resultados" data-m="${m}"><b>${v[0]}</b> <span>${cuenta(v[1])} productos</span></a></li>`).join('');
$('f-obj').innerHTML = '<option value="">Todos</option>' + Object.entries(OBJETIVOS).map(([g, v]) => `<option value="${g}">${v[0]}</option>`).join('');
$('f-pre').innerHTML = '<option value="">Cualquiera</option>' + Object.entries(PRESUPUESTOS).map(([m, v]) => `<option value="${m}">${v[0]}</option>`).join('');
$('f-marca').innerHTML = '<option value="">Todas</option>' + CATALOGO.map(b => `<option value="${b.n}">${marca(b.n)} (${cuenta(x => x.b === b.n)})</option>`).join('');

/* ===== BUSCADOR =====
   Formas comunes de decir lo mismo, y tolerancia a un error de escritura cuando la búsqueda exacta no encuentra nada. */
const SINONIMOS = [[/\bcreatine\b|\bmonohidrat\w*|\bmonohydrate\b/g, 'creatina'], [/\bpre[\s-]*work[\s-]*out\b/g, 'preentreno'],
  [/\bfat[\s-]*burners?\b/g, 'quemador'], [/\bproteins\b/g, 'protein'], [/\bvitamins?\b/g, 'vitamina'], [/\bservings?\b/g, 'servicios'], [/\blibras?\b|\blbs\b/g, 'lb']];
/* a y b difieren en una letra cambiada, de más, de menos o dos vecinas al revés. */
function casi(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const r = (s, n) => s.slice(i + n);
  return r(a, 1) === r(b, 1) || r(a, 0) === r(b, 1) || r(a, 1) === r(b, 0) || (a[i] === b[i + 1] && a[i + 1] === b[i] && r(a, 2) === r(b, 2));
}
function buscar(q) {
  /* "5 libras" es una medida completa: que no baste con un 5 en cualquier parte. */
  const medidas = [];
  let s = plano(q).replace(/(\d+(?:[.,]\d+)?)\s*(?:libras?|lbs?)\b/g, (_, n) => { medidas.push(' ' + n.replace(',', '.') + ' lb'); return ' '; });
  SINONIMOS.forEach(([de, a]) => s = s.replace(de, a));
  const w = s.split(/\s+/).filter(Boolean), medida = x => medidas.every(m => (' ' + x.t).includes(m));
  const exacta = P.filter(x => medida(x) && w.every(k => x.t.includes(k)));
  if (exacta.length) return exacta;
  return P.filter(x => { const t = x.t.split(/[^a-z0-9]+/); return medida(x) && w.every(k => x.t.includes(k) || (k.length >= 5 && t.some(p => casi(k, p)))); });
}

/* Los filtros y la búsqueda van en la dirección, para compartirla. Los demás parámetros (?hoy=) se quedan. */
const EN_URL = {q: 'q', g: 'objetivo', m: 'presupuesto', b: 'marca', c: 'categoria', o: 'orden', todo: 'ver'};
function aDireccion() {
  const u = new URL(location.href);
  Object.entries(EN_URL).forEach(([k, p]) => { const v = k === 'todo' ? F.todo && 'todos' : k === 'o' && F.o === 'cat' ? '' : F[k]; v ? u.searchParams.set(p, v) : u.searchParams.delete(p); });
  try { if (u.href !== location.href) history.replaceState(history.state, '', u); } catch (e) {}
}
{
  const u = new URLSearchParams(location.search), de = (p, valido) => { const v = u.get(p); return v && valido(v) ? v : ''; };
  F.q = (u.get('q') || '').slice(0, 80);
  F.g = de('objetivo', v => Object.hasOwn(OBJETIVOS, v)); F.m = de('presupuesto', v => Object.hasOwn(PRESUPUESTOS, v));
  F.b = de('marca', v => CATALOGO.some(b => b.n === v)); F.c = de('categoria', v => ORDEN_CAT.includes(v));
  F.o = de('orden', v => ['menor', 'mayor', 'serv'].includes(v)) || 'cat'; F.todo = u.get('ver') === 'todos';
}

function filtrar(reinicia = true) {
  if (reinicia) F.n = POR_PAGINA;
  $('anaquel').dataset.listo = '';
  aDireccion();
  const w = plano(F.q).split(/\s+/).filter(Boolean), halla = w.length ? new Set(buscar(F.q)) : null;
  lista = P.filter(x => (!F.g || x.g === F.g) && (!F.m || PRESUPUESTOS[F.m][1](x)) && (!F.b || x.b === F.b) && (!F.c || x.c === F.c) && (!halla || halla.has(x)));
  if (F.o === 'cat') lista.sort((a, b) => ORDEN_CAT.indexOf(a.c) - ORDEN_CAT.indexOf(b.c) || a.i - b.i);
  else if (F.o === 'serv') lista.sort((a, b) => !a.s - !b.s || (a.s ? a.a / a.s - b.a / b.s : 0) || a.i - b.i);
  else lista.sort((a, b) => (F.o === 'menor' ? a.a - b.a : b.a - a.a) || a.i - b.i);
  const filtrado = !!(F.g || F.m || F.b || F.c || w.length), inicio = !filtrado && !F.todo && F.o === 'cat';
  document.querySelectorAll('#objetivos a').forEach(a => { const si = a.dataset.g ? F.g === a.dataset.g : !filtrado && F.todo; si ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  document.querySelectorAll('#presupuestos a').forEach(a => F.m === a.dataset.m ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  document.querySelectorAll('#cinta-l button').forEach(b => b.setAttribute('aria-pressed', F.b === b.dataset.b));
  const act = [F.g, F.m, F.b, F.c].filter(Boolean).length + (F.o !== 'cat');
  $('filtrar-n').hidden = !act; $('filtrar-n').textContent = act;
  $('limpiar').hidden = !filtrado; $('vacio').hidden = lista.length > 0;
  document.querySelectorAll('[data-q]').forEach(e => { if (e.value !== F.q) e.value = F.q; });
  $('f-obj').value = F.g; $('f-pre').value = F.m; $('f-marca').value = F.b; $('f-orden').value = F.o;
  if (inicio) return pintarInicio();
  const ver = lista.slice(0, F.n);
  const grupos = F.o === 'cat' ? ORDEN_CAT.map(c => [c, ver.filter(x => x.c === c)]).filter(g => g[1].length)
    : F.o === 'serv' ? [['', ver.filter(x => x.s)], ['Su presentación no indica servicios', ver.filter(x => !x.s)]].filter(g => g[1].length) : [['', ver]];
  /* Siempre hay un h3 entre el título y los productos; donde no se ve, queda para el lector de pantalla. */
  $('anaquel').innerHTML = ver.length ? grupos.map(([c, l]) => (c ? `<h3${F.c && F.o === 'cat' ? ' class="solo-lector"' : ''}>${nombreCat(c)}</h3>` : '<h3 class="solo-lector">Lista de productos</h3>') + `<div class="fila">${l.map(pieza).join('')}</div>`).join('') : '';
  const n = lista.length;
  $('conteo').textContent = n + (n === 1 ? ' producto' : ' productos');
  const de = F.b ? marca(F.b) : F.c ? nombreCat(F.c) : F.g ? OBJETIVOS[F.g][0] : F.m ? PRESUPUESTOS[F.m][0] : '';
  $('tienda-t').textContent = w.length ? (de ? `“${F.q.trim()}” en ${de}` : `Resultados para “${F.q.trim()}”`) : de || 'Todos los productos';
  $('mas-b').textContent = 'Ver más productos'; $('mas').hidden = n <= F.n; $('mas-t').textContent = `Estás viendo ${ver.length} de ${n}`;
}
/* Al abrir: ocho productos para empezar y luego una muestra de cada categoría, con marcas distintas y sin repetir. */
function pintarInicio() {
  const sel = PARA_EMPEZAR.map(k => P[KI[k]]), fila = l => `<div class="fila fila-4">${l.map(pieza).join('')}</div>`;
  $('anaquel').innerHTML = '<h3 class="solo-lector">Selección para empezar</h3>' + fila(sel) + ORDEN_CAT.map(c => {
    const todos = lista.filter(x => x.c === c); let l = todos;
    if (todos.length > porCategoria()) {
      const libres = todos.filter(x => !sel.includes(x) && !FOTO_REFERENCIA.has(x.k)), vistas = new Set();
      const una = libres.filter(x => !vistas.has(x.b) && vistas.add(x.b));
      l = [...una, ...libres.filter(x => !una.includes(x)), ...todos.filter(x => !libres.includes(x))].slice(0, porCategoria());
    }
    return `<h3>${nombreCat(c)}</h3>${fila(l)}` + (todos.length > l.length ? `<p class="ver-cat"><button type="button" class="boton-linea" data-cat="${c}">${verCat(c, todos.length)}</button></p>` : '');
  }).join('');
  const pr = sel.map(x => x.a);
  $('tienda-t').textContent = 'Ocho para empezar';
  $('conteo').textContent = `${sel.length} de ${P.length} productos, de ${q$(Math.min(...pr))} a ${q$(Math.max(...pr))}`;
  $('mas').hidden = false;
  $('mas-t').textContent = '¿Ya sabes lo que buscas?'; $('mas-b').textContent = `Ver los ${P.length} productos`;
}
const irATienda = () => { $('resultados').focus({preventScroll: true}); $('resultados').scrollIntoView(); };
const limpiar = (todo = false) => { F.q = F.g = F.m = F.b = F.c = ''; F.o = 'cat'; F.todo = todo; filtrar(); };
/* Buscar desde la portada empieza limpio; dentro de la tienda la búsqueda se combina con los filtros. */
const desdePortada = () => { F.g = F.m = F.b = F.c = ''; F.todo = false; };
document.querySelectorAll('[data-q]').forEach(e => e.addEventListener('input', () => { F.q = e.value; F.c = ''; if (e.id === 'q1') desdePortada(); filtrar(); }));
document.querySelectorAll('[data-buscar]').forEach(e => e.addEventListener('submit', ev => { ev.preventDefault(); if (e.contains($('q1'))) { desdePortada(); filtrar(); } irATienda(); }));
$('objetivos').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; F.q = F.m = F.b = F.c = ''; F.g = a.dataset.g; F.todo = !F.g; filtrar(); });
$('presupuestos').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; F.q = F.g = F.b = F.c = ''; F.m = a.dataset.m; filtrar(); });
[['f-obj', 'g'], ['f-pre', 'm'], ['f-marca', 'b'], ['f-orden', 'o']].forEach(([id, k]) => $(id).addEventListener('change', e => { F[k] = e.target.value; if (k !== 'o') F.c = ''; filtrar(); }));
$('filtrar').addEventListener('click', () => { const a = $('filtros').classList.toggle('abierto'); $('filtrar').setAttribute('aria-expanded', a); if (a) $('f-obj').focus({preventScroll: true}); });
$('anaquel').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; F.c = b.dataset.cat; filtrar(); irATienda(); });
$('lupa').addEventListener('click', () => {
  if (!CELULAR.matches) { scrollTo({top: 0}); return $('q1').focus({preventScroll: true}); }
  $('filtros').classList.add('abierto'); $('filtrar').setAttribute('aria-expanded', 'true');
  $('resultados').scrollIntoView(); $('q2').focus({preventScroll: true});
});
$('limpiar').addEventListener('click', () => { limpiar(); irATienda(); });
$('vacio-limpiar').addEventListener('click', () => { limpiar(true); irATienda(); });
$('mas-b').addEventListener('click', () => {
  if (document.querySelector('.fila-4')) { limpiar(true); return irATienda(); }
  const n = F.n; F.n += POR_PAGINA; filtrar(false);
  document.querySelectorAll('.prod-foto')[n].focus({preventScroll: true});
});

CELULAR.addEventListener('change', () => { if (document.querySelector('.fila-4')) filtrar(false); });

/* ===== VENTANAS Y BOTÓN ATRÁS =====
   La primera ventana que se abre agrega una entrada al historial: Atrás la cierra sin mover la página.
   Al cerrarla de otra forma se retira esa entrada. "volviendo" cubre el instante entre history.back() y popstate. */
let volviendo = false;
/* Al recargar con una ventana abierta queda su marca en el historial: se quita, ya no hay ventana. */
if (history.state?.ventana) history.replaceState(null, '');
const abierta = () => document.querySelector('dialog[open]');
function abrir(d, seguido = false) {
  if (d.open) return;
  d.classList.toggle('seguido', seguido);
  if (!volviendo && !history.state?.ventana) history.pushState({ventana: 1}, '');
  d.returnValue = ''; d.showModal();
}
/* Cerrar el ticket regresa al carrito (salvo con Atrás). Va antes que el aviso de cierre de abajo. */
$('d-ticket').addEventListener('close', () => { if ($('d-ticket').returnValue !== 'atras') { abrir($('d-carrito'), true); $('ticket-b').focus(); } });
document.querySelectorAll('dialog').forEach(d => d.addEventListener('close', () => {
  if (!abierta() && !volviendo && history.state?.ventana) { volviendo = true; history.back(); }
}));
addEventListener('popstate', () => {
  if (volviendo) { volviendo = false; if (abierta()) history.pushState({ventana: 1}, ''); return; }
  document.querySelectorAll('dialog[open]').forEach(d => d.close('atras'));
});

/* ===== MENÚ (celular y tableta) =====
   Es un <dialog>: el foco queda adentro y Escape lo cierra. Al escoger un enlace se cierra y la página va a la sección. */
{
  const m = $('d-menu'), b = $('menu-b');
  b.addEventListener('click', () => { abrir(m); b.setAttribute('aria-expanded', 'true'); });
  m.addEventListener('close', () => b.setAttribute('aria-expanded', 'false'));
  /* Un ancla reemplaza la entrada del menú: así no queda una de sobra. */
  m.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; m.close(); if (a.getAttribute('href')[0] === '#' && history.state?.ventana) { e.preventDefault(); location.replace(a.hash); } });
  matchMedia('(min-width:1000px)').addEventListener('change', e => { if (e.matches && m.open) m.close(); });
}

/* ===== CARRITO EN PANTALLA ===== */
const val = n => document.querySelector(`input[name=${n}]:checked`).value;
const recargo = c => val('pg') === 'ce' ? Math.round(c.tot * RECARGO_CE) : 0;
const pct = n => Math.round(n * 100) + ' %';
/* innerHTML solo cuando cambia: un role=status no debe repetirse. */
const escribir = (e, h) => { if (e.dataset.h !== h) { e.innerHTML = h; e.dataset.h = h; } };
const linea = x => `<div class="linea"><img src="${FOTOS[x.k]}" alt="" width="64" height="64"><div><b>${esc(x.n)}</b><small>${esc(marca(x.b))}, ${esc(pres(x.p))}</small></div><p>${x.d ? `<s>${q$(x.lt)}</s> ` : ''}${q$(x.net)}</p>${cantidad(x)}<button type="button" class="enlace quitar" data-quitar="${x.i}" aria-label="Quitar ${esc(x.n + ', ' + pres(x.p))} del carrito">Quitar</button>${llevaSabor(x) ? `<label class="sabor">Sabor que prefieres (opcional)<input maxlength="40" autocomplete="off" data-sabor="${x.i}" value="${esc(sabores[x.k] || '')}"></label>` : ''}</div>`;
function pintar() {
  const c = calc();
  document.querySelectorAll('[data-unidades]').forEach(e => e.textContent = c.u);
  document.querySelectorAll('.cant').forEach(e => { const q = cart[P[e.dataset.i].k] || 0; e.classList.toggle('con', q > 0); e.querySelector('b').textContent = q; });
  const uds = c.u + (c.u === 1 ? ' producto' : ' productos');
  $('barra-pedido').hidden = !c.u; document.body.classList.toggle('con-pedido', c.u > 0);
  $('barra-pedido').innerHTML = `<span>Ver carrito, ${uds}</span> <b>${q$(c.tot)}</b>`;
  const act = document.activeElement, conFoco = act?.dataset.sabor, ini = act?.selectionStart, fin = act?.selectionEnd;
  $('lineas').innerHTML = c.u ? c.l.map(linea).join('')
    : `<div class="dc-vacio"><p>Todavía no has agregado productos.</p><button type="button" class="boton" data-cerrar>Ver productos</button>${previo ? '<button type="button" class="enlace" id="recuperar">Recuperar lo que vacié</button>' : ''}</div>`;
  if (conFoco !== undefined) { const i = $('lineas').querySelector(`[data-sabor="${conFoco}"]`); if (i) { i.focus(); i.setSelectionRange(ini, fin); } }
  escribir($('quitado'), quitado ? `<p>Quitaste ${esc(P[KI[quitado.k]].n)}</p><button type="button" class="enlace" id="deshacer">Deshacer</button>` : '');
  escribir($('enviado'), enviado && c.u ? '<p>Abrimos WhatsApp con tu pedido. ¿Ya enviaste el mensaje?</p><button type="button" class="boton-linea" id="ya-envie">Sí, vaciar carrito</button><button type="button" class="boton-linea" id="reabrir">Abrir WhatsApp otra vez</button>' : '');
  $('enviar').hidden = enviado;
  $('datos-pedido').hidden = !c.u; document.querySelector('.dc-pie').hidden = !c.u;
  const dep = val('ze') === 'dep'; $('pg-ce').disabled = dep;
  $(dep || pago === 'tr' ? 'pg-tr' : 'pg-ce').checked = true;
  const r = recargo(c), pg = val('pg');
  $('nota-pago').textContent = dep ? 'Envíos a departamentos: pago previo por depósito o transferencia.'
    : pg === 'ce' ? (RECARGO_CE ? `Pago contra entrega: recargo del ${pct(RECARGO_CE)} sobre el total, +${q$(r)} en este pedido.` : 'Te confirmamos el total a pagar por WhatsApp antes de la entrega.')
    : 'Te enviaremos los datos de la cuenta por WhatsApp.';
  $('totales').innerHTML = (c.dsc ? `<p><span>Descuento (${pct(PROMO)})</span><b>−${q$(c.dsc)}</b></p>` : '') + (r ? `<p><span>Recargo contra entrega (${pct(RECARGO_CE)})</span><b>+${q$(r)}</b></p>` : '') + `<p class="total"><span>Total sin envío, ${uds}</span><b>${q$(c.tot + r)}</b></p><p class="envio">Envío: lo confirmamos por WhatsApp</p>`;
}
function mover(i, d, origen) {
  const x = P[i], q = Math.max(0, (cart[x.k] || 0) + d), zona = origen.closest('dialog, #anaquel');
  if (!q) return quitar(x.k, origen);
  cart[x.k] = q;
  guardar(); pintar();
  $('aviso').textContent = `${x.n}: ${q} en el carrito`;
  const e = zona.querySelector(`.cant[data-i="${i}"]`);   /* no perder el foco al cambiar el botón */
  if (e) e.querySelector(`.pasos [data-a="${d}"]`).focus({preventScroll: true});
}
/* Sacar un producto (con "Quitar" o bajando de 1) se puede deshacer: vuelve con su cantidad, su sabor y en su lugar. */
function quitar(k, origen) {
  const x = P[KI[k]], zona = origen.closest('dialog, #anaquel');
  if (!cart[k]) return;
  const antes = {k, q: cart[k], sabor: sabores[k], orden: Object.keys(cart)};
  delete cart[k]; delete sabores[k];
  guardar(); quitado = antes; pintar();
  $('aviso').textContent = x.n + ' salió del carrito';
  if (zona.id === 'd-carrito') $('deshacer').focus(); else zona.querySelector(`.cant[data-i="${x.i}"] .agregar`)?.focus({preventScroll: true});
}
function deshacer() {
  const {k, q, sabor, orden} = quitado;
  cart = Object.fromEntries([...new Set([...orden, ...Object.keys(cart)])].filter(o => o === k || o in cart).map(o => [o, o === k ? q : cart[o]]));
  if (sabor) sabores[k] = sabor;
  guardar(); pintar();
  $('lineas').querySelector(`.cant[data-i="${KI[k]}"] [data-a="1"]`)?.focus();
}
function vaciar() { previo = {cart, sabores}; cart = {}; sabores = {}; guardar(); pintar(); $('d-carrito').querySelector('.cerrar').focus(); }

/* ===== PEDIDO POR WHATSAPP: el texto del sitio anterior, con el sabor junto a cada producto y el envío aparte ===== */
const conSabor = x => llevaSabor(x) ? ((sabores[x.k] || '').trim() ? ', sabor: ' + sabores[x.k].trim() : ', sabor por confirmar') : '';
const textoEntrega = () => val('ze') === 'dep' ? 'Departamentos (pago previo por transferencia o depósito)' : 'Ciudad capital';
const textoPago = () => val('pg') === 'ce' ? 'Contra entrega.' : 'Transferencia/depósito. Por favor envíenme los datos de la cuenta.';
function mensajePedido() {
  const c = calc(), r = recargo(c);
  const L = ['Hola Labs Forge Nutrition, quiero hacer este pedido:', 'Pedido ' + numeroPedido(), ''];
  c.l.forEach(x => L.push('• ' + x.q + ' × ' + x.n + ' (' + x.b + ' · ' + x.p + ') = ' + q$(x.lt) + conSabor(x)));
  L.push('');
  if (c.dsc) L.push('Descuento: −' + q$(c.dsc));
  L.push('Subtotal: ' + q$(c.tot));
  if (r) L.push('Recargo contra entrega (' + pct(RECARGO_CE) + '): +' + q$(r));
  L.push('TOTAL SIN ENVÍO: ' + q$(c.tot + r), 'Envío: por confirmar', '');
  L.push('Entrega: ' + textoEntrega());
  const ad = $('ad').value.trim(); if (ad) L.push('Dirección: ' + ad);
  L.push('Pago: ' + textoPago());
  const n = $('nm').value.trim(); if (n) L.push('Nombre: ' + n);
  return L.join('\n');
}
/* Todo botón de WhatsApp pregunta primero con qué asesor. Los números están en #d-asesor (index.html). */
let alEscoger = null;
function pedirAsesor(mensaje, despues = null) {
  const d = $('d-asesor'); alEscoger = despues;
  d.querySelectorAll('[data-wa]').forEach(a => { a.href = a.dataset.wa + (mensaje ? '?text=' + encodeURIComponent(mensaje) : ''); });
  abrir(d, !!abierta());
}
$('d-asesor').addEventListener('click', e => { if (e.target.closest('[data-wa]')) { $('d-asesor').close(); alEscoger?.(); } });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="https://wa.me/"]'); if (!a || a.matches('[data-wa],[data-directo]')) return;
  e.preventDefault(); pedirAsesor(new URL(a.href).searchParams.get('text'));
});
/* No se sabe si la persona llegó a enviar el mensaje: se le pregunta. */
function enviar(despues) { if (calc().u) pedirAsesor(mensajePedido(), () => { enviado = true; pintar(); despues(); }); }
$('enviar').addEventListener('click', () => enviar(() => $('reabrir')?.focus()));

/* ===== TICKET ===== */
let ticketTx = '';
function ticket() {
  const c = calc(), r = recargo(c); if (!c.u) return;
  const d = new Date(), z = n => String(n).padStart(2, '0');
  const id = numeroPedido();
  const fe = z(d.getDate()) + '/' + z(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + z(d.getHours()) + ':' + z(d.getMinutes());
  const nm = $('nm').value.trim() || 'Sin nombre', ad = $('ad').value.trim(), t = x => x.q + ' × ' + x.n + ' (' + pres(x.p) + ')' + conSabor(x);
  const entrega = ['Entrega: ' + textoEntrega(), ...(ad ? ['Dirección: ' + ad] : []), 'Pago: ' + (val('pg') === 'ce' ? 'Contra entrega' : 'Transferencia o depósito'), 'Envío: lo confirmamos por WhatsApp'];
  ticketTx = 'Cotización ' + id + ' · Labs Forge Nutrition\n' + fe + '\nCliente: ' + nm + '\n\n' + c.l.map(x => '• ' + t(x) + ' — ' + (x.d ? q$(x.lt) + ' → ' : '') + q$(x.net)).join('\n') + '\n\nSubtotal (precio público): ' + q$(c.tot) + (c.dsc ? '\nDescuento (' + pct(PROMO) + ' por producto): −' + q$(c.dsc) : '') + (r ? '\nRecargo contra entrega (' + pct(RECARGO_CE) + '): +' + q$(r) : '') + '\nTotal sin envío: ' + q$(c.tot + r) + '\n' + entrega.join('\n') + '\n\nQuiero confirmar esta cotización con un asesor.';
  $('ticket').innerHTML = `<h2>Labs Forge Nutrition</h2><p>Ticket de cotización ${id}<br>${fe}<br>Cliente: ${esc(nm)}</p><table>${c.l.map(x => `<tr><td>${esc(t(x))}</td><td>${q$(x.net)}</td></tr>`).join('')}${c.dsc ? `<tr><td>Descuento incluido (${pct(PROMO)})</td><td>−${q$(c.dsc)}</td></tr>` : ''}${r ? `<tr><td>Recargo contra entrega (${pct(RECARGO_CE)})</td><td>+${q$(r)}</td></tr>` : ''}<tr class="total"><td>Total sin envío</td><td>${q$(c.tot + r)}</td></tr></table><p class="ticket-entrega">${entrega.map(esc).join('<br>')}</p>`;
  $('ticket-aviso').textContent = '';
  $('d-carrito').close(); abrir($('d-ticket'), true);
}
async function copiar(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) {}
  const a = document.createElement('textarea'); a.value = t; a.className = 'solo-lector'; $('d-ticket').append(a); a.select();
  try { return document.execCommand('copy'); } catch (e) { return false; } finally { a.remove(); }
}
$('ticket-b').addEventListener('click', ticket);
$('t-copiar').addEventListener('click', async () => { $('ticket-aviso').textContent = await copiar(ticketTx) ? 'Ticket copiado.' : 'No se pudo copiar. Selecciona el texto del ticket y cópialo.'; });
$('t-pdf').addEventListener('click', () => print());
$('t-enviar').addEventListener('click', () => enviar(() => $('d-ticket').close()));

/* ===== DETALLE DEL PRODUCTO ===== */
let actual = -1;
function verProducto(i) {
  const x = P[i]; if (!x) return;
  const D = $('d-producto'), s = c => D.querySelector(c), f = FOTOS[x.k];
  actual = i;
  s('.dp-foto img').src = f; s('.dp-foto img').alt = x.n + ' de ' + marca(x.b);
  s('h2').textContent = x.n; s('.dp-marca').textContent = marca(x.b) + ', ' + pres(x.p); s('.dp-precio').textContent = q$(x.a); s('.dp-serv').textContent = porServicio(x); s('.dp-serv').hidden = !x.s;
  s('.dp-cant').innerHTML = cantidad(x); s('.dp-que').textContent = CATEGORIAS[x.c][1]; s('.dp-info').textContent = ETIQUETA;
  s('.dp-wa').href = WA + '?text=' + encodeURIComponent('Hola Labs Forge Nutrition, me interesa: ' + x.n + ' (' + x.b + ' · ' + x.p + ') de Q' + x.a.toLocaleString('en-US') + '. ¿Lo tienen disponible?');
  s('.dp-ref').hidden = !FOTO_REFERENCIA.has(x.k); s('.dp-sabor').hidden = !llevaSabor(x);
  abrir(D);
}

/* ===== EVENTOS GENERALES ===== */
document.addEventListener('click', e => {
  if (e.target.matches('dialog')) {   /* clic fuera de la ventana */
    const r = e.target.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    return;
  }
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.a) mover(+t.closest('.cant').dataset.i, +t.dataset.a, t);
  else if (t.dataset.ver) verProducto(+t.dataset.ver);
  else if ('abrirCarrito' in t.dataset) abrir($('d-carrito'));
  else if ('cerrar' in t.dataset) t.closest('dialog').close();
  else if (t.dataset.pasar) { const L = lista.some(x => x.i === actual) ? lista : P, j = L.findIndex(x => x.i === actual); verProducto(L[(j + +t.dataset.pasar + L.length) % L.length].i); }
  else if (t.dataset.quitar) quitar(P[+t.dataset.quitar].k, t);
  else if (t.id === 'deshacer') deshacer();
  else if (t.id === 'vaciar' || t.id === 'ya-envie') vaciar();
  else if (t.id === 'reabrir') pedirAsesor(mensajePedido());
  else if (t.id === 'recuperar') { ({cart, sabores} = previo); previo = null; guardar(); pintar(); $('d-carrito').querySelector('.cerrar').focus(); }
});
/* Lo escrito se guarda al momento; si cambia algo del pedido, el aviso de enviado se quita. */
$('d-carrito').addEventListener('input', e => {
  const i = e.target.dataset.sabor;
  if (i !== undefined) sabores[P[i].k] = e.target.value;
  if (e.target.name === 'pg') pago = e.target.value;
  enviado = false;
  /* Al escribir no se vuelve a dibujar el carrito: en el teclado del celular se perdería lo que se está escribiendo. */
  if (e.target.type === 'radio') pintar(); else { escribir($('enviado'), ''); $('enviar').hidden = false; }
  guardarDatos();
});
$('d-carrito').addEventListener('close', () => { quitado = null; pintar(); });
if (datos.ze === 'dep') document.querySelector('input[value=dep]').checked = true;
$('ad').value = texto(datos.ad, 120); $('nm').value = texto(datos.nm, 40);
/* Enlaces del sitio anterior: #foto-12 abre un producto y #dragon-pharma abre una marca.
   El ancla se quita apenas se usa: la ficha y los filtros ya quedan reflejados aparte. */
function porHash() {
  const h = location.hash.slice(1), m = h.match(/^foto-(\d+)$/), b = CATALOGO.find(x => slug(x.n) === h);
  if (m || b) history.replaceState(history.state, '', location.pathname + location.search);
  if (m) verProducto(+m[1]); else if (b) { F.q = F.g = F.m = F.c = ''; F.b = b.n; filtrar(); irATienda(); }
}
addEventListener('hashchange', porHash);

/* ===== CINTA DE MARCAS =====
   Corre sola y despacio; se detiene con el cursor encima, con el foco del teclado o al tocarla, y se puede arrastrar. */
{
  const caja = $('cinta'), L = $('cinta-l');
  const boton = (b, copia) => { const [n, lg] = MARCAS[b.n]; return `<li${copia ? ' aria-hidden="true"' : ''}><button type="button" data-b="${b.n}"${copia ? ' tabindex="-1"' : ''} aria-pressed="false">${lg ? `<img src="assets/marcas/${lg}.webp" alt="${esc(n)}" loading="lazy">` : `<span>${esc(n)}</span>`}</button></li>`; };
  L.innerHTML = CATALOGO.map(b => boton(b)).join('') + CATALOGO.map(b => boton(b, true)).join('');
  L.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; F.q = F.g = F.m = F.c = ''; F.b = F.b === b.dataset.b ? '' : b.dataset.b; filtrar(); irATienda(); });
  const quieta = matchMedia('(prefers-reduced-motion: reduce)');
  let pos = 0, antes = 0, alto = false, visible = false, vuelta = 0, cuadro = 0;
  const parar = () => { alto = true; clearTimeout(vuelta); }, seguir = (t = 0) => { clearTimeout(vuelta); vuelta = setTimeout(() => { alto = false; pos = caja.scrollLeft; }, t); };
  caja.addEventListener('pointerenter', parar); caja.addEventListener('pointerleave', e => seguir(e.pointerType === 'touch' ? 3000 : 0));
  caja.addEventListener('focusin', parar); caja.addEventListener('focusout', () => seguir());
  /* Fuera de vista, en pausa o con una ventana abierta no se pide ningún cuadro; al quitarse, sigue.
     Sin temporada no hay botón de pausa: la cinta se queda quieta y se recorre a mano. */
  const andar = () => {
    const si = TEMPORADA && visible && !quieta.matches && !document.documentElement.classList.contains('pausa') && !abierta();
    if (si && !cuadro) { antes = 0; pos = caja.scrollLeft; cuadro = requestAnimationFrame(correr); } else if (!si) { cancelAnimationFrame(cuadro); cuadro = 0; }
  };
  new IntersectionObserver(e => { visible = e[0].isIntersecting; andar(); }).observe(caja);
  const mira = new MutationObserver(andar);
  mira.observe(document.documentElement, {attributeFilter: ['class']});
  document.querySelectorAll('dialog').forEach(d => mira.observe(d, {attributeFilter: ['open']}));
  quieta.addEventListener('change', andar);
  function correr(t) {
    if (antes && !alto) { const mitad = L.scrollWidth / 2; pos += Math.min(60, t - antes) * .032; if (pos >= mitad) pos -= mitad; caja.scrollLeft = pos; }
    antes = t; cuadro = requestAnimationFrame(correr);
  }
}

/* En celular la barra "Ver carrito" espera a que la portada salga de la vista (ver estilos.css). */
new IntersectionObserver(e => document.body.classList.toggle('en-portada', e[0].isIntersecting), {rootMargin: '-60px 0px 0px'}).observe(document.querySelector('.portada'));

/* ===== PORTADA SIN TEMPORADA ===== */
if (!TEMPORADA) {
  document.documentElement.classList.remove('temporada');
  document.querySelectorAll('.solo-temporada').forEach(e => e.remove());
}
if (!document.documentElement.classList.contains('temporada')) document.querySelectorAll('[data-src]').forEach(i => { i.src = i.dataset.src; });
filtrar(); pintar(); porHash();
