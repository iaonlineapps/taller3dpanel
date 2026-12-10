'use strict';
/*
 * Bot de Telegram del taller (opcional).
 *
 * El administrador pega en Ajustes → Bot de Telegram el token que le da @BotFather y el número de
 * su chat. Desde ese momento el servidor:
 *   · AVISA solo: una impresora empieza, va por el 25/50/75 %, se pausa, termina, falla, tiene un
 *     aviso o se apaga; una pieza se queda sin stock; entra una venta nueva.
 *   · RESPONDE a lo que le preguntes: /estado, /stock, /bobinas, /ventas, /servicios, /resumen, /ayuda.
 *
 * Solo contesta a TU chat (el que está guardado). Si le escribe otra persona, no le cuenta nada.
 * El token se guarda en la base de datos del servidor (tabla meta, clave «telegram») y NUNCA se
 * manda a la web ni entra en las copias de seguridad. Sin dependencias: fetch de Node 22.
 */

const TOKEN_RE = /^\d{5,15}:[A-Za-z0-9_-]{30,64}$/;
const CHAT_RE = /^(-?\d{1,20}|@[A-Za-z0-9_]{5,32})$/;
const EVENTS = ['start', 'progress', 'pause', 'finish', 'fail', 'alert', 'offline', 'stock', 'sale', 'orders', 'jobs', 'jobsDay', 'visits'];
// «offline» es ahora «se enciende»: cuando una impresora se apaga no se manda nada; solo un mensaje cuando
// vuelve a encenderse. El progreso (25/50/75 %) viene apagado: ya sabes que está imprimiendo.
const DEFAULT_ON = { start: true, progress: false, pause: true, finish: true, fail: true, alert: true, offline: true, stock: true, sale: true, orders: true, jobs: true, jobsDay: true, visits: true };
// Minutos antes de cada cita con un cliente (visita de un servicio con hora) en que avisa el bot
const BEFORE = [15, 30, 60, 120, 1440];
const STEPS = [25, 50, 75];
const API = (process.env.TELEGRAM_API || 'https://api.telegram.org').replace(/\/+$/, ''); // para pruebas o un servidor propio de la Bot API

const TXT = {
  es: {
    start: '🖨️ <b>{name}</b> ha empezado a imprimir',
    running: '🖨️ <b>{name}</b> está imprimiendo ({pct} %)',
    progress: '⏳ <b>{name}</b> va por el <b>{pct} %</b>',
    pause: '⏸️ <b>{name}</b> está en pausa ({pct} %)',
    resume: '▶️ <b>{name}</b> sigue imprimiendo',
    finish: '✅ <b>{name}</b> ha terminado',
    fail: '❌ <b>{name}</b>: la impresión ha fallado o se ha cancelado',
    alert: '⚠️ <b>{name}</b> tiene un aviso. Míralo en su pantalla.',
    offline: '🔌 <b>{name}</b> se ha apagado o no responde',
    online: '🟢 <b>{name}</b> se ha encendido',
    file: '📄 {file}', left: '⏱️ Quedan {t}', took: '⏱️ Ha tardado {t}', layer: 'capa {a} de {b}', at: 'al {pct} %',
    stockOut: '📦 <b>{name}</b> se ha agotado', stockLow: '📦 Queda poco de <b>{name}</b>: {n} (aviso en {min})',
    sale: '🛒 Venta nueva <b>{num}</b>: <b>{total}</b>', saleBy: 'vendida por {who}', salePend: 'a deber',
    ordPaid: '✅ Pedido <b>{ords}</b>{who} entregado y cobrado: <b>{total}</b>', ordPaidOwe: '📦 Pedido <b>{ords}</b>{who} entregado. Queda <b>a deber</b>: <b>{total}</b>', ordTicket: 'ticket {num}',
    ordNew: '📋 Pedido nuevo <b>#{num}</b>{who}: <b>{total}</b>', ordDue: 'para el {d}', ordDone: '📦 Pedido <b>#{num}</b>{who} entregado', ordDeps: 'a cuenta {a}', ordOwe: 'faltan <b>{a}</b> por cobrar', ordAllPaid: 'cobrado entero', ordReady: '🎁 Pedido <b>#{num}</b>{who} listo para entregar', ordOf: ' de {who}',
    help: '👋 Soy el bot de <b>{app}</b>. Te aviso cuando una impresora empieza, va por la mitad, termina o falla, cuando se acaba el stock de una pieza, cuando entra una venta, de tus pedidos (nuevos, listos y entregados y cobrados) y de tus servicios (trabajos nuevos, realizados, cobrados y lo que falta por cobrar).\n\nPuedes preguntarme:\n/estado · cómo están las impresoras\n/stock · todo tu stock (lo que queda de cada pieza)\n/bobinas · tus bobinas: marca, color, kilos y si están empezadas\n/poco · solo lo que hay que reponer\n/ventas · ventas de hoy y del mes\n/servicios · trabajos abiertos, visitas pendientes y lo que te deben\n/nuevo · apuntar un servicio (y /visita, /hecho, /acuenta, /cobrado)\n/resumen · todo junto\n/ayuda · este mensaje\n\n🔎 También puedes preguntarme por un producto con tus palabras, por ejemplo: <i>¿cuántos llaveros del Valencia me quedan?</i> o <i>/p imán Betis</i>',
    who: 'Hola. Tu número de chat es <code>{id}</code>.\nPara que te avise, pon este número en Taller3D Panel → Ajustes → Bot de Telegram (o pulsa «Buscar mi chat» allí).',
    noPrinters: 'No hay impresoras en la granja todavía.', printers: '🖨️ <b>Impresoras</b>',
    idle: 'libre', printing: 'imprimiendo', paused: 'en pausa', done: 'terminada', failed: 'fallida', prep: 'preparando', off: 'apagada',
    manual: { libre: 'libre', imprimiendo: 'imprimiendo', mantenimiento: 'en mantenimiento', averiada: 'averiada' },
    offT: '🙈 <b>Desactivadas que aún tienen stock</b>: {n} · {u} ud\n<i>No cuentan arriba. Para volver a usarlas: Piezas y stock → «Desactivadas» → «Activar».</i>', noLow: '📦 Todas las piezas tienen stock de sobra.', low: '📦 <b>Por reponer</b>', out: 'agotada', all: '📦 <b>Tu stock</b>: {n} piezas · {u} unidades', none: '📦 Aún no tienes piezas en «Piezas y stock».', outT: '🚫 <b>Agotadas</b>', resT: '🔋 <b>Productos de reventa</b>: {n} · {u} ud', ud: 'ud', lowMark: 'reponer', more: '…y {n} más',
    salesToday: '🛒 <b>Hoy</b>: {n} · {total}', salesMonth: '📅 <b>Este mes</b>: {n} · {total}', one: 'venta', many: 'ventas', salesPend: '💶 A deber: {total}', last: 'Última: {num} · {total} · {when}',
    pNone: '🔎 No encuentro ningún producto con «{q}». Prueba con otra palabra (por ejemplo solo «Valencia»).', pMany: '🔎 Hay {n} productos con «{q}»:', pMore: 'Dime alguno más concreto para ver el detalle.', pAsk: '🔎 Dime qué producto buscas, por ejemplo: <i>/p llavero Valencia</i>',
    pStock: '📦 Te quedan <b>{n}</b>', pMin: 'aviso en {n}', pPrice: '💶 Precio {p} · coste {c} · ganas {g}', pSold: '🛒 Vendidas: {m} este mes · {t} en total ({e})', pLast: 'última venta el {d}', pNever: '🛒 Todavía no se ha vendido', pComps: '🔗 Lleva: {l}', pBuy: '🧾 Última compra: {d}', pOff: 'desactivada', pIdea: 'idea de diseño',
    job: '🧰 Servicio nuevo <b>{num}</b>: <b>{what}</b>', jobSt: '🧰 Servicio <b>{num}</b> ({what}): <b>{st}</b>', jobPaid: '✅ Servicio <b>{num}</b> ({what}) realizado y cobrado: <b>{total}</b>', jobPaidDep: 'a cuenta {a} · cobrado ahora {b}', jobDep: '💶 Pago a cuenta de <b>{a}</b> en el servicio <b>{num}</b> ({what})',
    jobOwe: 'faltan <b>{n}</b> por cobrar', jobDeps: 'a cuenta {n}', jobPrice: 'precio {n}', jobNoPrice: 'sin precio todavía', jobIsPaid: 'cobrado', st: { pendiente: 'pendiente', curso: 'en curso', listo: 'realizado (sin cobrar)', entregado: 'realizado y cobrado' },
    svT: '🧰 <b>Servicios</b>', svOpen: '🔧 <b>Abiertos</b> ({n})', svOwe: '💶 <b>Por cobrar</b> ({n}): faltan <b>{total}</b>', svNone: '🧰 No tienes servicios pendientes: todo realizado y cobrado. 👌', svOff: '🧰 Los servicios están desactivados en Ajustes.',
    svDay: '📋 <b>Recordatorio</b>: tienes servicios pendientes',
    vStart: 'empieza el trabajo', vRem: '⏰ <b>Cita {when}</b>{at}: servicio <b>{num}</b> ({what})', vSoon: 'dentro de {t}', vTodayAt: 'hoy a las {h}', vTmrAt: 'mañana a las {h}', vToday: 'hoy', vTmr: 'mañana', vAtDay: 'el {d}', vAtH: ' a las {h}', vPhone: '📞 {t}', vWhere: '📍 {t}',
    jVisitHelp: 'Para poner la hora: <i>/visita {n} 12/12 10:30 lo que falta</i>',
    pPart: '{n}ª parte', pPend: '🗓 {p} pendiente', pCur: '🗓 {p} en curso', pPlan: 'prevista {d}', pNoDate: 'sin fecha', pToday: '<b>hoy</b>',
    svDone: '✅ <b>Realizados y cobrados</b> en los últimos 7 días ({n})', svVisits: '🗓 <b>Próximas visitas</b>',
    jobPart: '🗓 Servicio <b>{num}</b> ({what}): apuntada la {p}{d}', jobPartDone: '✅ Servicio <b>{num}</b> ({what}): {p} hecha',
    jNew: '🧰 Apuntado el servicio <b>{num}</b>: {what}', jNewHelp: '🧰 Para apuntar un servicio escribe:\n<code>/nuevo Cliente; qué hay que hacer; precio</code>\nEj.: <i>/nuevo Ana García; colgar la lámpara del salón; 30</i>\nEmpieza por «manitas» o «informática» para elegir el tipo: <i>/nuevo informática Pepe; formatear el portátil; 40</i>',
    jNext: 'Luego, con su número:\n/visita {n} 12/12 10:30 lo que falta · apunta una cita (te aviso antes)\n/hecho {n} 2h lo que hiciste · la visita de hoy, hecha\n/acuenta {n} 10 bizum · un pago a cuenta\n/cobrado {n} · realizado y cobrado',
    jAsk: '🔎 Dime el número del servicio, por ejemplo: <i>{ex}</i>. Con /servicios ves los números.', jNotFound: '🔎 No encuentro el servicio «{q}». Con /servicios ves los números.',
    jVisitOk: '🗓 Apuntada la {p} del servicio <b>{num}</b> ({what}){d}.', jDoneOk: '✅ {p} del servicio <b>{num}</b> ({what}) hecha hoy{h}.', jLeft: 'Quedan visitas pendientes: {l}', jAllDone: 'No quedan visitas pendientes. Cuando te pague: /cobrado {n}',
    jPaidOk: '💶 Servicio <b>{num}</b> ({what}) realizado y cobrado: <b>{total}</b> ({m}). 👌', jPaidAlready: '💶 El servicio <b>{num}</b> ya estaba cobrado.', jDepOk: '💶 Apuntado un pago a cuenta de <b>{a}</b> en el servicio <b>{num}</b> ({what}).', jDepAsk: '💶 Dime cuánto te ha pagado, por ejemplo: <i>/acuenta {n} 10 bizum</i>', jNoSvc: '🧰 Activa los servicios en Taller3D Panel → Administración → Servicios para apuntarlos desde aquí.', jBusy: 'No se pudo guardar. Inténtalo otra vez.',
    test: '✅ ¡Funciona! A partir de ahora {app} te avisará aquí.', unknown: 'No entiendo esa orden. Escribe /ayuda.',
    spT: '🧵 <b>Bobinas</b>: {n} · <b>{kg} kg</b> de filamento ({o} empezadas, {c} cerradas)', noSp: '🧵 No tienes bobinas apuntadas. Añádelas en Filamentos.', spOpen: 'empezada, quedan {g} g', spClosed: '{n} cerrada(s) de {g} g', spEmpty: 'agotada', spLowT: '⚠️ Quedan menos de {g} g', noBrand: 'sin marca',
    cmds: [['estado', 'Cómo están las impresoras'], ['stock', 'Todo tu stock'], ['bobinas', 'Tus bobinas de filamento'], ['poco', 'Lo que hay que reponer'], ['ventas', 'Ventas de hoy y del mes'], ['servicios', 'Trabajos abiertos y lo que te deben'], ['nuevo', 'Apuntar un servicio'], ['visita', 'Apuntar otra visita de un servicio'], ['hecho', 'La visita de hoy, hecha'], ['cobrado', 'Servicio realizado y cobrado'], ['resumen', 'Todo junto'], ['p', 'Buscar un producto (ej. /p llavero Valencia)'], ['ayuda', 'Qué sé hacer']],
  },
  en: {
    start: '🖨️ <b>{name}</b> has started printing',
    running: '🖨️ <b>{name}</b> is printing ({pct} %)',
    progress: '⏳ <b>{name}</b> is at <b>{pct} %</b>',
    pause: '⏸️ <b>{name}</b> is paused ({pct} %)',
    resume: '▶️ <b>{name}</b> is printing again',
    finish: '✅ <b>{name}</b> has finished',
    fail: '❌ <b>{name}</b>: the print failed or was cancelled',
    alert: '⚠️ <b>{name}</b> has a warning. Check its screen.',
    offline: '🔌 <b>{name}</b> is off or not responding',
    online: '🟢 <b>{name}</b> has been turned on',
    file: '📄 {file}', left: '⏱️ {t} left', took: '⏱️ It took {t}', layer: 'layer {a} of {b}', at: 'at {pct} %',
    stockOut: '📦 <b>{name}</b> is out of stock', stockLow: '📦 <b>{name}</b> is running low: {n} (warning at {min})',
    sale: '🛒 New sale <b>{num}</b>: <b>{total}</b>', saleBy: 'sold by {who}', salePend: 'unpaid',
    ordPaid: '✅ Order <b>{ords}</b>{who} delivered and paid: <b>{total}</b>', ordPaidOwe: '📦 Order <b>{ords}</b>{who} delivered. Left <b>unpaid</b>: <b>{total}</b>', ordTicket: 'receipt {num}',
    ordNew: '📋 New order <b>#{num}</b>{who}: <b>{total}</b>', ordDue: 'due {d}', ordDone: '📦 Order <b>#{num}</b>{who} delivered', ordDeps: 'paid on account {a}', ordOwe: '<b>{a}</b> still owed', ordAllPaid: 'fully paid', ordReady: '🎁 Order <b>#{num}</b>{who} ready to deliver', ordOf: ' for {who}',
    help: '👋 I am the <b>{app}</b> bot. I let you know when a printer starts, reaches the halfway mark, finishes or fails, when a part runs out of stock, when a sale comes in, about your orders (new, ready, delivered and paid) and about your services (new jobs, completed, paid and what is still owed).\n\nYou can ask me:\n/status · how the printers are doing\n/stock · all your stock (what is left of each part)\n/spools · your spools: brand, colour, kilos and whether they are open\n/low · only what needs restocking\n/sales · sales today and this month\n/services · open jobs and what you are owed\n/new · record a service (and /visit, /done, /deposit, /paid)\n/summary · everything at once\n/help · this message\n\n🔎 You can also ask me about a product in your own words, for example: <i>how many Valencia keychains are left?</i> or <i>/p magnet Betis</i>',
    who: 'Hi. Your chat number is <code>{id}</code>.\nTo get alerts, put this number in Taller3D Panel → Settings → Telegram bot (or press «Find my chat» there).',
    noPrinters: 'There are no printers in the farm yet.', printers: '🖨️ <b>Printers</b>',
    idle: 'idle', printing: 'printing', paused: 'paused', done: 'finished', failed: 'failed', prep: 'preparing', off: 'off',
    manual: { libre: 'idle', imprimiendo: 'printing', mantenimiento: 'under maintenance', averiada: 'broken' },
    offT: '🙈 <b>Deactivated but still in stock</b>: {n} · {u} pcs\n<i>Not counted above. To use them again: Parts and stock → «Deactivated» → «Activate».</i>', noLow: '📦 Every part has plenty of stock.', low: '📦 <b>To restock</b>', out: 'out of stock', all: '📦 <b>Your stock</b>: {n} parts · {u} units', none: '📦 You have no parts in «Parts and stock» yet.', outT: '🚫 <b>Out of stock</b>', resT: '🔋 <b>Resale products</b>: {n} · {u} pcs', ud: 'pcs', lowMark: 'restock', more: '…and {n} more',
    salesToday: '🛒 <b>Today</b>: {n} · {total}', salesMonth: '📅 <b>This month</b>: {n} · {total}', one: 'sale', many: 'sales', salesPend: '💶 Unpaid: {total}', last: 'Last one: {num} · {total} · {when}',
    pNone: '🔎 I can\'t find any product with «{q}». Try another word (for example just «Valencia»).', pMany: '🔎 There are {n} products with «{q}»:', pMore: 'Tell me a more specific one to see the details.', pAsk: '🔎 Tell me which product you are looking for, for example: <i>/p keychain Valencia</i>',
    pStock: '📦 You have <b>{n}</b> left', pMin: 'alert at {n}', pPrice: '💶 Price {p} · cost {c} · profit {g}', pSold: '🛒 Sold: {m} this month · {t} in total ({e})', pLast: 'last sale on {d}', pNever: '🛒 Not sold yet', pComps: '🔗 Includes: {l}', pBuy: '🧾 Last purchase: {d}', pOff: 'deactivated', pIdea: 'design idea',
    job: '🧰 New service <b>{num}</b>: <b>{what}</b>', jobSt: '🧰 Service <b>{num}</b> ({what}): <b>{st}</b>', jobPaid: '✅ Service <b>{num}</b> ({what}) completed and paid: <b>{total}</b>', jobPaidDep: 'paid on account {a} · paid now {b}', jobDep: '💶 Payment on account of <b>{a}</b> for service <b>{num}</b> ({what})',
    jobOwe: '<b>{n}</b> still owed', jobDeps: 'paid on account {n}', jobPrice: 'price {n}', jobNoPrice: 'no price yet', jobIsPaid: 'paid', st: { pendiente: 'pending', curso: 'in progress', listo: 'completed (not paid yet)', entregado: 'completed and paid' },
    svT: '🧰 <b>Services</b>', svOpen: '🔧 <b>Open</b> ({n})', svOwe: '💶 <b>To be paid</b> ({n}): <b>{total}</b> owed', svNone: '🧰 No pending services: everything is completed and paid. 👌', svOff: '🧰 Services are turned off in Settings.',
    svDay: '📋 <b>Reminder</b>: you have pending services',
    vStart: 'the job starts', vRem: '⏰ <b>Appointment {when}</b>{at}: service <b>{num}</b> ({what})', vSoon: 'in {t}', vTodayAt: 'today at {h}', vTmrAt: 'tomorrow at {h}', vToday: 'today', vTmr: 'tomorrow', vAtDay: 'on {d}', vAtH: ' at {h}', vPhone: '📞 {t}', vWhere: '📍 {t}',
    jVisitHelp: 'To set the time: <i>/visit {n} 12/12 10:30 what is left</i>',
    pPart: 'part {n}', pPend: '🗓 {p} pending', pCur: '🗓 {p} in progress', pPlan: 'planned {d}', pNoDate: 'no date', pToday: '<b>today</b>',
    svDone: '✅ <b>Completed and paid</b> in the last 7 days ({n})', svVisits: '🗓 <b>Upcoming visits</b>',
    jobPart: '🗓 Service <b>{num}</b> ({what}): {p} added{d}', jobPartDone: '✅ Service <b>{num}</b> ({what}): {p} done',
    jNew: '🧰 Service <b>{num}</b> recorded: {what}', jNewHelp: '🧰 To record a service, write:\n<code>/new Customer; what needs doing; price</code>\nE.g.: <i>/new Ana García; hang the living room lamp; 30</i>\nStart with “handyman” or “IT” to choose the type: <i>/new IT Pepe; format the laptop; 40</i>',
    jNext: 'Then, with its number:\n/visit {n} 12/12 10:30 what is left · add an appointment (I will remind you)\n/done {n} 2h what you did · today\'s visit, done\n/deposit {n} 10 bizum · a payment on account\n/paid {n} · completed and paid',
    jAsk: '🔎 Tell me the service number, for example: <i>{ex}</i>. /services shows the numbers.', jNotFound: '🔎 I can\'t find service “{q}”. /services shows the numbers.',
    jVisitOk: '🗓 Added {p} of service <b>{num}</b> ({what}){d}.', jDoneOk: '✅ Done today: {p} of service <b>{num}</b> ({what}){h}.', jLeft: 'Visits still pending: {l}', jAllDone: 'No visits left. When they pay you: /paid {n}',
    jPaidOk: '💶 Service <b>{num}</b> ({what}) completed and paid: <b>{total}</b> ({m}). 👌', jPaidAlready: '💶 Service <b>{num}</b> was already paid.', jDepOk: '💶 Recorded a payment on account of <b>{a}</b> on service <b>{num}</b> ({what}).', jDepAsk: '💶 Tell me how much they paid, for example: <i>/deposit {n} 10 bizum</i>', jNoSvc: '🧰 Turn on services in Taller3D Panel → Administration → Services to record them from here.', jBusy: 'Could not save. Please try again.',
    test: '✅ It works! From now on {app} will send its alerts here.', unknown: "I don't understand that command. Type /help.",
    spT: '🧵 <b>Spools</b>: {n} · <b>{kg} kg</b> of filament ({o} open, {c} sealed)', noSp: '🧵 You have no spools yet. Add them in Filaments.', spOpen: 'open, {g} g left', spClosed: '{n} sealed of {g} g', spEmpty: 'empty', spLowT: '⚠️ Less than {g} g left', noBrand: 'no brand',
    cmds: [['status', 'How the printers are doing'], ['stock', 'All your stock'], ['spools', 'Your filament spools'], ['low', 'What needs restocking'], ['sales', 'Sales today and this month'], ['services', 'Open jobs and what you are owed'], ['new', 'Record a service'], ['visit', 'Add another visit to a service'], ['done', 'Today\'s visit, done'], ['paid', 'Service completed and paid'], ['summary', 'Everything at once'], ['p', 'Find a product (e.g. /p keychain Valencia)'], ['help', 'What I can do']],
  },
};
const ALIAS = { nuevo: 'jnew', nuevoservicio: 'jnew', new: 'jnew', newservice: 'jnew', visita: 'jvisit', parte: 'jvisit', visit: 'jvisit', part: 'jvisit', hecho: 'jdone', hecha: 'jdone', done: 'jdone', cobrado: 'jpaid', finalizado: 'jpaid', paid: 'jpaid', acuenta: 'jdep', senal: 'jdep', deposit: 'jdep', estado: 'status', impresoras: 'status', granja: 'status', status: 'status', printers: 'status', stock: 'stock', inventario: 'stock', inventory: 'stock', poco: 'low', low: 'low', reponer: 'low', ventas: 'sales', sales: 'sales', servicios: 'services', servicio: 'services', trabajos: 'services', services: 'services', service: 'services', jobs: 'services', bobinas: 'spools', bobina: 'spools', filamento: 'spools', filamentos: 'spools', spools: 'spools', spool: 'spools', filament: 'spools', resumen: 'summary', summary: 'summary', ayuda: 'help', help: 'help', start: 'help', p: 'product', producto: 'product', productos: 'product', buscar: 'product', busca: 'product', cuantos: 'product', cuantas: 'product', product: 'product', find: 'product', id: 'id', chat: 'id' };

const esc = s => String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const fill = (t, o) => t.replace(/\{(\w+)\}/g, (_, k) => o[k] == null ? '' : o[k]);
const fmtMin = (m, lang) => { if (m == null || isNaN(m)) return ''; m = Math.round(m); return m >= 60 ? Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0') + ' min' : m + ' min'; };

const MNT = [['ejes', 'Limpiar y engrasar ejes y varillas', 'Clean and grease axes and rods', 200], ['boquilla', 'Limpiar la boquilla y el hotend', 'Clean the nozzle and hotend', 200], ['correas', 'Revisar la tensión de las correas', 'Check belt tension', 300], ['z', 'Engrasar los husillos del eje Z', 'Grease the Z-axis lead screws', 300], ['ventiladores', 'Limpiar ventiladores y quitar el polvo', 'Clean fans and remove dust', 500], ['ptfe', 'Revisar o cambiar el tubo PTFE', 'Check or replace the PTFE tube', 1000]];
function createTelegram({ getMeta, setMeta, allData, saveDoc = null, newId = () => Math.random().toString(36).slice(2, 14), livePrinters, appName: appNameFn = () => 'Taller3D Panel', version = '' }) {
  const N = () => { try { return appNameFn() || 'Taller3D Panel'; } catch { return 'Taller3D Panel'; } };
  let cfg = load();
  let pollGen = 0, offset = 0, polling = false;
  const seen = new Map(); // chats que han escrito al bot (para «Buscar mi chat»)
  const prog = new Map(); // id impresora -> último tramo de % avisado
  const alerts = new Map(); // id impresora -> { n: avisos ya vistos, job: trabajo } (la 1ª vez tras arrancar solo se apunta)
  // Encendida o apagada, guardado en la base de datos: así reiniciar o actualizar el servidor no manda
  // «se ha encendido», y solo se avisa una vez cuando de verdad estaba apagada y se enciende.
  let power = {}; try { power = JSON.parse(getMeta('telegram_power') || '{}') || {}; } catch { }
  const setPower = (id, v) => { if (power[id] === v) return; power[id] = v; try { setMeta('telegram_power', JSON.stringify(power)); } catch { } };

  function load() {
    let c = {}; try { c = JSON.parse(getMeta('telegram') || '{}') || {}; } catch { }
    // 1.0.54: los avisos de «apagada» y del % molestaban (de noche sobre todo). Se pasa una vez a lo nuevo.
    if (c.on && !c.v2) { c.on.progress = false; c.on.offline = true; c.v2 = 1; try { setMeta('telegram', JSON.stringify(c)); } catch { } }
    return { v2: 1, token: c.token || '', bot: c.bot || '', chat: c.chat || '', lang: c.lang === 'en' ? 'en' : 'es', on: { ...DEFAULT_ON, ...(c.on || {}) }, steps: Array.isArray(c.steps) && c.steps.length ? c.steps.filter(n => n > 0 && n < 100) : STEPS, before: BEFORE.includes(+c.before) ? +c.before : 60 };
  }
  const save = () => setMeta('telegram', JSON.stringify(cfg));
  const L = () => TXT[cfg.lang] || TXT.es;
  const ready = () => !!(cfg.token && cfg.chat);

  async function call(token, method, params = {}, timeoutMs = 15000) {
    if (!TOKEN_RE.test(token || '')) throw new Error('El token del bot no es válido. Cópialo entero de @BotFather');
    let r, j = {};
    try {
      r = await fetch(`${API}/bot${token}/${method}`, { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': `Taller3DPanel/${version}` }, body: JSON.stringify(params), signal: AbortSignal.timeout(timeoutMs) });
      j = await r.json().catch(() => ({}));
    } catch (e) {
      if (e.name === 'TimeoutError' && method === 'getUpdates') return { ok: true, result: [] };
      throw new Error('No se ha podido conectar con Telegram. ¿Tiene Internet el servidor?');
    }
    if (!r.ok || !j.ok) {
      const d = String(j.description || '').toLowerCase();
      if (r.status === 401 || r.status === 404) throw new Error('Telegram no reconoce ese token. Cópialo otra vez de @BotFather');
      if (r.status === 409) throw new Error('Este bot ya lo está usando otro programa. Usa un bot solo para el taller');
      if ((r.status === 400 || r.status === 403) && d.includes('chat')) throw new Error('Telegram no encuentra ese chat. Escribe algo a tu bot y pulsa «Buscar mi chat»');
      if (r.status === 403) throw new Error('El bot no puede escribirte. Abre tu bot en Telegram y pulsa «Iniciar»');
      throw new Error('Telegram ha respondido con un error (' + r.status + ')');
    }
    return j;
  }
  /** Telegram admite unos 4096 caracteres por mensaje: si el texto es más largo (mucho stock), se manda en varios trozos por líneas. */
  function chunks(text, max = 3800) {
    const out = []; let cur = '';
    for (const line of String(text).split('\n')) {
      const l = line.length > max ? line.slice(0, max) : line;
      if (cur && cur.length + 1 + l.length > max) { out.push(cur); cur = l; } else cur = cur ? cur + '\n' + l : l;
    }
    if (cur) out.push(cur);
    return out.length ? out : [''];
  }
  async function sendTo(token, chat, text) { let r; for (const c of chunks(text)) r = await call(token, 'sendMessage', { chat_id: chat, text: c, parse_mode: 'HTML', disable_web_page_preview: true }); return r; }
  /** Manda un aviso a tu chat. Si Telegram falla, no pasa nada: el aviso sigue en la web. */
  let lastSend = null; // último aviso: si llegó a Telegram o qué error dio (se ve en Administración → Bot de Telegram)
  function notify(text) {
    if (!ready()) return;
    const what = String(text).split('\n')[0].replace(/<[^>]+>/g, '').slice(0, 120);
    sendTo(cfg.token, cfg.chat, text).then(() => { lastSend = { at: Date.now(), ok: true, what }; }).catch(e => { lastSend = { at: Date.now(), ok: false, what, error: e.message }; console.error('Telegram:', e.message); });
  }

  // ---------- datos para las respuestas ----------
  const money = n => { try { const cur = (((allData().config || {}).main || {}).currency) || 'EUR'; return new Intl.NumberFormat(cfg.lang === 'en' ? 'en-GB' : 'es-ES', { style: 'currency', currency: cur }).format(+n || 0); } catch { return (+n || 0).toFixed(2) + ' €'; } };
  const tnum = n => '#' + String(n || 0).padStart(4, '0');
  const stateWord = sm => {
    const t = L();
    if (!sm || !sm.online) return t.off;
    return { RUNNING: t.printing, PREPARE: t.prep, SLICING: t.prep, PAUSE: t.paused, FINISH: t.done, FAILED: t.failed, IDLE: t.idle }[sm.state] || t.idle;
  };
  function statusText() {
    const t = L(), list = livePrinters();
    if (!list.length) return t.noPrinters;
    const icon = s => !s || !s.online ? '⚫' : s.state === 'RUNNING' || s.state === 'PREPARE' ? '🟣' : s.state === 'PAUSE' ? '🟡' : s.state === 'FAILED' ? '🔴' : s.state === 'FINISH' ? '🔵' : '🟢';
    const rows = list.map(({ doc, live }) => {
      if (!live) { const m = doc.status || 'libre'; const ic = m === 'imprimiendo' ? '🟣' : m === 'averiada' ? '🔴' : m === 'mantenimiento' ? '🟡' : '🟢'; return `${ic} <b>${esc(doc.name)}</b> · ${t.manual[m] || m}${doc.job ? '\n    📄 ' + esc(doc.job) : ''}`; }
      let r = `${icon(live)} <b>${esc(doc.name)}</b> · ${stateWord(live)}`;
      if (live.online && (live.state === 'RUNNING' || live.state === 'PAUSE')) {
        r += ` · <b>${live.percent ?? 0} %</b>`;
        const extra = [live.file ? '📄 ' + esc(live.file) : '', live.remaining != null ? fill(t.left, { t: fmtMin(live.remaining) }) : '', live.layers ? fill(t.layer, { a: live.layer, b: live.layers }) : ''].filter(Boolean);
        if (extra.length) r += '\n    ' + extra.join(' · ');
      }
      return r;
    });
    return t.printers + '\n' + rows.join('\n');
  }
  const catalog = () => Object.values(allData().products || {}).filter(x => (x.estado || 'listo') === 'listo' && !x.archived && !x.off);
  const isLow = x => !x.noRestock && (+x.stock || 0) <= (+x.min || 0) && (+x.min > 0 || (+x.stock || 0) <= 0);
  const byName = (a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'es', { sensitivity: 'base', numeric: true });
  const colorOf = x => Array.isArray(x.mats) && x.mats.length ? [...new Set(x.mats.map(m => m.color).filter(Boolean))].join(' + ') : (x.color || '');
  /** Solo lo que hay que reponer (para /poco y /resumen). */
  function lowText() {
    const t = L(), low = catalog().filter(isLow).sort((a, b) => (+a.stock || 0) - (+b.stock || 0) || byName(a, b));
    if (!low.length) return t.noLow;
    return t.low + '\n' + low.slice(0, 40).map(x => `• ${esc(x.name)}: ${(+x.stock || 0) <= 0 ? '<b>' + t.out + '</b>' : '<b>' + (+x.stock) + '</b> / ' + (+x.min)}`).join('\n') + (low.length > 40 ? '\n' + fill(t.more, { n: low.length - 40 }) : '');
  }
  /** TODO el stock: cada pieza del catálogo con lo que queda (para /stock). */
  function stockText() {
    const t = L(), all = catalog().sort(byName), p = all.filter(x => x.kind !== 'reventa'), r = all.filter(x => x.kind === 'reventa');
    const off = Object.values(allData().products || {}).filter(x => (x.estado || 'listo') === 'listo' && !x.archived && x.off && (+x.stock || 0) > 0).sort(byName);
    if (!all.length && !off.length) return t.none;
    const have = p.filter(x => (+x.stock || 0) > 0), out = p.filter(x => (+x.stock || 0) <= 0);
    const units = have.reduce((a, x) => a + (+x.stock || 0), 0);
    const hasV = x => Array.isArray(x.variants) && x.variants.length > 0;
    const row = x => {
      if (hasV(x)) return `• ${esc(x.name)}: <b>${+x.stock || 0}</b> ${t.ud}${isLow(x) ? ' ⚠️ ' + t.lowMark : ''}\n    ` + x.variants.map(v => `${esc(v.color)} <b>${+v.stock || 0}</b>`).join(' · ');
      const c = colorOf(x); return `• ${esc(x.name)}${c ? ' <i>(' + esc(c) + ')</i>' : ''}: <b>${+x.stock || 0}</b> ${t.ud}${isLow(x) ? ' ⚠️ ' + t.lowMark : ''}`;
    };
    const parts = [];
    if (p.length) parts.push(fill(t.all, { n: have.length, u: units }));
    if (have.length) parts.push(have.map(row).join('\n'));
    if (out.length) parts.push(t.outT + '\n' + out.map(x => `• ${esc(x.name)}`).join('\n'));
    if (r.length) {
      const rh = r.filter(x => (+x.stock || 0) > 0), ru = rh.reduce((a, x) => a + (+x.stock || 0), 0);
      parts.push(fill(t.resT, { n: r.length, u: ru }) + '\n' + r.map(x => (+x.stock || 0) > 0 ? row(x) : `• ${esc(x.name)}: <b>${t.out}</b>`).join('\n'));
    }
    if (off.length) parts.push(fill(t.offT, { n: off.length, u: off.reduce((a, x) => a + (+x.stock || 0), 0) }) + '\n' + off.map(row).join('\n'));
    return parts.join('\n\n');
  }
  /** Buscar un producto con tus palabras (/p llavero Valencia o «¿cuántos llaveros del Valencia me quedan?») */
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const STOP = new Set('cuantos cuantas cuanto cuanta quedan queda quedado tengo tienes tenemos hay me te nos dime dimelo dame decir digas di quiero saber que de del la las el los un una unos unas y o en con para por mi mis tu stock producto productos buscar busca p how many much left are is have i do the of a an any my in me show tell find product products'.split(' '));
  const stem = w => w.length > 4 ? w.replace(/(es|s)$/, '') : w.length > 3 ? w.replace(/s$/, '') : w;
  const SYN = { bombilla: 'led', bombillita: 'led', luce: 'led', luz: 'led', lucecita: 'led', bulb: 'led', light: 'led', glue: 'pegament', cola: 'pegament', pegamento: 'pegament', magnet: 'iman', imane: 'iman', keychain: 'llavero', llaverito: 'llavero', ring: 'anilla', anillo: 'anilla', anilla: 'anilla', tag: 'nfc', chip: 'nfc', abridor: 'abrebotella', abrebotella: 'abrebotella', opener: 'abrebotella', badge: 'chapa' };
  const has = (h, w) => h.includes(w) || (SYN[w] && h.includes(SYN[w]));
  function findProducts(q) {
    const words = norm(q).replace(/[^a-z0-9ñ×x.,\s-]/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w)).map(stem);
    if (!words.length) return { words, list: [] };
    const all = Object.values(allData().products || {}).filter(x => !x.archived);
    const hay = x => norm([x.name, x.code, x.longName, x.cat, ...(Array.isArray(x.variants) ? x.variants.map(v => v.color) : [])].join(' '));
    let list = all.filter(x => { const h = hay(x); return words.every(w => has(h, w)); });
    if (!list.length && words.length > 1) list = all.filter(x => { const h = norm(x.name); return words.filter(w => has(h, w)).length >= Math.max(1, words.length - 1); });
    return { words, list: list.sort((a, b) => (a.off ? 1 : 0) - (b.off ? 1 : 0) || byName(a, b)) };
  }
  function productText(q) {
    const t = L(), dloc = cfg.lang === 'en' ? 'en-GB' : 'es-ES', fd = n => new Date(n).toLocaleDateString(dloc, { day: 'numeric', month: 'short', year: 'numeric' });
    if (!String(q || '').trim()) return t.pAsk;
    const { list } = findProducts(q);
    if (!list.length) return fill(t.pNone, { q: esc(String(q).trim().slice(0, 60)) });
    const st = x => +x.stock || 0;
    if (list.length > 5) return fill(t.pMany, { n: list.length, q: esc(String(q).trim().slice(0, 60)) }) + '\n' + list.slice(0, 30).map(x => `• ${esc(x.name)}: <b>${st(x)}</b> ${t.ud}`).join('\n') + (list.length > 30 ? '\n' + fill(t.more, { n: list.length - 30 }) : '') + '\n' + t.pMore;
    const sales = Object.values(allData().sales || {}).filter(s => s.status !== 'anulado'), prods = allData().products || {};
    const m0 = new Date(); m0.setHours(0, 0, 0, 0); m0.setDate(1);
    const one = x => {
      let tot = 0, mon = 0, eur = 0, last = 0;
      for (const s of sales) for (const i of s.items || []) if (i.pid === x.id) { const q2 = +i.qty || 0; tot += q2; eur += q2 * (+i.price || 0); if (s.date >= +m0) mon += q2; if (s.date > last) last = s.date; }
      const cost = +x.cost || 0, comps = Array.isArray(x.comps) ? x.comps.filter(c => c && c.pid) : [];
      const cc = x.kind === 'reventa' ? 0 : comps.reduce((a, c) => a + (+((prods[c.pid] || {}).cost) || 0) * (+c.qty || 1), 0), price = +x.price || 0;
      const tags = [x.code, x.cat, x.off ? t.pOff : '', (x.estado || 'listo') !== 'listo' ? t.pIdea : ''].filter(Boolean).map(esc).join(' · ');
      const out = [`<b>${esc(x.name)}</b>${tags ? ' <i>(' + tags + ')</i>' : ''}`];
      out.push(fill(t.pStock, { n: st(x) }) + ' ' + t.ud + (+x.min > 0 ? ' · ' + fill(t.pMin, { n: +x.min }) : '') + (isLow(x) ? ' ⚠️ ' + t.lowMark : ''));
      if (Array.isArray(x.variants) && x.variants.length) out.push('    ' + x.variants.map(v => `${esc(v.color)} <b>${+v.stock || 0}</b>`).join(' · '));
      if (price || cost) out.push(fill(t.pPrice, { p: money(price), c: money(cost + cc), g: money(price - cost - cc) }));
      if (comps.length) out.push(fill(t.pComps, { l: comps.map(c => esc((prods[c.pid] || {}).name || c.name || '?') + (+c.qty > 1 ? ' ×' + (+c.qty) : '')).join(', ') }));
      out.push(tot ? fill(t.pSold, { m: mon, t: tot, e: money(eur) }) + (last ? ' · ' + fill(t.pLast, { d: fd(last) }) : '') : t.pNever);
      if (x.kind === 'reventa') { const mv = Object.values(allData().moves || {}).filter(m => m.pid === x.id && m.type === 'compra' && +m.qty > 0).sort((a, b) => b.date - a.date)[0]; const d = mv ? mv.date : +x.boughtAt || 0; if (d) out.push(fill(t.pBuy, { d: fd(d) })); }
      return out.join('\n');
    };
    return list.map(one).join('\n\n');
  }
  /** Inventario de bobinas: marca, color, kilos que quedan y si están empezadas (para /bobinas y /resumen). */
  function spoolsText() {
    const t = L(), all = Object.values(allData().spools || {});
    if (!all.length) return t.noSp;
    const nf = (n, d = 0) => new Intl.NumberFormat(cfg.lang === 'en' ? 'en-GB' : 'es-ES', { maximumFractionDigits: d, minimumFractionDigits: d }).format(+n || 0);
    const size = s => +s.size || 1000, closed = s => Math.max(0, Math.round(+s.closed || 0)), left = s => Math.max(0, +s.left || 0);
    const open = s => left(s) > 0 && (!!s.started || left(s) < size(s) - 5);
    const sealed = s => closed(s) + (left(s) > 0 && !open(s) ? 1 : 0);
    const total = s => left(s) + closed(s) * size(s);
    const nm = s => [s.brand && s.brand !== 'Genérico' ? s.brand : '', s.line || s.material, s.color].filter(Boolean).join(' · ') || t.noBrand;
    const sorted = all.slice().sort((a, b) => String(a.brand || '').localeCompare(String(b.brand || ''), 'es') || String(a.line || a.material || '').localeCompare(String(b.line || b.material || ''), 'es') || String(a.color || '').localeCompare(String(b.color || ''), 'es'));
    const nO = all.filter(open).length, nC = all.reduce((a, s) => a + sealed(s), 0), kg = all.reduce((a, s) => a + total(s), 0) / 1000;
    const rows = sorted.map(s => {
      const parts = [];
      if (open(s)) parts.push(fill(t.spOpen, { g: nf(left(s)) }));
      if (sealed(s)) parts.push(fill(t.spClosed, { n: sealed(s), g: nf(size(s)) }));
      if (!parts.length) parts.push(t.spEmpty);
      if (s.locText && total(s) > 0) parts.push('📍 ' + esc(s.locText));
      return `• <b>${esc(nm(s))}</b>${s.material && s.line && !String(s.line).includes(s.material) ? ' <i>(' + esc(s.material) + ')</i>' : ''}: <b>${nf(total(s) / 1000, 2)} kg</b>\n    ${parts.join(' · ')}`;
    });
    return fill(t.spT, { n: nO + nC, kg: nf(kg, 2), o: nO, c: nC }) + '\n' + rows.join('\n');
  }
  function salesText() {
    const t = L(), s = Object.values(allData().sales || {}).filter(x => x.status !== 'anulado');
    const d0 = new Date(); d0.setHours(0, 0, 0, 0); const m0 = new Date(d0); m0.setDate(1);
    const sum = l => l.reduce((a, x) => a + (+x.total || 0), 0);
    const today = s.filter(x => x.date >= +d0), month = s.filter(x => x.date >= +m0), pend = s.filter(x => x.status === 'pendiente');
    const nn = n => n + ' ' + (n === 1 ? t.one : t.many);
    const out = [fill(t.salesToday, { n: nn(today.length), total: money(sum(today)) }), fill(t.salesMonth, { n: nn(month.length), total: money(sum(month)) })];
    if (pend.length) out.push(fill(t.salesPend, { total: money(sum(pend)) }));
    const last = s.sort((a, b) => b.date - a.date)[0];
    if (last) out.push(fill(t.last, { num: tnum(last.num), total: money(last.total), when: new Date(last.date).toLocaleString(cfg.lang === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) }));
    return out.join('\n');
  }
  // ---------- servicios (informática y manitas) ----------
  const jnum = n => 'S-' + String(n || 0).padStart(4, '0');
  const depSum = l => +((l || []).reduce((a, x) => a + (+x.a || 0), 0)).toFixed(2);
  const jobOwed = j => j.paid ? 0 : Math.max(0, +((+j.price || 0) - depSum(j.deps)).toFixed(2));
  const jobCats = j => Array.isArray(j.cats) && j.cats.length ? j.cats : (j.type ? [j.type] : ['Otro']);
  const mainCfg = () => ((allData().config || {}).main || {});
  /** Si tienes desactivados los de informática o los de manitas (Ajustes → Servicios), sus trabajos no avisan. */
  function jobOn(j) {
    const c = mainCfg(), it = svcIt(c), man = svcMan(c);
    return jobCats(j).some(n => n === 'Otro' ? (it || man) : n === 'Manitas' ? man : it);
  }
  // Módulos opcionales: si nunca se tocó el ajuste, solo cuentan si ya hay trabajos de ese tipo (instalación nueva: desactivados)
  const svcHas = m => Object.values(allData().jobs || {}).some(j => { const c = jobCats(j); return m ? c.includes('Manitas') : c.some(n => n !== 'Manitas'); });
  const svcIt = c => c.itOn == null ? svcHas(false) : c.itOn !== false;
  const svcMan = c => c.manOn == null ? svcHas(true) : c.manOn !== false;
  const svcOn = () => { const c = mainCfg(); return svcIt(c) || svcMan(c); };
  const jobWhat = j => esc(jobCats(j).join(' + ')) + (j.customerName ? ' · ' + esc(j.customerName) : '');
  /** «precio 60 € · a cuenta 20 € · faltan 40 € por cobrar» */
  function jobMoney(j) {
    const t = L(), dep = depSum(j.deps), owe = jobOwed(j);
    if (!(+j.price > 0)) return t.jobNoPrice;
    if (j.paid) return fill(t.jobPrice, { n: money(j.price) }) + ' · ' + t.jobIsPaid;
    return [fill(t.jobPrice, { n: money(j.price) }), dep > 0 && !j.paid ? fill(t.jobDeps, { n: money(dep) }) : '', owe > 0 ? fill(t.jobOwe, { n: money(owe) }) : ''].filter(Boolean).join(' · ');
  }
  // Partes (visitas): [{s, e, h, n}] = empieza o fecha prevista, termina (0 = sin terminar), horas, qué se hizo
  const jParts = j => Array.isArray(j.parts) ? j.parts : [];
  const day0 = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const sDay = x => x ? new Date(x).toLocaleDateString(cfg.lang === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'short' }) : '';
  const partFut = x => (x.e && x.e >= day0(Date.now()) + 864e5) || (x.s && hOk(x.t) && citaAt(x) > Date.now());
  const partSt = x => x.e && !partFut(x) ? 'done' : x.e ? 'pend' : x.s && x.s < day0(Date.now()) + 864e5 && !(hOk(x.t) && citaAt(x) > Date.now()) ? 'cur' : 'pend';
  const pName = k => fill(L().pPart, { n: k + 1 });
  const hOk = h => /^([01]?\d|2[0-3]):[0-5]\d$/.test(String(h || '')) ? String(h).padStart(5, '0') : '';
  const pWhen = x => { const t = L(), h = hOk(x.t); return x.s ? (day0(x.s) === day0(Date.now()) ? t.pToday : fill(t.pPlan, { d: sDay(x.s) })) + (h ? ' · ' + h : '') : t.pNoDate; };
  /** «🗓 2ª parte pendiente · prevista 10 dic» de la primera visita sin terminar */
  function partsLine(j) {
    const l = jParts(j), k = l.findIndex(x => !x.e); if (k < 0) return '';
    const x = l[k], t = L();
    return partSt(x) === 'cur' ? fill(t.pCur, { p: pName(k) }) : fill(t.pPend, { p: pName(k) }) + ' · ' + pWhen(x);
  }
  const openJ = j => j.status === 'pendiente' || j.status === 'curso' || !j.status;
  const oweJ = j => !openJ(j) && jobOwed(j) > 0;
  function servicesText(compact) {
    const t = L();
    if (!svcOn()) return compact ? '' : t.svOff;
    const js = Object.values(allData().jobs || {}).filter(jobOn).sort((a, b) => (a.date || 0) - (b.date || 0));
    const open = js.filter(openJ), owe = js.filter(oweJ), wk = Date.now() - 7 * 864e5;
    const done = compact ? [] : js.filter(j => !openJ(j) && !oweJ(j) && (+j.payDate || +j.date || 0) >= wk);
    const visits = js.filter(j => !(j.paid && j.status === 'entregado')).flatMap(j => jobCitas(j).map(o => ({ j, ...o }))).filter(o => o.x.s >= day0(Date.now())).sort((a, b) => citaAt(a.x) - citaAt(b.x));
    if (!open.length && !owe.length) return compact ? '' : [t.svNone, done.length ? fill(t.svDone, { n: done.length }) + '\n' + done.slice(0, 10).map(j => `• <b>${jnum(j.num)}</b> ${jobWhat(j)} · ${jobMoney(j)}`).join('\n') : ''].filter(Boolean).join('\n\n');
    const d = x => x.date ? new Date(x.date).toLocaleDateString(cfg.lang === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'short' }) : '';
    const row = j => `• <b>${jnum(j.num)}</b> ${jobWhat(j)}${j.device ? ' · ' + esc(j.device) : ''}${d(j) ? ' · <i>' + d(j) + '</i>' : ''}\n    ${openJ(j) ? (t.st[j.status] || t.st.pendiente) + ' · ' : ''}${jobMoney(j)}${partsLine(j) ? '\n    ' + partsLine(j) : ''}`;
    const out = [compact ? '' : t.svT];
    if (open.length) out.push(fill(t.svOpen, { n: open.length }) + '\n' + open.slice(0, 25).map(row).join('\n') + (open.length > 25 ? '\n' + fill(t.more, { n: open.length - 25 }) : ''));
    if (owe.length) out.push(fill(t.svOwe, { n: owe.length, total: money(owe.reduce((a, j) => a + jobOwed(j), 0)) }) + '\n' + owe.slice(0, 25).map(row).join('\n') + (owe.length > 25 ? '\n' + fill(t.more, { n: owe.length - 25 }) : ''));
    if (visits.length) out.push(t.svVisits + '\n' + visits.slice(0, 10).map(o => `• ${day0(o.x.s) === day0(Date.now()) ? t.pToday : '<b>' + sDay(o.x.s) + '</b>'}${hOk(o.x.t) ? ' <b>' + hOk(o.x.t) + '</b>' : ''} · <b>${jnum(o.j.num)}</b> ${jobWhat(o.j)} · ${o.k < 0 ? L().vStart : pName(o.k)}${o.x.n ? ' · ' + esc(String(o.x.n).slice(0, 80)) : ''}`).join('\n'));
    if (done.length) out.push(fill(t.svDone, { n: done.length }) + '\n' + done.slice(0, 10).map(j => `• <b>${jnum(j.num)}</b> ${jobWhat(j)} · ${jobMoney(j)}`).join('\n'));
    return out.filter(Boolean).join('\n');
  }
  /** Un recordatorio al día (a las 9 de la mañana), solo si hay algo pendiente. La fecha se guarda: reiniciar no lo repite. */
  const DAY_HOUR = Math.min(23, Math.max(0, parseInt(process.env.TELEGRAM_DAY_HOUR || '9', 10) || 9));
  function dailyCheck() {
    if (!ready() || !cfg.on.jobsDay) return;
    const now = new Date(); if (now.getHours() < DAY_HOUR) return;
    const day = now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
    if (getMeta('telegram_jobs_day') === day) return;
    setMeta('telegram_jobs_day', day);
    const txt = servicesText(true);
    if (txt) notify(L().svDay + '\n' + txt);
  }
  setInterval(() => { try { dailyCheck(); } catch (e) { console.error('Telegram:', e.message); } }, 5 * 60000).unref();
  setTimeout(() => { try { dailyCheck(); } catch { } }, 60000).unref();
  // ---------- citas con clientes: aviso antes de cada visita pendiente de un servicio ----------
  /** Hora de la cita: el día de la visita y su hora (sin hora: a las 9 de la mañana de ese día). */
  function citaAt(x) { const d = new Date(x.s), h = hOk(x.t); if (h) d.setHours(+h.slice(0, 2), +h.slice(3), 0, 0); else d.setHours(DAY_HOUR, 0, 0, 0); return d.getTime(); }
  /** Citas de un trabajo: partes sin terminar (o con su hora aún por llegar) y, si no hay una parte ese día, su fecha de inicio
   *  cuando es de un día que aún no ha llegado o tiene hora (k = -1). */
  function jobCitas(j) {
    const t0 = day0(Date.now()), l = jParts(j).map((x, k) => ({ x, k })).filter(o => o.x.s && (!o.x.e || partFut(o.x)));
    if (j.date && !(j.paid && j.status === 'entregado') && day0(j.date) >= t0 && (hOk(j.t) || day0(j.date) > t0) && !l.some(o => day0(o.x.s) === day0(j.date))) l.push({ x: { s: j.date, t: j.t, n: '' }, k: -1 });
    return l;
  }
  let citaSent = {}; try { citaSent = JSON.parse(getMeta('telegram_citas') || '{}') || {}; } catch { }
  function citaCheck() {
    if (!ready() || !cfg.on.visits || !svcOn()) return;
    const now = Date.now(), t = L(), en = cfg.lang === 'en', before = (BEFORE.includes(+cfg.before) ? +cfg.before : 60) * 6e4;
    const loc = en ? 'en-GB' : 'es-ES', cs = Object.values(allData().customers || {});
    let changed = false;
    for (const j of Object.values(allData().jobs || {})) {
      if (!jobOn(j) || (j.paid && j.status === 'entregado')) continue;
      // Las partes pendientes con fecha y, si no tiene ninguna, el trabajo abierto con su fecha de inicio (con hora o de otro día)
      jobCitas(j).forEach(({ x, k }) => {
        const at = citaAt(x), h = hOk(x.t), key = j.id + ':' + k, sig = at + '';
        if (citaSent[key] === sig || at < now - 30 * 6e4) return;
        // Con hora: X minutos antes. Sin hora: a las 9 de ese día (o la víspera si se pidió «el día antes»).
        const when = h ? at - before : (before >= 1440 * 6e4 ? at - 864e5 : at);
        if (now < when) return;
        citaSent[key] = sig; changed = true;
        if (at < now - 5 * 6e4) return; // ya pasó: no se avisa tarde
        const diff = Math.round((at - now) / 6e4), today = day0(at) === day0(now), tmr = day0(at) === day0(now + 864e5);
        const wh = h ? (today ? fill(t.vTodayAt, { h }) : tmr ? fill(t.vTmrAt, { h }) : fill(t.vAtDay, { d: sDay(at) }) + fill(t.vAtH, { h })) : (today ? t.vToday : tmr ? t.vTmr : fill(t.vAtDay, { d: sDay(at) }));
        const c = cs.find(z => z.id === j.customerId) || cs.find(z => j.customerName && z.name === j.customerName) || {};
        const tel = c.phone || c.tel || c.telefono || '';
        notify([fill(t.vRem, { when: wh, at: h && diff > 0 && diff <= 180 ? ' (' + fill(t.vSoon, { t: fmtMin(diff) }) + ')' : '', num: jnum(j.num), what: jobWhat(j) }),
          j.customerName ? '👤 ' + esc(j.customerName) + (tel ? ' · ' + fill(t.vPhone, { t: esc(tel) }) : '') : '',
          j.device && jobCats(j).includes('Manitas') ? fill(t.vWhere, { t: esc(j.device) }) : '',
          '🗓 ' + (k < 0 ? t.vStart : pName(k)) + (x.n ? ' · ' + esc(String(x.n).slice(0, 160)) : j.desc ? ' · ' + esc(String(j.desc).slice(0, 160)) : '')].filter(Boolean).join('\n'));
      });
    }
    // Se olvidan las citas de hace más de 2 días
    for (const [k, v] of Object.entries(citaSent)) if (+v < now - 2 * 864e5) { delete citaSent[k]; changed = true; }
    if (changed) try { setMeta('telegram_citas', JSON.stringify(citaSent)); } catch { }
  }
  setInterval(() => { try { citaCheck(); } catch (e) { console.error('Telegram:', e.message); } }, 60000).unref();
  setTimeout(() => { try { citaCheck(); } catch { } }, 20000).unref();
  // ---------- apuntar servicios desde el bot ----------
  const PAYW = { efectivo: 'Efectivo', cash: 'Efectivo', tarjeta: 'Tarjeta', card: 'Tarjeta', bizum: 'Bizum', transferencia: 'Transferencia', transfer: 'Transferencia', banco: 'Transferencia', bank: 'Transferencia', paypal: 'PayPal' };
  const numOf = s => { const m = String(s).match(/(\d+(?:[.,]\d+)?)/); return m ? +m[1].replace(',', '.') : 0; };
  const payOf = s => { for (const w of norm(s).split(/[^a-z]+/)) if (PAYW[w]) return PAYW[w]; return ''; };
  /** «12/12», «12-12-2026», «hoy», «mañana» → fecha (a mediodía). Sin año: este año, o el que viene si ya pasó hace tiempo. */
  function dateOf(s) {
    const n = norm(s), now = new Date();
    const at = (y, m, d) => new Date(y, m, d, 12).getTime();
    if (/\b(hoy|today)\b/.test(n)) return { t: at(now.getFullYear(), now.getMonth(), now.getDate()), m: n.match(/\b(hoy|today)\b/)[0] };
    if (/\b(manana|tomorrow)\b/.test(n)) return { t: at(now.getFullYear(), now.getMonth(), now.getDate() + 1), m: s.match(/\b(mañana|manana|tomorrow)\b/i)[0] };
    const m = s.match(/\b(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?\b/); if (!m) return null;
    let y = m[3] ? +m[3] : now.getFullYear(); if (y < 100) y += 2000;
    let t = at(y, +m[2] - 1, +m[1]); if (!m[3] && t < Date.now() - 60 * 864e5) t = at(y + 1, +m[2] - 1, +m[1]);
    return isNaN(t) ? null : { t, m: m[0] };
  }
  function findJob(arg, ex) {
    const t = L(), m = String(arg).match(/^\s*(?:s\s*-?\s*)?0*(\d+)\b/i);
    if (!m) return { err: fill(t.jAsk, { ex }) };
    const j = Object.values(allData().jobs || {}).find(x => +x.num === +m[1]);
    if (!j) return { err: fill(t.jNotFound, { q: esc(m[0].trim()) }) };
    return { j: JSON.parse(JSON.stringify(j)), rest: String(arg).slice(m[0].length).trim() };
  }
  const store = j => { const id = j.id; const d = { ...j }; delete d.id; saveDoc('jobs', id, d); return d; };
  const pendList = j => jParts(j).map((x, k) => ({ x, k })).filter(o => !o.x.e).map(o => pName(o.k) + ' (' + pWhen(o.x).replace(/<[^>]+>/g, '') + ')').join(', ');
  const sumHours = j => { const h = +jParts(j).reduce((a, x) => a + (+x.h || 0), 0).toFixed(2); if (h > 0) j.hours = h; };
  function jobCmd(cmd, arg) {
    const t = L(), en = cfg.lang === 'en';
    if (!saveDoc) return t.unknown;
    if (!svcOn()) return t.jNoSvc;
    const now = Date.now(), today = new Date(new Date().setHours(12, 0, 0, 0)).getTime();
    try {
      if (cmd === 'jnew') {
        let a = String(arg || '').trim(); if (!a) return t.jNewHelp;
        const c = mainCfg(); let cats = svcMan(c) ? ['Manitas'] : ['Otro'];
        const pm = norm(a).match(/^(manitas|handyman|informatica|it|ordenador|pc)\b\s*/);
        if (pm) { cats = /^(manitas|handyman)/.test(pm[1]) ? ['Manitas'] : ['Otro']; a = a.slice(pm[0].length).trim(); }
        let bits = a.split(';').map(x => x.trim()); if (bits.length === 1) bits = ['', bits[0]];
        let [cli, desc = '', price = ''] = bits; if (!price && /^\d+(?:[.,]\d+)?\s*€?$/.test(desc)) { price = desc; desc = ''; }
        const custs = Object.entries(allData().customers || {}).map(([id, x]) => ({ id, ...x })), nc = norm(cli);
        const cu = nc ? (custs.find(x => norm(x.name) === nc) || (custs.filter(x => norm(x.name).includes(nc)).length === 1 ? custs.find(x => norm(x.name).includes(nc)) : null)) : null;
        const pr = +numOf(price).toFixed(2), num = Math.max(0, ...Object.values(allData().jobs || {}).map(x => +x.num || 0)) + 1;
        const j = { id: newId(), num, date: today, customerId: cu ? cu.id : '', customerName: cu ? cu.name : cli, cats, type: cats.join(' + '), device: '', brand: '', desc, status: 'pendiente', price: pr, priceMan: pr > 0, tip: 0, cost: 0, mat: 0, mats: [], hours: 0, paid: false, method: 'Efectivo', payDate: 0, notes: '', photos: [], deps: [], parts: [], by: 'telegram' };
        store(j);
        return [fill(t.jNew, { num: jnum(num), what: jobWhat(j) }), desc ? '📝 ' + esc(desc) : '', '💶 ' + jobMoney(j)].filter(Boolean).join('\n') + '\n\n' + fill(t.jNext, { n: num });
      }
      const ex = { jvisit: (en ? '/visit' : '/visita') + ' 2 12/12', jdone: (en ? '/done' : '/hecho') + ' 2 2h', jpaid: (en ? '/paid' : '/cobrado') + ' 2', jdep: (en ? '/deposit' : '/acuenta') + ' 2 10' }[cmd];
      const f = findJob(arg, ex); if (f.err) return f.err;
      const j = f.j, num = jnum(j.num), what = jobWhat(j); let rest = f.rest; j.parts = jParts(j).slice();
      if (cmd === 'jvisit') {
        const d = dateOf(rest); if (d) rest = rest.replace(d.m, '').trim();
        // Hora: «10:30», «a las 10», «at 10» (el aviso del bot sale antes de la cita)
        let hr = ''; const hm = rest.match(/(?:\b(?:a las|a la|at)\s+)?\b([01]?\d|2[0-3])[:h.]([0-5]\d)\b|\b(?:a las|a la|at)\s+([01]?\d|2[0-3])\b(?:\s*h\b)?/i);
        if (hm) { hr = String(hm[1] || hm[3]).padStart(2, '0') + ':' + (hm[2] || '00'); rest = rest.replace(hm[0], '').trim(); }
        j.parts.push({ s: d ? d.t : 0, e: 0, h: 0, n: rest.replace(/^[:\-·,\s]+/, ''), ...(hr ? { t: hr } : {}) });
        if (j.status === 'listo' || j.status === 'entregado') j.status = 'curso';
        store(j); const k = j.parts.length - 1;
        return fill(t.jVisitOk, { p: pName(k), num, what, d: ' · ' + pWhen(j.parts[k]) }) + (j.parts[k].t ? '' : '\n' + fill(t.jVisitHelp, { n: j.num }));
      }
      if (cmd === 'jdone') {
        const hm = rest.match(/(\d+(?:[.,]\d+)?)\s*(?:h|horas?|hours?)\b/i); let h = 0; if (hm) { h = +hm[1].replace(',', '.'); rest = rest.replace(hm[0], '').trim(); }
        const note = rest.replace(/^[:\-·,\s]+/, ''); let k = j.parts.findIndex(x => !x.e);
        if (k < 0) { j.parts.push({ s: today, e: today, h, n: note }); k = j.parts.length - 1; }
        else { const x = j.parts[k]; if (!x.s || x.s > today) x.s = today; x.e = today; if (h) x.h = h; if (note) x.n = x.n ? x.n + ' · ' + note : note; }
        sumHours(j); const left = pendList(j); if (!j.paid) j.status = left ? 'curso' : 'listo';
        store(j);
        return [fill(t.jDoneOk, { p: pName(k), num, what, h: h ? ' (' + String(h).replace('.', en ? '.' : ',') + ' h)' : '' }), '💶 ' + jobMoney(j), left ? fill(t.jLeft, { l: esc(left) }) : fill(t.jAllDone, { n: j.num })].join('\n');
      }
      if (cmd === 'jpaid') {
        if (j.paid && j.status === 'entregado') return fill(t.jPaidAlready, { num });
        j.parts.forEach(x => { if (!x.e) { if (!x.s || x.s > today) x.s = today; x.e = today; } });
        sumHours(j); j.status = 'entregado'; j.paid = true; j.method = payOf(rest) || j.method || 'Efectivo'; j.payDate = j.payDate || now;
        store(j);
        return fill(t.jPaidOk, { num, what, total: money((+j.price || 0) + (+j.tip || 0)), m: esc(j.method) });
      }
      if (cmd === 'jdep') {
        const a = +numOf(rest).toFixed(2); if (!(a > 0)) return fill(t.jDepAsk, { n: j.num });
        j.deps = (j.deps || []).concat([{ d: now, a, m: payOf(rest) || 'Efectivo' }]);
        if (+j.price > 0 && depSum(j.deps) >= +j.price - 0.004) { j.paid = true; j.payDate = j.payDate || now; const x = +(depSum(j.deps) - (+j.price || 0)).toFixed(2); if (x > 0) j.tip = x; }
        store(j);
        return fill(t.jDepOk, { a: money(a), num, what }) + '\n💶 ' + jobMoney(j);
      }
    } catch (e) { console.error('Telegram:', e.message); return t.jBusy; }
    return t.unknown;
  }
  function answer(cmd, arg = '') {
    if (/^j(new|visit|done|paid|dep)$/.test(cmd)) return jobCmd(cmd, arg);
    const t = L();
    switch (cmd) {
      case 'status': return statusText();
      case 'stock': return stockText();
      case 'low': return lowText();
      case 'sales': return salesText();
      case 'services': return servicesText();
      case 'spools': return spoolsText();
      case 'summary': return [statusText(), salesText(), servicesText(true) ? L().svT + '\n' + servicesText(true) : '', spoolsText(), lowText()].filter(Boolean).join('\n\n');
      case 'help': return fill(t.help, { app: N() });
      case 'product': return productText(arg);
      default: return t.unknown;
    }
  }

  // ---------- escuchar lo que te escriben (long polling) ----------
  async function pollLoop(gen) {
    polling = true;
    try { await call(cfg.token, 'deleteWebhook', {}); } catch { }
    let wait = 0;
    while (gen === pollGen && cfg.token) {
      if (wait) await new Promise(r => setTimeout(r, wait));
      if (gen !== pollGen) break;
      try {
        const j = await call(cfg.token, 'getUpdates', { offset, timeout: 50, allowed_updates: ['message', 'channel_post'] }, 60000);
        wait = 0;
        for (const u of j.result || []) {
          offset = u.update_id + 1;
          const m = u.message || u.channel_post; if (!m || !m.chat) continue;
          const ch = m.chat, id = String(ch.id);
          seen.set(id, { id, name: ch.title || [ch.first_name, ch.last_name].filter(Boolean).join(' ') || ch.username || id, type: ch.type || '', at: Date.now() });
          if (gen !== pollGen) break;
          const text = String(m.text || '').trim();
          const isMine = cfg.chat && (id === String(cfg.chat) || (ch.username && '@' + ch.username === cfg.chat));
          if (!isMine) {
            // a quien no es tu chat solo se le dice su número (y solo mientras no hay chat guardado)
            if (!cfg.chat && ch.type === 'private') sendTo(cfg.token, id, fill(L().who, { id })).catch(() => { });
            continue;
          }
          if (!text.startsWith('/')) { if (text) { const hit = findProducts(text).list.length; sendTo(cfg.token, id, hit ? productText(text) : /^(hola|hi|hello|buenas|ayuda|help)\b/i.test(norm(text)) ? answer('help') : productText(text)).catch(() => { }); } continue; }
          const w0 = text.slice(1).split(/[\s@]/)[0].toLowerCase(), cmd = ALIAS[norm(w0)] || '', arg = text.slice(1 + text.slice(1).split(/\s/)[0].length).trim();
          const out = cmd === 'id' ? fill(L().who, { id }) : answer(cmd, arg);
          sendTo(cfg.token, id, out).catch(e => console.error('Telegram:', e.message));
        }
      } catch (e) {
        console.error('Telegram:', e.message);
        wait = /token/.test(e.message) ? 300000 : /otro programa/.test(e.message) ? 60000 : 15000;
      }
    }
    polling = false;
  }
  function restart() {
    pollGen++; offset = 0;
    if (cfg.token) setTimeout(() => pollLoop(pollGen), polling ? 1500 : 0);
  }
  async function setCommands() {
    for (const lang of ['es', 'en']) {
      try { await call(cfg.token, 'setMyCommands', { commands: TXT[lang].cmds.map(([command, description]) => ({ command, description })), ...(lang === 'en' ? { language_code: 'en' } : {}) }); } catch { }
    }
    try { await call(cfg.token, 'setMyCommands', { commands: TXT[cfg.lang].cmds.map(([command, description]) => ({ command, description })) }); } catch { }
  }

  // ---------- avisos de la granja (los llama server.js) ----------
  function printerEvent(ev, d, sm) {
    if (!ready()) return;
    const t = L(), name = esc(d.name || 'Impresora'), lines = [];
    const fileL = f => f ? fill(t.file, { file: esc(f) }) : '';
    const key = { start: 'start', running: 'start', resume: 'pause', pause: 'pause', finish: 'finish', fail: 'fail', offline: 'offline', online: 'offline' }[ev];
    if (ev === 'offline') { setPower(d.pid, 'off'); return; } // apagada: ni un mensaje
    if (ev === 'online') { const was = power[d.pid]; setPower(d.pid, 'on'); if (was !== 'off') return; }
    if (!key || !cfg.on[key]) return;
    if (ev === 'start' || ev === 'running') { prog.set(d.pid, ev === 'running' ? Math.max(0, ...cfg.steps.filter(s => s <= (d.percent || 0))) : 0); }
    if (ev === 'finish' || ev === 'fail') prog.delete(d.pid);
    if (ev === 'running') return; // al arrancar el servidor con una impresión a medias no se avisa, solo se sigue su %
    lines.push(fill(t[ev], { name, pct: d.percent ?? (sm && sm.percent) ?? 0 }));
    if (ev !== 'offline' && ev !== 'online') lines.push(fileL(d.file || (sm && sm.file)));
    if (ev === 'start' && ((d.remaining ?? (sm && sm.remaining)) > 0)) lines.push(fill(t.left, { t: fmtMin(d.remaining ?? sm.remaining) }) + (d.layers ? ' · ' + d.layers + (cfg.lang === 'en' ? ' layers' : ' capas') : ''));
    if (ev === 'finish' && d.mins != null) lines.push(fill(t.took, { t: fmtMin(d.mins) }));
    if (ev === 'fail' && d.percent != null) lines.push(fill(t.at, { pct: d.percent }));
    if (ev === 'offline' && d.error) lines.push(esc(d.error));
    notify(lines.filter(Boolean).join('\n'));
  }
  /** Se llama con cada actualización en directo: avisa al pasar por 25/50/75 % y si sale un aviso nuevo. */
  function printerLive(id, doc, sm) {
    if (!ready() || !sm || !sm.online) return;
    const name = esc((doc && doc.name) || 'Impresora'), t = L();
    if (sm.state === 'RUNNING' && sm.percent != null && prog.has(id) && cfg.on.progress) {
      const last = prog.get(id), step = Math.max(0, ...cfg.steps.filter(s => s <= sm.percent));
      if (step > last) {
        prog.set(id, step);
        notify([fill(t.progress, { name, pct: sm.percent }), sm.file ? fill(t.file, { file: esc(sm.file) }) : '', [sm.remaining != null ? fill(t.left, { t: fmtMin(sm.remaining) }) : '', sm.layers ? fill(t.layer, { a: sm.layer, b: sm.layers }) : ''].filter(Boolean).join(' · ')].filter(Boolean).join('\n'));
      }
    }
    // Aviso de la impresora: como mucho UNO por trabajo, y no al arrancar el servidor con avisos que ya tenía
    const n = (+sm.errors || 0) + (sm.printError ? 1 : 0), job = sm.file || '', a = alerts.get(id);
    if (!a) { alerts.set(id, { n, job, sent: n > 0 }); return; }
    if (job !== a.job) { a.job = job; a.sent = false; }
    if (n > a.n && !a.sent && cfg.on.alert) { a.sent = true; notify(fill(t.alert, { name }) + (sm.file ? '\n' + fill(t.file, { file: esc(sm.file) }) : '')); }
    a.n = n;
  }
  /** Cambios en piezas, ventas y servicios (los llama server.js al guardar). */
  function docChanged(col, prev, next) {
    if (!ready() || !next) return;
    const t = L();
    if (col === 'products' && cfg.on.stock && (next.estado || 'listo') === 'listo' && !next.noRestock && !next.off) {
      const a = prev ? +prev.stock || 0 : null, b = +next.stock || 0, min = +next.min || 0;
      if (a == null || b >= a) return;
      if (b <= 0 && a > 0) notify(fill(t.stockOut, { name: esc(next.name) }));
      else if (min > 0 && b <= min && a > min) notify(fill(t.stockLow, { name: esc(next.name), n: b, min }));
    }
    if (col === 'sales' && !prev && next.status !== 'anulado' && !(Date.now() - (+next.date || Date.now()) > 864e5)) { // las ventas antiguas que se pasan a mano no avisan
      const ords = Array.isArray(next.orderNums) ? next.orderNums.filter(Boolean) : [];
      // Venta que sale de uno o varios pedidos («Entregar y cobrar»): un solo mensaje de «entregado y cobrado»
      if (ords.length ? !(cfg.on.orders || cfg.on.sale) : !cfg.on.sale) return;
      const items = (next.items || []).slice(0, 8).map(i => `• ${i.qty}× ${esc(i.name)}`).join('\n');
      const extra = [!ords.length && next.customerName ? '👤 ' + esc(next.customerName) : '', ords.length ? fill(t.ordTicket, { num: tnum(next.num) }) : '', next.sellerName && next.sellerId ? fill(t.saleBy, { who: esc(next.sellerName) }) : '', next.status !== 'pendiente' && next.method ? esc(next.method) : '', !ords.length && next.status === 'pendiente' ? t.salePend : '', next.deposit > 0 ? fill(t.ordDeps, { a: money(next.deposit) }) : ''].filter(Boolean).join(' · ');
      const head = ords.length ? fill(next.status === 'pendiente' ? t.ordPaidOwe : t.ordPaid, { ords: ords.map(n => '#' + n).join(', '), who: next.customerName ? fill(t.ordOf, { who: esc(next.customerName) }) : '', total: money(next.total) }) : fill(t.sale, { num: tnum(next.num), total: money(next.total) });
      notify([head, extra, items].filter(Boolean).join('\n'));
    }
    if (col === 'orders' && cfg.on.orders) {
      const tot = +((next.lines || []).reduce((a, l) => a + (+l.qty || 0) * (+l.price || 0), 0)).toFixed(2), dep = depSum(next.deps);
      const who = next.customerName ? fill(t.ordOf, { who: esc(next.customerName) }) : '';
      const money2 = () => [dep > 0 ? fill(t.ordDeps, { a: money(dep) }) : '', tot > 0 ? (dep >= tot - 0.004 ? t.ordAllPaid : fill(t.ordOwe, { a: money(tot - dep) })) : ''].filter(Boolean).join(' · ');
      if (!prev) {
        if (Date.now() - (+next.date || Date.now()) > 3 * 864e5 || next.status === 'entregado' || next.status === 'cancelado') return;
        const ls = (next.lines || []).slice(0, 8).map(l => `• ${l.qty}× ${esc(l.name)}`).join('\n');
        notify([fill(t.ordNew, { num: next.num, who, total: money(tot) }), [next.due ? fill(t.ordDue, { d: new Date(next.due).toLocaleDateString(cfg.lang === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'short' }) }) : '', dep > 0 ? fill(t.ordDeps, { a: money(dep) }) : ''].filter(Boolean).join(' · '), ls].filter(Boolean).join('\n'));
        return;
      }
      if (next.status === 'entregado' && prev.status !== 'entregado') {
        if (next.saleId) return; // se cobró con «Entregar y cobrar»: el aviso ya salió con la venta
        return notify([fill(t.ordDone, { num: next.num, who }), money2()].filter(Boolean).join('\n'));
      }
      if (next.status === 'listo' && prev.status !== 'listo') return notify([fill(t.ordReady, { num: next.num, who }), money2()].filter(Boolean).join('\n'));
    }
    if (col === 'jobs' && cfg.on.jobs && jobOn(next)) {
      const num = jnum(next.num), what = jobWhat(next);
      if (!prev) {
        if (Date.now() - (+next.date || Date.now()) > 3 * 864e5) return; // los trabajos antiguos que se pasan a mano no avisan
        const st = next.status && next.status !== 'pendiente' ? (t.st[next.status] || next.status) : '';
        notify([fill(t.job, { num, what: esc(jobCats(next).join(' + ')) }), [next.customerName ? '👤 ' + esc(next.customerName) : '', next.device ? (jobCats(next).includes('Manitas') ? '📍 ' : '💻 ') + esc([next.device, next.brand].filter(Boolean).join(' ')) : '', st].filter(Boolean).join(' · '), next.desc ? '📝 ' + esc(String(next.desc).slice(0, 200)) : '', '💶 ' + jobMoney(next)].filter(Boolean).join('\n'));
        return;
      }
      // Un solo mensaje por guardado: cobrado > cambio de estado > pago a cuenta
      if (next.paid && !prev.paid) {
        const tot = (+next.price || 0) + (+next.tip || 0), dep = depSum(next.deps);
        const extra = [next.method ? esc(next.method) : '', dep > 0 ? fill(t.jobPaidDep, { a: money(dep), b: money(Math.max(0, tot - dep)) }) : ''].filter(Boolean).join(' · ');
        return notify(fill(t.jobPaid, { num, what, total: money(tot) }) + (extra ? '\n💶 ' + extra : ''));
      }
      const dn = x => x === 'listo' || x === 'entregado';
      if (next.status !== prev.status && next.status && next.status !== 'pendiente' && !(dn(next.status) && dn(prev.status))) return notify(fill(t.jobSt, { num, what, st: t.st[next.status] || esc(next.status) }) + '\n💶 ' + jobMoney(next));
      const pa = jParts(prev), pb = jParts(next), kd = pb.findIndex((x, k) => x.e && !(pa[k] && pa[k].e));
      if (kd >= 0) return notify(fill(t.jobPartDone, { num, what, p: pName(kd) }) + '\n💶 ' + jobMoney(next) + (partsLine(next) ? '\n' + partsLine(next) : ''));
      if (pb.length > pa.length) { const x = pb[pb.length - 1]; return notify(fill(t.jobPart, { num, what, p: pName(pb.length - 1), d: x.e ? '' : ' · ' + pWhen(x) })); }
      const dp = +(depSum(next.deps) - depSum(prev.deps)).toFixed(2);
      if (dp > 0 && !next.paid) return notify(fill(t.jobDep, { a: money(dp), num, what }) + '\n💶 ' + jobMoney(next));
    }
  }

  // ---------- Ajustes (solo administrador) ----------
  function view() {
    return { bot: cfg.bot || '', token_set: !!cfg.token, token_hint: cfg.token ? '…' + cfg.token.slice(-4) : '', chat: cfg.chat, lang: cfg.lang, on: cfg.on, steps: cfg.steps, before: cfg.before, listening: polling, last: lastSend };
  }
  function checkIn(b) {
    const token = b.token != null ? String(b.token).trim() : '';
    const chat = b.chat != null ? String(b.chat).trim() : null;
    if (token && !TOKEN_RE.test(token)) throw new Error('El token del bot no es válido. Cópialo entero de @BotFather');
    if (chat && !CHAT_RE.test(chat)) throw new Error('El chat tiene que ser un número (por ejemplo 123456789)');
    return { token, chat };
  }
  async function update(b) {
    if (b.clear) { cfg = { ...load(), token: '', bot: '', chat: '' }; save(); restart(); return view(); }
    const { token, chat } = checkIn(b);
    const tokenChanged = token && token !== cfg.token;
    if (tokenChanged) { const me = await call(token, 'getMe'); cfg.token = token; cfg.bot = (me.result && me.result.username) || ''; }
    if (chat !== null) cfg.chat = chat;
    if (b.lang === 'es' || b.lang === 'en') cfg.lang = b.lang;
    if (b.on && typeof b.on === 'object') for (const k of EVENTS) if (k in b.on) cfg.on[k] = !!b.on[k];
    if (BEFORE.includes(+b.before)) cfg.before = +b.before;
    save();
    if (tokenChanged) restart();
    if (cfg.token && (tokenChanged || b.lang)) setCommands();
    return view();
  }
  async function test(b) {
    const { token, chat } = checkIn(b);
    const tk = token || cfg.token, ch = chat || cfg.chat;
    if (!tk) throw new Error('Pega primero el token de tu bot');
    if (!ch) throw new Error('Falta el chat. Escribe «hola» a tu bot y pulsa «Buscar mi chat»');
    const lang = b.lang === 'en' || b.lang === 'es' ? b.lang : cfg.lang;
    await sendTo(tk, ch, fill(TXT[lang].test, { app: N() }) + '\n\n' + fill(TXT[lang].help, { app: N() }));
    return { ok: true };
  }
  async function chats(b) {
    const { token } = checkIn(b);
    const tk = token || cfg.token;
    if (!tk) throw new Error('Pega primero el token de tu bot');
    const me = await call(tk, 'getMe');
    let list = [];
    if (tk === cfg.token && polling) list = [...seen.values()];
    else {
      const j = await call(tk, 'getUpdates', { limit: 50, timeout: 0 });
      for (const u of j.result || []) { const m = u.message || u.channel_post || u.my_chat_member || {}; const ch = m.chat; if (!ch) continue; seen.set(String(ch.id), { id: String(ch.id), name: ch.title || [ch.first_name, ch.last_name].filter(Boolean).join(' ') || ch.username || String(ch.id), type: ch.type || '', at: Date.now() }); }
      list = [...seen.values()];
    }
    list.sort((a, b) => b.at - a.at);
    return { bot: { username: me.result && me.result.username, name: me.result && me.result.first_name }, chats: list.map(({ id, name, type }) => ({ id, name, type })) };
  }

  restart();
  // ---------- mantenimiento cada X horas (lo mismo que la web: MNT en index.html) ----------
  let mntSent = {}; try { mntSent = JSON.parse(getMeta('telegram_mnt') || '{}') || {}; } catch { }
  function maintCheck(pid, d) {
    if (!d) return; const tot = (+d.baseH || 0) + (+d.printH || 0), ev = d.mntEvery || {}, dn = d.mntDone || {};
    const s = mntSent[pid] || {}; let changed = false; const due = [];
    for (const [k, es, en, e0] of MNT) {
      const every = +ev[k] > 0 ? +ev[k] : e0, last = dn[k] != null ? +dn[k] : (+d.baseH || 0);
      if (tot - last >= every) { if (s[k] !== last) { s[k] = last; changed = true; due.push(cfg.lang === 'en' ? en : es); } }
    }
    if (!changed) return; mntSent[pid] = s; try { setMeta('telegram_mnt', JSON.stringify(mntSent)); } catch { }
    if (ready() && cfg.on.alert && due.length) notify((cfg.lang === 'en' ? '🔧 <b>{name}</b> needs maintenance ({h} h of printing):\n' : '🔧 <b>{name}</b> necesita mantenimiento ({h} h de impresión):\n').replace('{name}', esc(d.name || '')).replace('{h}', Math.round(tot)) + due.map(x => '• ' + x).join('\n'));
  }
  return { printerEvent, printerLive, docChanged, view, update, test, chats, ready, answer, maintCheck };
}

module.exports = { createTelegram };
