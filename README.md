# Taller3D Panel

![Taller3D Panel: tu taller de impresión 3D, bajo control](docs/promo/taller3dpanel-github-1280x640.png)

Gestión completa para tu **taller de impresión 3D** (y tu **servicio informático**), en tu propio
servidor: un mini PC, una Raspberry Pi o cualquier ordenador con Docker. Controla el **stock de tus piezas con
foto**, vende con **lector de códigos QR y de barras**, genera **tickets y presupuestos con el logo de tu
empresa**, calcula **cuánto te cuesta cada impresión** a partir de un STL, 3MF o STEP y lleva las cuentas de
**clientes, gastos y colaboradores**. Con modo claro y oscuro, **app para Android** y todos los datos en
una base de datos SQLite propia, dentro de tu instalación.

> **Licencia:** código abierto para **uso no comercial** ([PolyForm Noncommercial 1.0.0](LICENSE.md)).
> Puedes descargarlo, usarlo gratis en casa, para ti, tu familia, un colegio o una asociación sin ánimo
> de lucro, modificarlo y compartirlo. **No se permite venderlo ni usarlo con fines comerciales** (por
> ejemplo, en un negocio o como servicio de pago). Si quieres usarlo en tu negocio, escribe al autor por GitHub.
>
> El lector de STEP usa [occt-import-js](https://github.com/kovacsv/occt-import-js) (OpenCascade), con su propia licencia
> **LGPL-2.1**, sin modificar y en [`public/vendor/occt`](public/vendor/occt).
>
> Taller3D Panel no está afiliado ni patrocinado por Bambu Lab ni por ninguna otra marca de impresoras o
> filamentos: sus nombres solo se citan para indicar compatibilidad. Licencias de terceros en
> [`public/vendor/LICENSES.txt`](public/vendor/LICENSES.txt).

**Qué incluye:**

- **Panel:** ingresos cobrados, gastos y beneficio con su gráfica, lo que te deben, piezas más
  vendidas, quién gasta más (clientes y colaboradores), ventas y gastos por categoría, uso de cada
  impresora y lo que hay que reponer. Por periodos: 7 días, 1 mes, 3 meses, 1 año o todo. Al pulsar
  **Ingresos cobrados** salen solo los tickets de ese periodo, los más recientes primero.
- **Vender:** caja con lector QR / código de barras (USB, Bluetooth o la cámara del móvil), sonido al
  escanear, cantidad, efectivo con cálculo del cambio, tarjeta, Bizum, transferencia o **a deber**
  (pendiente de cobro). Pieza rápida con foto y cliente nuevo sin salir de la venta.
- **Tickets** numerados con código de barras, logo y datos de tu empresa (NIF, dirección, IVA
  desglosado). Botón **«Imprimir»**: sale directamente en la impresora de tickets o etiquetas del
  servidor (enchufada por USB al mini PC o a la Raspberry), adaptado al ancho del papel (rollo continuo de 62, 54, 58 u 80 mm, o etiqueta de largo fijo),
  o en **A4** en una impresora normal; si no está, se abre la ventana de imprimir. También se descargan,
  se copian o se envían por WhatsApp. Se pueden anular (el stock vuelve solo) y, una vez anulados, borrar.
  Al leer el código de barras de un ticket impreso se abre ese ticket, desde cualquier pantalla.
- **Impresoras de etiquetas y tickets por USB:** al actualizar con `update.sh`, el servidor (el mini PC, la
  Raspberry o el PC con Linux donde esté instalada) instala sola las impresoras enchufadas por USB con `impresoras.sh`:
  **Brother QL** (QL-700, QL-800, QL-810W, QL-820NWB… con rollos DK: 62 mm continuo, 54 mm, 62 × 29,
  62 × 100 y 29 × 90 mm) y **térmicas de tickets ESC/POS** de 80 o 58 mm (Xprinter, Epson TM, POS-80…).
  Avisa si la Brother está en modo «Editor Lite». Las **etiquetas** de piezas y de las impresoras de la
  granja (QR + código de barras) se imprimen directas en la impresora elegida; en la de 29 × 90 mm salen
  dos en una (iguales o de dos impresoras/piezas distintas). Al leer el QR o el código de barras de una
  impresora de la granja se abre su ficha.
- **Piezas y stock:** galería con fotos o lista, categorías (Llaveros 3D, Navidad, Diseño 3D…), código
  QR y de barras de cada pieza, **hoja de etiquetas para imprimir**, registro de impresiones (suma stock
  y descuenta filamento), ajustes de stock con motivo y **post para Instagram** de cada pieza.
- **Productos de reventa** (pilas, cables, cargadores…): lo que compras hecho en packs y vendes suelto.
  Pones el precio del pack y las unidades y sale el **coste por unidad**; con su precio de venta ves lo
  que **ganas** por unidad, su **stock**, el aviso de reponer y «+ Compré otro pack». Se venden desde
  «Vender» y salen aparte en el Panel y en el `/stock` del bot.
- **Diseños 3D:** ideas por diseñar, modelos en marcha y piezas terminadas.
- **Filamentos:** catálogo de Bambu Lab, Prusament, Smart Materials 3D, Sakata 3D, Winkle, Polymaker, eSun, Sunlu,
  Elegoo (completo: 27 tipos y 288 colores), Creality, SainSmart, Fiberlogy y genéricos, con la **foto oficial
  de cada bobina** y de cada color sacada de la web de la marca. Lo que queda de cada bobina y **alta leyendo el
  QR de la bobina**.
- **Buscar color:** toca un color en una imagen o una foto y te dice qué filamento del catálogo, o de tus bobinas, se parece más.
- **Calculadora de impresión:** sube un **STL, 3MF o STEP** (el de Fusion 360). Si el 3MF está laminado en Bambu Studio usa sus
  gramos y su tiempo exactos; si no, los estima con el **perfil de tu impresora** (consumo, velocidad,
  boquilla, relleno, paredes, precio y vida útil). Calcula filamento, desperdicio, luz, desgaste,
  fallos, tu trabajo y extras, y te da el precio recomendado con tu margen. El botón **«🗑 Vaciar
  calculadora»** lo deja todo como nuevo para empezar con otra pieza.
- **Presupuestos** con tu logo, IVA, condiciones e IBAN. Se envían por WhatsApp y con un toque pasan a
  venta.
- **Pedidos** de clientes: piezas, fecha de entrega, archivos del encargo y **fotos de cómo ha quedado**
  (se le envían al cliente por WhatsApp o Telegram). Piezas **por encargo** (con stock 0): al marcar el
  pedido «Listo» se suman al stock y al cobrar se quitan **junto con sus extras** (LED, anillas, imanes…).
  **Muestras** («Ya hechas») que se descuentan de lo que falta por imprimir. **«Pasar a taller»** manda
  las piezas a la cola del Modo taller, también **en tandas** (por ejemplo 5 + 4), cada una a la impresora
  que elijas; un 3MF solo se ofrece a la impresora para la que se laminó. **Pagos a cuenta (señal)**:
  «Pagado 50 € de 60 € · faltan 10 €», y al entregar la caja cobra solo lo que falta. **Lo que ganas** en
  cada pedido (lo que cobras menos el coste de la calculadora), y en rojo **«Pierdes»** si cobras menos de lo que te cuesta.
- **Impresoras 3D** con su propia sección: foto grande, perfil, boquilla y lo que ha impreso cada una (piezas, horas y filamento por periodo). **Boquillas con un toque** (0,2 / 0,4 / 0,6 / 0,8 en acero inoxidable, endurecido o alto flujo, como las vende Bambu Lab), que ajustan solas la altura de capa y la velocidad, aviso si un filamento no va con la boquilla (fibra de carbono, glow, mármol…), **foto de cada impresora** (la tuya, como la tienes en el taller) y catálogo de modelos (Bambu Lab A1 mini, A1, P1S, P2S, X1 Carbon, H2D, H2S…, Prusa,
  Creality, Elegoo, Anycubic, Qidi, Flashforge, Sovol…) con su perfil para los cálculos.
- **Servicios de informática y de manitas (módulos opcionales, aparte del taller 3D; ver más abajo):** **categorías con precio habitual** (formateo, limpieza de ordenador, limpieza de virus, recuperación de datos, ampliaciones, montaje… editables en Ajustes), se marcan varias por trabajo y el precio se suma solo; con cliente, equipo, estado,
  lo que cobras, lo que te cuesta y si está cobrado. Resguardo con código de barras. También
  **trabajos de manitas** (carpintería, fontanería, electricidad…) con el material aparte. En cada trabajo,
  **pagos a cuenta** y **todas las fotos que quieras** de lo que has hecho (se guardan como archivos en
  tu instalación, junto a los de los pedidos). Si te pagan **más del precio**, lo de más cuenta como **propina**. Los servicios de
  informática y de manitas son **opcionales**: vienen **desactivados** en una instalación nueva y se activan en
  **Administración → Servicios**.
- **Clientes** (lo que ha gastado y lo que debe cada uno), **colaboradores** (lo que pagan, lo que
  venden y lo que les debes devolver) y **gastos** por categoría y por área.
- **Granja de impresoras** (opcional, se activa en Ajustes): cada impresora con su **QR** para
  pegarlo en la máquina, estado (libre, imprimiendo, mantenimiento, averiada), trabajo actual, buscador
  y filtros para granjas grandes. Las **Bambu Lab en modo «Solo LAN»** (por Wi-Fi o cable) se ven
  **en directo** (progreso, tiempo, temperaturas, AMS) y se **controlan** (pausar, reanudar, parar,
  luz, velocidad), con **historial** (encendida, empezó, terminó, falló y cuánto tardó). Las que están en **modo nube** (Wi-Fi normal) también se ven en directo con tu cuenta de Bambu (**solo ver**), **estadísticas** y **avisos al terminar**. La propia instalación hace de **servidor de impresión**: ver la
  [guía de la granja](docs/GRANJA.md).
- **Modo taller** para una tablet o el móvil en la zona de impresoras: pantalla reducida y táctil
  con una tarjeta grande por impresora (estado, %, tiempo que queda), **cola de piezas por imprimir**,
  botones grandes de «Terminada» (suma al stock) y «Falló», aviso con sonido y pantalla siempre
  encendida. Usa los mismos datos que la app.
- **Movimientos** de stock (kardex): cada entrada y salida con el stock antes y después.
- **Usuarios** con nick, email y contraseña, y permisos (administrador, puede editar, solo ver).
  **Cambiar de usuario rápido**: las cuentas con las que entras en un dispositivo quedan guardadas y
  pasas de una a otra con un toque, sin volver a poner la contraseña.
- **Exporta** ventas, gastos, piezas, movimientos, servicios y presupuestos a CSV (Excel), y haz o
  restaura una **copia de seguridad** completa.

Hecho con Node.js (un solo archivo, sin dependencias, SQLite integrado) y JavaScript sin frameworks.

## Módulos opcionales: servicios de informática y de manitas

Taller 3D Panel es una app para **talleres de impresión 3D**. Además trae dos **módulos opcionales** que **no forman parte del taller de impresión 3D** y que puedes usar si también haces otros trabajos:

- **Servicios de informática:** formateos, limpiezas, recuperación de datos, montajes…
- **Servicios de manitas:** carpintería, fontanería, electricidad…

Los dos incluyen sus trabajos con cliente y estado, **pagos a cuenta**, **fotos** de cada trabajo, resguardo con código de barras y **avisos del bot de Telegram** (trabajos nuevos, realizados, cobrados y lo que te deben). Cada trabajo está **Pendiente**, **En curso** o **Realizado**, y aparte **cobrado** o sin cobrar.

- En una **instalación nueva vienen desactivados**. Si solo imprimes en 3D, no tienes que hacer nada: no verás la sección «Servicios» ni sus avisos.
- Se **activan o desactivan** en **Administración → Servicios** (cada uno por separado).
- **Al desactivarlos no se borra nada**: tus trabajos, pagos y fotos se quedan guardados y vuelven a salir al activarlos.
- Si actualizas una instalación que ya tenía trabajos de ese tipo, siguen activados como antes.

**Optional modules: computer repair and handyman services.** Taller 3D Panel is an app for **3D printing workshops**. It also includes two **optional modules that are not part of the 3D printing workshop**, for people who also do other jobs: **computer repair services** (formatting, cleaning, data recovery, builds…) and **handyman services** (carpentry, plumbing, electrics…). Both include jobs with customer and status, **payments on account**, **photos** of each job, a barcode receipt and **Telegram bot alerts** (new jobs, completed, paid and what you are owed). Each job is **Pending**, **In progress** or **Completed**, and separately **paid** or not. On a **new install they come disabled**: if you only do 3D printing you don't need to do anything. You **turn them on or off in Administration → Services** (each one separately). **Disabling them deletes nothing**: your jobs, payments and photos stay saved and come back when you enable them. If you update an install that already had jobs of that kind, they stay enabled as before.

## Novedades recientes

### Gasolina, con el precio del litro de ese día (1.0.179)

- **Categoría «Gasolina» en Gastos.** Pones el importe y **a cuánto estaba el litro** (con tres decimales, por ejemplo 1,459 €), y los **litros salen solos**. Si escribes el precio y los litros, sale el importe.
- **Se guarda en cada gasto.** No hay un precio general: si la gasolina sube o baja después, lo que ya tienes apuntado no cambia. Al duplicar un gasto de gasolina, el importe y el precio se quedan vacíos para poner los de ese día.
- **También en los gastos que ya tienes.** Toca el gasto, elige la categoría «Gasolina», pon el precio del litro y guarda.
- **Dónde se ve.** En la lista de Gastos, debajo del concepto (⛽ 1,459 €/L · 27,42 L), y en dos columnas del CSV.

| PC | Móvil |
|---|---|
| ![Gasto de gasolina en el PC](docs/capturas/gasolina/pc-es-1-gasto.png) | ![Gasto de gasolina en el móvil](docs/capturas/gasolina/movil-es-1-gasto.png) |
| ![Lista de gastos en el PC](docs/capturas/gasolina/pc-es-2-lista.png) | ![Lista de gastos en el móvil](docs/capturas/gasolina/movil-es-2-lista.png) |

### Buscar el filamento por el color de una imagen (1.0.177)

- **Cuentagotas.** En el menú **Taller → Buscar color** (en el móvil, **Más → Buscar color**) se abre una imagen, se pega con **Ctrl + V**, se arrastra o se hace una foto. Se toca el color y salen los filamentos que más se parecen, de **todas las marcas del catálogo** (más de 3.600 colores). Una lupa ayuda a acertar el punto, y se puede elegir cuánta zona coge. También vale escribir el código del color (`#FF6A13`).
- **Color de la pantalla.** En Chrome o Edge de ordenador, entrando por **https**, hay un botón para coger el color de cualquier ventana, por ejemplo un correo, sin guardar la imagen.
- **Lo que ya tienes.** Si tienes la bobina, lo pone con lo que le queda. Si ninguna de las primeras es tuya, sale aparte la más parecida de las tuyas. Hay filtros por marca, material y **solo las bobinas que tengo**, y la vista **el mejor de cada marca**.
- **Comparar.** Al tocar un filamento salen los dos colores juntos, su foto oficial si la hay y un botón para añadirlo a las bobinas (o abrir la tuya).
- **Vaciar todo** (1.0.178). Quita la imagen, el color, los resultados y los filtros para empezar de cero. Las bobinas no se tocan.
- **Cómo se mide.** Con la diferencia de color CIEDE2000, que se acerca a lo que ve el ojo. En las bobinas de varios colores cuenta el que menos se parece. Los translúcidos y los que brillan en la oscuridad van algo por detrás, porque impresos no se ven como su tono.
- **Límites.** La luz de una foto cambia el color y los tonos del catálogo son orientativos: para un encargo exigente, compara con una muestra impresa. La imagen no se guarda ni sale del navegador.

![Buscar color en una imagen](docs/capturas/buscar-color/pc-es-1-buscar.png)

![Comparar los dos colores](docs/capturas/buscar-color/pc-es-2-comparar.png)

| | | |
|---|---|---|
| ![Móvil](docs/capturas/buscar-color/movil-es-1-buscar.png) | ![Móvil](docs/capturas/buscar-color/movil-es-2-comparar.png) | ![In English](docs/capturas/buscar-color/movil-en-1-marcas.png) |
| Móvil: buscar | Móvil: comparar | In English: best from each brand |

**In English:** the new «Find a colour» section works like an eyedropper. Open, paste or photograph an image, tap a colour, and the app lists the closest filaments across every brand in the catalogue, marking the spools you already have. Filter by brand, material or your own spools, or see the best match from each brand. The image never leaves your browser.

### Coste real de la cama y beneficio en el ticket (1.0.176)

- **Lo que te cuesta y lo que ganas, en el ticket.** En **Vender**, debajo de las piezas del **ticket actual**, sale lo que cobras, lo que te cuesta y lo que ganas mientras las añades. Cuenta la impresión, las purgas y los accesorios, por cantidad, con los descuentos, la parte del colaborador y los precios que cambies. Si a una pieza le falta el coste, lo dice en vez de contar 0. **Solo se ve en la pantalla**: no va en el ticket impreso ni en el que se manda al cliente, y se puede ocultar.
- **Pedidos con el coste de sus camas.** Al subir el 3MF, **«Piezas en esta cama»** se rellena sola y se puede corregir. Una pieza hecha de varias partes cuenta como una. Con eso y la cantidad salen las camas que hacen falta (30 de 10 en 10 son 3), el **coste total, el de cada pieza y el beneficio**. El 3MF se cuenta una vez por cama, no una vez por pieza. Si la última cama va a medias, el coste es una estimación y lo pone.
- **Piezas distintas en la misma cama.** Con 3 llaveros y 2 imanes en un 3MF, la app los separa y propone la pieza de **Piezas y stock** que más se parece por el nombre. Se elige, se corrige o se crea nueva. Cada una paga **su propio filamento**; los cambios de color, el tiempo y la luz se reparten **según lo que pesa**.
- **¿Suelta o en una cama de 10?** En **«Editar pieza»** y en la **Calculadora** se dice cuántas iguales se hacen de golpe y se compara el coste. Baja lo que se paga una vez por cama: los cambios de color y el arranque. El coste de la pieza sigue siendo el de una suelta; el de cama solo se usa si se marca. Con el 3MF laminado y la cama llena el dato de la cama es exacto; con una sola pieza es una estimación.
- **Corregido:** una pieza nueva creada en un pedido desde un 3MF con 10 guardaba el coste de la cama entera como el de una sola. Las piezas ya guardadas no cambian solas: **«Editar» → «Volver a leer el archivo»**.

![Coste y beneficio en el ticket actual](docs/capturas/cama-ticket/pc-es-1-ticket.png)

![Piezas en esta cama al subir el 3MF](docs/capturas/cama-ticket/pc-es-2-pedido-3mf.png)

![Coste, camas y beneficio del pedido](docs/capturas/cama-ticket/pc-es-3-pedido-coste.png)

![Llaveros e imanes en la misma cama](docs/capturas/cama-ticket/pc-es-4-mezcla.png)

![Una suelta o en una cama de 10](docs/capturas/cama-ticket/pc-es-5-ficha.png)

![La Calculadora con la cama](docs/capturas/cama-ticket/pc-es-6-calculadora.png)

| | | |
|---|---|---|
| ![Móvil](docs/capturas/cama-ticket/movil-es-1-ticket.png) | ![Móvil](docs/capturas/cama-ticket/movil-es-3-pedido-coste.png) | ![Móvil](docs/capturas/cama-ticket/movil-es-4-mezcla.png) |
| Móvil: el ticket | Móvil: el coste del pedido | Móvil: piezas distintas |
| ![Móvil](docs/capturas/cama-ticket/movil-es-5-ficha.png) | ![In English](docs/capturas/cama-ticket/movil-en-1-ticket.png) | ![In English](docs/capturas/cama-ticket/movil-en-4-mezcla.png) |
| Móvil: suelta o en cama | In English: the ticket | In English: mixed plate |

**In English:** the current ticket now shows what the sale costs you and what you earn, only on your screen. Orders use the real cost of each plate: «Parts on this plate» fills in from the 3MF, and the app works out plates, total cost, cost per part and profit. A plate can mix different parts, such as keyrings and magnets; each pays for its own filament and shares the rest by weight. The part page and the Calculator compare one part made on its own with a full plate.

### Solo los filamentos que la pieza usa, Sakata 3D y fotos de Smartfil (1.0.175)

- **Fuera los filamentos que sobran.** Un 3MF puede tener en su lista filamentos que la pieza no lleva. Al subirlo, o con **«Volver a leer el archivo»**, se quedan **solo los que se usan**, y con ellos se calculan los gramos, los cambios de color y el coste. Debajo dice cuáles no ha contado. Vale en la pieza y en la **Calculadora**. El archivo no se modifica.
- **No se deja ninguno que sí se usa:** mira lo pintado a mano, los modificadores, los cambios por altura o por capa y los soportes con su propio filamento. No cuenta lo que está fuera de la cama o marcado como no imprimible. Si la pieza tiene pausas para cambiar el filamento a mano, respeta los que hayas puesto tú.
- Las piezas ya guardadas no cambian solas: **«Editar» → «Volver a leer el archivo»**.
- **Sakata 3D en el catálogo:** 28 líneas y 171 colores con su foto oficial, sacados de [sakata3d.com](https://sakata3d.com/es/). La marca no publica los códigos de color, así que los tonos salen de sus fotos. Tampoco dice el material ni las temperaturas del POLYCROSS ULTRA Impact, ni el peso del carrete vacío: eso va sin poner.
- **Smartfil (Smart Materials 3D), color por color:** 268 de sus 270 colores tienen foto, con el tono de [su tienda](https://www.smartmaterials3d.com/). Faltan PLA 3D850 Natural y PETG Ruby, que allí no tienen foto propia. Pulsa **«Poner fotos oficiales»** en Filamentos. También se reconocen «Smartfit» y «Sakata» y los colores en español.

![Los filamentos de la pieza, sin los que sobran](docs/capturas/filamentos-pieza/pc-es-1-pieza.png)

![La Calculadora con los filamentos que se usan](docs/capturas/filamentos-pieza/pc-es-2-calculadora.png)

![Fotos oficiales de Sakata y Smartfil](docs/capturas/filamentos-pieza/pc-es-3-fotos.png)

![Los colores de Sakata 3D al crear una bobina](docs/capturas/filamentos-pieza/pc-es-4-sakata.png)

| | |
|---|---|
| ![Móvil](docs/capturas/filamentos-pieza/movil-es-1-pieza.png) | ![Móvil](docs/capturas/filamentos-pieza/movil-es-3-fotos.png) |
| Móvil: filamentos de la pieza | Móvil: fotos oficiales |
| ![Móvil](docs/capturas/filamentos-pieza/movil-es-4-sakata.png) | ![In English](docs/capturas/filamentos-pieza/movil-en-1-pieza.png) |
| Móvil: colores de Sakata 3D | In English |

**Only the filaments the part uses:** a 3MF may list filaments the part doesn't need. They are now left out when you upload or re-read it, and grams, colour changes and cost use the real ones only. The catalogue adds the whole **Sakata 3D** range (171 colours) and per-colour photos for **Smartfil / Smart Materials 3D**.

### El coste de hacer una pieza, entero y explicado (1.0.174)

- El **«Coste»** de la ficha es ahora el de **hacer una**: imprimirla **+ lo que lleva** (imanes, anilla, abridor…). Los accesorios se ponen en **«Editar pieza» → «Lleva también»**, con los productos creados en **«Productos»**.
- Debajo sale **la cuenta**: cada filamento con sus **gramos y su precio por kilo**, los cambios de color, la luz, el desgaste, los fallos y cada accesorio. Al final, a cuánto la vendes y **lo que ganas o pierdes**. El **precio sugerido** también cuenta lo que lleva.
- Si a un accesorio le falta el coste, o un filamento no tiene precio, **sale en rojo**.
- **Los cambios de color cuentan.** La purga, la torre, el tiempo, la luz y el desgaste de los cambios van en su propia línea, en la ficha y en la **Calculadora**. En un 3MF sin laminar es una estimación y puedes poner el número que te dé Bambu Studio. En un archivo laminado ya vienen dentro y no se suman otra vez.
- **Pone sola tus bobinas.** Al subir un 3MF, o con **«Calcular otra vez»**, busca entre tus filamentos el que encaja por material, color y marca. Si hay varios parecidos con distinto precio, te los enseña para que toques el bueno. Los que ya habías elegido no se tocan. Un STL no dice qué filamento lleva, así que ahí lo eliges tú.
- **Las dos fotos de una vez:** al elegir la foto de una pieza o un producto puedes marcar dos. La primera va delante y la segunda detrás, y **«⇄ Cambiar delante y detrás»** las intercambia.

![La cuenta de la pieza en su ficha](docs/capturas/coste-pieza/pc-es-1-ficha.png)

![La calculadora de la pieza al editarla](docs/capturas/coste-pieza/pc-es-2-editar.png)

![Las bobinas puestas solas según el archivo](docs/capturas/coste-pieza/pc-es-3-bobinas.png)

![La Calculadora con 200 cambios de color](docs/capturas/coste-pieza/pc-es-4-calculadora.png)

![Foto de delante y de detrás a la vez](docs/capturas/coste-pieza/pc-es-5-fotos.png)

| | |
|---|---|
| ![Móvil](docs/capturas/coste-pieza/movil-es-1-ficha.png) | ![In English](docs/capturas/coste-pieza/movil-en-1-ficha.png) |
| Móvil: la cuenta de la pieza | In English |

**What one part really costs:** the cost is now printing + everything the part includes, itemised: each filament with grams and price per kilo, colour changes (purge, time, power, wear), failed prints and each accessory. Uploading a 3MF picks your matching spools, and you can choose the front and back photos at once.

### La calculadora, también al duplicar una pieza (1.0.173)

- Al **duplicar** una pieza, el coste se quedaba fijo aunque cambiaras los gramos, las horas o el archivo. Ahora **se calcula solo** con lo que cambies. Si escribes tú el coste, se respeta.
- La ficha tiene un apartado nuevo, **«Calculadora de la pieza»**, con el **coste** y el **precio sugerido** de la pieza entera.
- **«Calcular otra vez»** usa los gramos y las horas que hay puestos (si no hay, los lee del archivo). **«Volver a leer el archivo»** los saca otra vez del STL, 3MF o STEP guardado.
- En una copia, subir el **archivo de un color** actualiza también el cálculo de la pieza entera. Y si subes un archivo de un solo color a una pieza de **dos colores**, los gramos nuevos se reparten en la misma proporción.
- Las piezas que ya tienes no cambian hasta que las edites.

![La calculadora al duplicar, en el ordenador](docs/capturas/calculadora-duplicar/pc-es-1-duplicar.png)

| | |
|---|---|
| ![Móvil](docs/capturas/calculadora-duplicar/movil-es-1-duplicar.png) | ![In English](docs/capturas/calculadora-duplicar/movil-en-1-duplicar.png) |
| Móvil: calculadora de la pieza | In English |

**The calculator, also when duplicating a part:** a duplicated part now works out its cost from any change to grams, hours, filament, printer or file. The new **«Part calculator»** section shows the cost and suggested price, with **«Calculate again»** and **«Read the file again»**. A cost you type yourself is kept.

### Di qué es cada pieza: imán, llavero, chapa… (1.0.172)

- En **«Editar pieza»**, al lado de la categoría, hay una casilla nueva: **«Qué es»**. Elige **Imán**, **Llavero**, **Chapa**… o escribe lo que quieras.
- La pieza **sigue en su categoría** (por ejemplo, Navidad) y debajo pone lo que es. Así distingues dos piezas parecidas sin cambiarles el nombre.
- Se ve en **Piezas y stock** (galería, lista y ficha), en **Vender**, en el **ticket**, en los **pedidos** y en las listas para elegir pieza.
- También puedes **buscar** por ello: escribe «imán» y salen todos los imanes.
- Es opcional: las piezas sin rellenar se ven como siempre, y los tickets ya hechos no cambian.

![Piezas y stock en el ordenador](docs/capturas/que-es/pc-es-1-piezas.png)

![Vender en el ordenador](docs/capturas/que-es/pc-es-2-vender.png)

| | | |
|---|---|---|
| ![Editar la pieza](docs/capturas/que-es/movil-es-1-editar.png) | ![Piezas y stock](docs/capturas/que-es/movil-es-2-piezas.png) | ![In English](docs/capturas/que-es/movil-en-2-piezas.png) |
| Móvil: la casilla «Qué es» | Móvil: Navidad · Imán | In English |

**Say what each part is:** the new optional **«What it is»** box in «Edit part» (magnet, keyring, badge or your own text) shows below the category in Parts and stock, Sell, orders, part lists and the receipt, and you can search by it. Parts keep their category; existing receipts don't change.

### Un archivo y una foto para cada color (1.0.171)

- Si una pieza se vende en **varios colores** y cada uno tiene **su propio archivo** (por ejemplo una chapa), ya se suben todos en **la misma ficha**: en «Editar pieza» marca **«La vendo en varios colores»** y, debajo de cada color, pulsa **«Subir archivo de este color»**.
- En **«Se imprime»** eliges si va **todo de ese color**, con una de tus bobinas o con los colores que trae el archivo.
- Cada color lleva sus **gramos, horas y coste**. Se usan al **vender** y al **registrar la impresión** (se descuenta la bobina de ese color). En los pedidos puedes elegir el 3MF de cada color; si la nota de la pieza dice el color, se pone solo.
- Cada color puede tener **su foto** y la **portada sale partida**, mitad y mitad (hasta 4 colores). En la ficha puedes ver cada foto por separado, y al vender sale la foto de cada color. Si prefieres la foto de siempre, cámbialo en «Portada de la pieza».
- Si subiste el archivo de un color en «Archivo de la pieza», no hace falta subirlo otra vez: pulsa **«Usar el archivo que ya tiene la pieza»**.

![Editar la pieza en el ordenador](docs/capturas/archivo-por-color/pc-es-1-editar.png)

![La ficha, con la portada partida](docs/capturas/archivo-por-color/pc-es-2-ficha.png)

| | | |
|---|---|---|
| ![Editar en el móvil](docs/capturas/archivo-por-color/movil-es-1-editar.png) | ![Ficha en el móvil](docs/capturas/archivo-por-color/movil-es-2-ficha.png) | ![In English](docs/capturas/archivo-por-color/movil-en-1-editar.png) |
| Móvil: un archivo por color | Móvil: portada mitad y mitad | In English |

**One file and one photo for each colour:** parts sold in several colours can now have a separate file for each colour, printed all in that colour, with one of your spools or with the colours in the file. Each colour has its own grams, hours and cost, used when selling and logging prints. Each colour can also have its own photo, and the cover is split between them.

### Escribe para buscar en las listas (1.0.170)

- Al abrir una lista larga sale **arriba una casilla para escribir**, y según escribes se queda solo con los que coinciden. Ya no hay que bajar por toda la lista para encontrar a un cliente.
- Vale en **toda la app**: clientes (Vender, tickets, presupuestos, servicios…), pedidos, piezas y stock, bobinas, impresoras, categorías, marcas… y también en las listas nuevas que se añadan.
- Puedes poner las **primeras letras**, el **apellido**, el **piso** («P5») o las **iniciales** («ag» encuentra a Ana Gómez), con o sin tildes. Salen primero los que empiezan por lo que has escrito.
- En el **ordenador**, las flechas mueven e **Intro** elige; si llegas a la lista con el tabulador, basta con empezar a escribir. En el **móvil**, la lista sale por encima del teclado.
- Las listas de menos de 7 opciones siguen siendo las del navegador.

![En el ordenador](docs/capturas/listas-buscar/pc-es-1-cliente.png)

| | | |
|---|---|---|
| ![Lista de clientes](docs/capturas/listas-buscar/movil-es-1-lista.png) | ![Escribiendo](docs/capturas/listas-buscar/movil-es-2-escribiendo.png) | ![In English](docs/capturas/listas-buscar/movil-en-2-escribiendo.png) |
| Móvil: al abrir «Cliente» | Móvil: escribiendo «ma» | In English |

**Type to search in lists:** long dropdowns (customers, orders, parts and stock, spools, printers, categories…) now open with a search box at the top. Type the first letters, a surname or the initials, with or without accents; on a computer, Enter picks the first match. Lists with fewer than 7 options are unchanged.

### En Vender ves qué es cada pieza (1.0.169)

- En **Vender**, cada pieza lleva su **categoría** (imán, llavero, chapa…) sobre la foto, como en **Piezas y stock**. Así distingues dos piezas con el mismo nombre sin cambiarles el título.
- Va abajo a la derecha de la foto para que se lea entera, también en el móvil, sin montarse con el stock.
- La categoría sale también en cada línea del **ticket actual**, antes de cobrar.
- **Arreglado:** en el móvil, al abrir el ticket, la lista de piezas se quedaba escondida si no cabía todo en la pantalla.

![En el ordenador](docs/capturas/vender-categoria/pc-es-1-vender.png)

| | | |
|---|---|---|
| ![Vender en el móvil](docs/capturas/vender-categoria/movil-es-1-vender.png) | ![Ticket en el móvil](docs/capturas/vender-categoria/movil-es-2-ticket.png) | ![In English](docs/capturas/vender-categoria/movil-en-1-vender.png) |
| Móvil: Vender | Móvil: el ticket | In English |

**Sell shows what each part is:** every part shows its category (magnet, keychain, badge…) on the photo and on each line of the current ticket, so two parts with the same name are easy to tell apart. Also fixed: on phones, the list of parts could stay hidden when opening the ticket.

### Modo taller bien en el móvil (1.0.168)

- En el **Modo taller**, en el móvil, los botones de arriba (**«↻ Actualizar»**, **«Imprimir archivo»**, **«+ Cola»** y **«Salir»**) salían **cortados y montados unos encima de otros**. Ahora se ponen **de dos en dos**, enteros y fáciles de pulsar con el dedo.
- En móviles muy estrechos (o con la letra grande) el texto del botón pasa a dos líneas en vez de cortarse, y las **fichas de las impresoras** ya no se salen por la derecha.
- En el ordenador se ve **igual que antes**: todos los botones en una fila junto a la hora.

| | | |
|---|---|---|
| ![Antes](docs/capturas/taller-movil/movil-es-0-antes.png) | ![Ahora](docs/capturas/taller-movil/movil-es-1-ahora.png) | ![Móvil estrecho](docs/capturas/taller-movil/movil-es-2-estrecho.png) |
| Móvil: antes | Móvil: ahora | Móvil estrecho |

![In English](docs/capturas/taller-movil/movil-en-1-ahora.png)

![En el ordenador](docs/capturas/taller-movil/pc-es-1-ahora.png)

**Workshop mode fits on the phone:** the top buttons (Refresh, Print file, + Queue, Exit) no longer get cut off or overlap on phones; they sit two by two, and printer cards no longer spill off narrow screens. The computer layout is unchanged.

### Las listas ya no tapan lo que escribes (1.0.167)

- Al escribir el **cliente** de un pedido, en el móvil la lista de clientes del navegador salía **encima del teclado** y no dejaba escribir. Ahora la lista es de la propia app: sale **pegada debajo de la casilla** (o encima, si abajo no cabe) y **siempre en el hueco que deja libre el teclado**.
- Vale para **todas las casillas que te sugieren cosas**: cliente del pedido y de «Pasar a pedido», categoría de piezas y productos, colores, marcas, caja antihumedad, trabajo actual de la impresora, equipo de los servicios…
- Según escribes se queda solo con los que coinciden (da igual las tildes) y marca en color lo que has escrito. Toca uno para elegirlo. En el ordenador también puedes moverte con las flechas y elegir con Intro.

| | | |
|---|---|---|
| ![Al tocar la casilla](docs/capturas/listas-escribir/movil-es-1-al-tocar.png) | ![Escribiendo «ma»](docs/capturas/listas-escribir/movil-es-2-escribiendo.png) | ![In English](docs/capturas/listas-escribir/movil-en-2-escribiendo.png) |
| Móvil: al tocar «Cliente» | Móvil: escribiendo «ma» | Móvil, en inglés |

![En el ordenador](docs/capturas/listas-escribir/pc-es-2-escribiendo.png)

**Lists no longer cover what you type:** suggestion lists (customer, category, colour, brand…) now appear right under the box and always above the phone keyboard, filter as you type (accents ignored) and highlight the match.

### El ticket se mueve aparte (1.0.166)

- En **Tickets**, en el ordenador, el ticket de la derecha con su **«Detalle de la venta»** tiene ahora **su propia barra de desplazamiento**: pon el ratón encima y baja con la rueda para ver los nombres, las notas y **«📦 Ver pedido»**, sin tener que bajar la página entera hasta el final. En el móvil el ticket ya se abría en una ventana que se desplaza sola.

| | |
|---|---|
| ![Antes de bajar](docs/capturas/detalle-venta/scroll-pc-es-1-antes.png) | ![Después de bajar con la rueda](docs/capturas/detalle-venta/scroll-pc-es-2-despues.png) |
| El ticket seleccionado | Con la rueda encima del ticket, baja solo el ticket |

**The receipt scrolls on its own:** the receipt panel in Receipts now has its own scroll bar on a computer.

### El ticket enseña lo que vendiste de verdad: nombres, notas y «Ver pedido» (1.0.165)

- Al ver un ticket de un **pedido cobrado** sale debajo **«📋 Detalle de la venta»**: cada pieza con su cantidad y su **nombre o detalle** (lo que escribes en «Detalle (opcional)» de cada línea del pedido, por ejemplo los nombres de cada ángel) y las **notas del pedido**.
- El botón **«📦 Ver pedido #12»** abre el pedido entero, tal como lo apuntaste.
- Al pulsar **«Editar»** en el ticket también sale ese detalle. Además puedes escribir **«Notas del ticket»** (solo para ti, no se imprimen) y, si un ticket antiguo no está enlazado a su pedido, elegirlo en **«Pedido de esta venta»**.
- **Buscar por nombres y notas:** en **Tickets** y en el buscador de arriba escribe un nombre (por ejemplo «Pablo») y salen los tickets de los pedidos que lo llevan. En la lista, los nombres salen en color debajo de las piezas.

| | |
|---|---|
| ![Detalle de la venta en el ticket](docs/capturas/detalle-venta/pc-es-1-ticket.png) | <img src="docs/capturas/detalle-venta/movil-es-1-ticket.png" width="260" alt="Detalle de la venta en el móvil"> |
| El ticket con su detalle y el botón «Ver pedido» | En el móvil |
| ![Editar el ticket](docs/capturas/detalle-venta/pc-es-3-editar.png) | <img src="docs/capturas/detalle-venta/movil-es-2-pedido.png" width="260" alt="Ver pedido en el móvil"> |
| «Editar»: detalle, pedido de esta venta y notas | «Ver pedido» abre el pedido entero |
| ![Buscar por nombre](docs/capturas/detalle-venta/pc-es-5-buscador.png) | <img src="docs/capturas/detalle-venta/movil-en-1-ticket.png" width="260" alt="Sale details in English"> |
| Buscar «martina» encuentra el ticket | En inglés |

**The receipt shows what you really sold.** A charged order's receipt now shows «Sale details»: each part with its names or details, the order notes and a «View order» button. You can also add receipt notes, link an old receipt to its order, and search receipts by those names and notes.

### Arreglado: la cita sale aunque rellenes «Termina» (1.0.162)

- Si en una parte pones la fecha y la hora de la cita y también **«Termina»** (por ejemplo, empieza el 16 a las 14:05 y termina el 17), ya no sale como «Hecha»: sale **pendiente**, aparece en **«Próximas citas con clientes»** y te avisa antes. Una parte solo cuenta como hecha cuando su día y su hora ya han pasado.
- Si el trabajo tiene una parte antigua sin terminar, su «Fecha de inicio» con hora también sale como cita.
- Arreglado también que algunos trabajos no se abrían cuando las horas de las partes no coincidían con las del trabajo.

| | |
|---|---|
| ![Parte con Termina, pendiente](docs/capturas/citas-clientes/pc-es-8-termina.png) | <img src="docs/capturas/citas-clientes/movil-es-8-termina.png" width="260" alt="En el móvil"> |
| La 2ª parte, con «Termina» el 17, sale pendiente | En el móvil |

**Fixed: a part with a future «Ends» date or a time still to come no longer counts as done**, so it shows up in upcoming appointments and reminds you.

### La cita sale también si la pones en el propio trabajo (1.0.161)

- Junto a la **«Fecha de inicio»** del trabajo hay ahora **«Hora de la cita»**. No hace falta añadir una parte: un trabajo pendiente o en curso con su fecha de inicio en un día que aún no ha llegado (o con hora) sale en **«Próximas citas con clientes»** y te avisa antes, en la app y por Telegram.
- **«Próximas citas con clientes»** enseña todas las que vienen, no solo las de la próxima semana.

| | |
|---|---|
| ![Todas las citas que vienen](docs/capturas/citas-clientes/pc-es-6-todas.png) | <img src="docs/capturas/citas-clientes/movil-es-7-hora-trabajo.png" width="260" alt="Hora de la cita en el trabajo"> |
| Todas las citas que vienen, también las del propio trabajo | «Hora de la cita» junto a la fecha de inicio |

**Appointments set on the job itself.** Next to the job's start date there is now an appointment time; a pending job whose start date is still to come (or has a time) shows up in the appointments list and reminds you beforehand. The list now shows all upcoming appointments.

### Te avisa de las citas con tus clientes, con antelación (1.0.160)

- En cada trabajo de **Servicios**, al pulsar **«+ Añadir parte»**, pon la **fecha** y la **«Hora de la cita»** de la visita.
- En **Servicios** sale arriba **«Próximas citas con clientes»**: hoy, mañana y los próximos días, con el **teléfono del cliente**, dónde es y qué hay que hacer. En el **Panel** salen las de hoy y mañana.
- **Tú eliges cuánto antes** te avisa (en **«Avisarme»**): 15 minutos, 30 minutos, 1 hora, 2 horas o el día antes. Con la app abierta sale una ventana con la cita (y un aviso del navegador si lo permites).
- **Por Telegram, aunque no tengas la app abierta:** en Administración → Bot de Telegram marca **«Citas con clientes»** y elige **«¿Cuánto antes?»**. Si la cita no tiene hora, avisa a las 9:00 de ese día.
- Desde el bot también puedes apuntar la cita con su hora: `/visita 2 12/12 10:30 cambiar el grifo`.

```
⏰ Cita hoy a las 19:14 (dentro de 49 min): servicio S-0001 (Manitas · Ana García)
👤 Ana García · 📞 612 345 678
📍 Calle Mayor 12, 3º B
🗓 1ª parte · Colgar la lámpara y revisar el enchufe
```

| | |
|---|---|
| ![Próximas citas en Servicios](docs/capturas/citas-clientes/pc-es-3-servicios.png) | <img src="docs/capturas/citas-clientes/movil-es-1-aviso.png" width="260" alt="Aviso en el móvil"> |
| «Próximas citas con clientes» y cuánto antes te avisa | El aviso antes de la cita, en el móvil |
| ![Citas de hoy y mañana en el Panel](docs/capturas/citas-clientes/pc-es-2-panel.png) | <img src="docs/capturas/citas-clientes/movil-es-4-hora.png" width="260" alt="Hora de la cita"> |
| Las citas de hoy y mañana en el Panel | La «Hora de la cita» en cada parte del trabajo |
| ![Bot de Telegram](docs/capturas/citas-clientes/pc-es-5-telegram.png) | <img src="docs/capturas/citas-clientes/movil-en-3-servicios.png" width="260" alt="In English"> |
| Telegram: «Citas con clientes» y «¿Cuánto antes?» | In English, on mobile |

**Appointment reminders, in advance.** Give each visit of a service a date and time. Services shows the upcoming appointments (with the customer's phone), the Dashboard shows today's and tomorrow's, and you choose how far ahead to be reminded (15 min to the day before): in the app and, if you turn it on, by the Telegram bot even when the app is closed.

### Un 3MF con varias piezas: tú eliges qué pieza es cada objeto (1.0.159)

- Pon en Bambu Studio varias piezas en la misma placa (por ejemplo, la **bola roja y la verde**), guarda **un solo 3MF** y súbelo en cualquier pieza del pedido.
- La app enseña los **objetos que hay dentro** del 3MF y en **«¿Qué pieza del pedido es cada objeto del 3MF?»** eliges a qué pieza del pedido corresponde cada uno. Lo intenta adivinar por el nombre del objeto; si alguno no es del pedido, elige **«No es de este pedido»**.
- Calcula para **cada pieza** sus **gramos, su tiempo y su coste** («1 por vuelta · ≈ 39,6 g · ≈ 2 h 23 min · coste ≈ 1,07 €»).
- Te dice cuántas veces hay que imprimir el 3MF (**«¿Cuántas veces imprimes este 3MF?»**) y qué lleva cada cama. Si una pieza pide más unidades que otra, la última cama lleva solo lo que falta.
- Al crear la cama y marcarla como impresa, **cada pieza suma su stock**.

| | |
|---|---|
| ![Qué pieza es cada objeto](docs/capturas/novedades-2026-12-09e/pc-es-1-mapa.png) | <img src="docs/capturas/novedades-2026-12-09e/movil-es-1-mapa.png" width="260" alt="En el móvil"> |
| Cada objeto del 3MF con su pieza, sus gramos, su tiempo y su coste | En el móvil |
| ![La cama creada](docs/capturas/novedades-2026-12-09e/pc-es-2-cama.png) | <img src="docs/capturas/novedades-2026-12-09e/movil-en-1-mapa.png" width="260" alt="In English"> |
| La cama creada: 1 × roja + 1 × verde | In English, on mobile |

**One 3MF with several parts.** Upload one 3MF with several objects on any part of the order. The app lists the objects inside and you choose which order part each one is (it guesses from the name). It works out grams, time and cost for each part, how many times to print the 3MF, and each part adds its own stock when printed.

### Dos piezas distintas en la misma cama, con un solo 3MF (1.0.158)

- Si en Bambu Studio pones, por ejemplo, la **bola roja y la verde en la misma placa** y guardas un solo 3MF, súbelo en una de las dos piezas del pedido («Cambiar por otro 3MF» o «Subir el 3MF de esta pieza») y en la otra elígelo en **«O elige uno ya subido…»**.
- Las dos se juntan en un bloque (**«Van juntas en la misma cama porque usan el mismo 3MF»**) y se crea **una cama con las dos**, con sus gramos, su tiempo y su coste.
- Al marcarla como impresa (o al terminarla en la impresora), **cada pieza se suma a su stock** (1 bola roja y 1 bola verde). En la cama se ve «1 × Bola roja + 1 × Bola verde» y los nombres.
- Si cada pieza tiene su propio 3MF, siguen yendo en camas distintas.

| | |
|---|---|
| ![Dos piezas con el mismo 3MF, juntas](docs/capturas/novedades-2026-12-09d/pc-es-1-juntas.png) | <img src="docs/capturas/novedades-2026-12-09d/movil-es-1-juntas.png" width="260" alt="En el móvil"> |
| La bola roja y la verde con el mismo 3MF van juntas | En el móvil |
| ![Una cama con las dos](docs/capturas/novedades-2026-12-09d/pc-es-2-cama.png) | <img src="docs/capturas/novedades-2026-12-09d/movil-en-2-cama.png" width="260" alt="In English"> |
| Una sola cama: 1 × roja + 1 × verde | In English, on mobile |

**Two different parts on the same plate with one 3MF.** Put both parts on one plate in Bambu Studio, save one 3MF, and choose it on both parts of the order: they join in one block and one plate is created with both. When it is printed, each part is added to its own stock. Parts with their own 3MF still go on separate plates.

### Cambiar o quitar el 3MF de cada pieza del pedido (1.0.157)

- Si la pieza del catálogo ya tiene un 3MF en su ficha, el pedido lo usa y lo dice: **«Es el 3MF de la ficha de la pieza»** (o **«Subido a este pedido»** si lo subiste tú).
- **«Cambiar por otro 3MF»**: subes uno nuevo solo para este pedido (por ejemplo, el de otro color). **«Quitar»**: la pieza se queda sin 3MF y puedes subir otro o elegir uno ya subido. Se guarda con el pedido: el de la ficha no vuelve solo.
- En «Archivos del pedido» se avisa de que el 3MF de cada pieza se elige arriba, en «Camas».

| | |
|---|---|
| ![El 3MF de la ficha, con Cambiar y Quitar](docs/capturas/novedades-2026-12-09c/pc-es-1-ficha.png) | <img src="docs/capturas/novedades-2026-12-09c/movil-es-1-ficha.png" width="260" alt="En el móvil"> |
| Cada pieza dice qué 3MF usa, con «Cambiar por otro 3MF» y «Quitar» | En el móvil |
| ![Cambiado por otro 3MF](docs/capturas/novedades-2026-12-09c/pc-es-2-cambiado.png) | <img src="docs/capturas/novedades-2026-12-09c/movil-en-2-cambiado.png" width="260" alt="In English"> |
| Con otro 3MF subido a este pedido | In English, on mobile |

**Change or remove each part's 3MF.** When the catalogue part already has a 3MF, the order uses it and says so; «Change to another 3MF» uploads a new one just for this order and «Remove» leaves the part without a 3MF so you can pick another. The choice is saved with the order.

### Cada pieza del pedido aparte, con su 3MF y sus camas (1.0.156)

- **Un bloque por cada pieza que te han pedido.** En el pedido, en «Camas», sale cada pieza en su bloque: «1. Bola inicial 2026 roja», «2. Bola inicial 2026 verde», «3. Ángel con nombre»… Cada una tiene su botón **«Subir el 3MF de esta pieza»** (o «O elige uno ya subido…»). Si la pieza ya tiene su 3MF en la ficha, se usa solo.
- **Tú eliges en cuántas camas va.** Pones **cuántas caben en una cama** (sale sola del 3MF) y la app reparte: 6 ángeles con 4 por cama = **Cama 1: 4** y **Cama 2: 2**. Puedes cambiar el número de camas y las piezas de cada cama a mano. Ves los **gramos, el tiempo y el coste** de esa pieza.
- **Mismo diseño y color en la misma cama; si no, aparte.** La bola roja y la verde van siempre en camas distintas. Si pones la misma pieza varias veces con nombres distintos (Ana, Marta…) y con el mismo 3MF, se juntan y caben en la misma cama, y en la cama se ven los nombres.
- Con cada pieza: **«🛠 Crear y mandar al taller»** o **«⏸ Crearlas en espera»**. Después, **«Mandar al taller»**, **«Dejar en espera»** y **«✓ Ya impreso»** (sin cobrar).
- **Nada desaparece**: al crear las camas de una pieza, las demás siguen con su botón hasta que todas tengan cama.
- **Arreglado:** con dos piezas que tenían su 3MF en la ficha, al crear la cama de la segunda salía la del primer archivo, y una pieza sin 3MF (el ángel) no tenía botón.

| | |
|---|---|
| ![Cada pieza en su bloque](docs/capturas/novedades-2026-12-09b/pc-es-1-piezas.png) | <img src="docs/capturas/novedades-2026-12-09b/movil-es-1-piezas.png" width="260" alt="En el móvil"> |
| Cada pieza del pedido con su 3MF | En el móvil |
| ![Elegir en cuántas camas](docs/capturas/novedades-2026-12-09b/pc-es-2-angel.png) | <img src="docs/capturas/novedades-2026-12-09b/movil-es-3-camas.png" width="260" alt="Camas en el móvil"> |
| 6 ángeles, 4 por cama: Cama 1 con 4 y Cama 2 con 2 | Las camas creadas, en el móvil |
| ![Camas creadas](docs/capturas/novedades-2026-12-09b/pc-es-3-camas.png) | <img src="docs/capturas/novedades-2026-12-09b/movil-en-1-piezas.png" width="260" alt="In English"> |
| Bolas en el taller y ángeles en espera | In English, on mobile |

**Each part of the order separately, with its 3MF and its plates.** In the order, under «Plates», every ordered part has its own block with «Upload this part's 3MF» (or it uses the 3MF from the part's card). You set how many fit on one plate and how many plates it goes in (6 angels, 4 per plate = 4 + 2), and you can change each plate by hand; it shows grams, time and cost. Different designs or colours never share a plate; the same part with the same 3MF and different names does. Each part can be sent to the workshop or kept on hold, and nothing disappears when you create another part's plates.

### Un pedido grande en «Pedido 1», «Pedido 2»… con su 3MF cada uno (1.0.155)

- **Dos 3MF en el mismo pedido, cada uno es un pedido.** Si un pedido lleva dos cosas, por ejemplo **esferas de Navidad** y **ángeles**, pon las dos piezas en el pedido y sube los dos 3MF en «Archivos del pedido». Pulsa **«Ver las camas del 3MF»** en cada archivo: sus camas se crean como **«Pedido 1»**, **«Pedido 2»**…, cada uno con **sus camas, sus gramos y su tiempo**. La app elige sola la pieza del pedido que aún no tiene camas.
- **Mandar al taller uno y dejar el otro en espera.** Al crear las camas eliges **«Mandarlo ya al taller»** o **«Dejarlo en espera»**. Lo que está en espera **no sale en la cola del Modo taller** ni al asignar una pieza a una impresora (en «Pedidos por camas» sale en amarillo). Cuando quieras, pulsa **«🛠 Mandar al taller»** en ese pedido o toca la cama en el Modo taller. También puedes **«⏸ Dejar en espera»** uno que aún no se esté imprimiendo.
- **«✓ Ya impreso».** Si una parte ya la imprimiste en otra cama (por ejemplo **2 ángeles de este cliente y 2 de otro en la misma cama**), pulsa **«✓ Ya impreso»** en ese pedido: sus camas quedan impresas, se suman al stock y en el Modo taller salen con ✓. **No se cobra nada**: el pedido sigue sin cobrar hasta que lo entregues.
- Al añadir una cama a mano puedes elegir **de qué pedido es** y ponerla **en espera**.

| | |
|---|---|
| ![El segundo 3MF será el Pedido 2, en espera](docs/capturas/novedades-2026-12-09/pc-es-1-3mf.png) | <img src="docs/capturas/novedades-2026-12-09/movil-es-1-3mf.png" width="260" alt="En el móvil"> |
| El 3MF de los ángeles será el «Pedido 2»: eliges mandarlo ya o dejarlo en espera | En el móvil |
| ![Pedido 1 en el taller y Pedido 2 en espera](docs/capturas/novedades-2026-12-09/pc-es-2-pedidos.png) | <img src="docs/capturas/novedades-2026-12-09/movil-es-2-pedidos.png" width="260" alt="Camas en el móvil"> |
| Cada pedido con sus camas, su estado y sus botones | En el móvil |
| ![Modo taller: solo sale el Pedido 1 en la cola](docs/capturas/novedades-2026-12-09/pc-es-3-taller.png) | ![Tocar la cama en espera](docs/capturas/novedades-2026-12-09/pc-es-4-espera.png) |
| En el Modo taller solo sale en la cola lo que mandaste; la cama en espera sale en amarillo | Tocas la cama en espera y la mandas al taller |
| ![Ya impreso, sin cobrar](docs/capturas/novedades-2026-12-09/pc-es-5-ya-impreso.png) | <img src="docs/capturas/novedades-2026-12-09/movil-en-2-pedidos.png" width="260" alt="In English"> |
| «✓ Ya impreso»: se suma al stock y el pedido sigue sin cobrar | In English, on mobile |

**A big order split into «Order 1», «Order 2»…, each with its own 3MF.** Upload both 3MF files to the order (for example Christmas baubles and angels) and press «See the plates in the 3MF» on each: its plates are created as «Order 1», «Order 2»…, each with its own plates, grams and time. When creating them you choose «Send it to the workshop now» or «Put it on hold»; what is on hold does not show in the Workshop mode queue until you press «🛠 Send to the workshop». «✓ Already printed» marks one of them as printed (for example when you printed 2 angels of this order with 2 of another order on the same plate): its parts go to stock and nothing is charged.

### Pedidos y presupuestos desde la calculadora, con su cliente (1.0.154)

- **«Añadir a un pedido» → «＋ Pedido nuevo» pregunta para qué cliente es.** Antes la ventana siguiente era la ficha de la pieza, que no tiene cliente. Ahora, al elegir «Pedido nuevo», escribes el **cliente** (te sugiere los que ya tienes) y su **teléfono** antes de pulsar «Seguir». Sin cliente no te deja seguir.
- **El pedido queda guardado de verdad.** Al guardar la ficha de la pieza, el pedido se guarda solo con el cliente, la pieza con su precio y **el archivo que subiste a la calculadora**, y se abre en **Pedidos** para que lo veas («Pedido #1 guardado para María López»).
- **Ya no vuelve a la calculadora.** Antes, después de guardar el pedido te devolvía a la calculadora y parecía que no se había guardado. Ahora te quedas en Pedidos.
- **Presupuestos:** al pulsar «Crear presupuesto» y guardarlo, te lleva a la lista de **Presupuestos** con su número (P-0001…). Si creas el cliente con el «+», ya no se pierde el botón «Abrir en la calculadora».

| | |
|---|---|
| ![Pedido nuevo: para qué cliente es](docs/capturas/novedades-2026-12-08b/c2o-cliente-pc-es.png) | <img src="docs/capturas/novedades-2026-12-08b/c2o-cliente-movil-es.png" width="260" alt="En el móvil"> |
| «Pedido nuevo» pide el cliente y el teléfono | En el móvil |
| ![El pedido guardado con su cliente](docs/capturas/novedades-2026-12-08b/c2o-pedido-pc-es.png) | <img src="docs/capturas/novedades-2026-12-08b/c2o-pedido-movil-es.png" width="260" alt="Pedido en el móvil"> |
| Al guardar la pieza, el pedido queda guardado y se abre | En el móvil |
| ![Lista de presupuestos](docs/capturas/novedades-2026-12-08b/presu-lista-pc-es.png) | <img src="docs/capturas/novedades-2026-12-08b/c2o-cliente-movil-en.png" width="260" alt="In English"> |
| El presupuesto guardado aparece en «Presupuestos» | In English, on mobile |

**Orders and quotes from the calculator, with their customer.** «Add to an order» → «＋ New order» now asks who the customer is (and their phone) before going on. When you save the part, the order is saved with the customer, the part and the calculator's file, and opens in «Orders» (before, it went back to the calculator and looked unsaved). Quotes made from the calculator take you to the «Quotes» list when saved.

### Piezas de varios colores: tiempo, purga y torre como Bambu Studio (1.0.153)

- **Cada cambio de color tarda lo que de verdad tarda.** Antes se contaban 45 segundos por cambio. Ahora sale de lo que hace la impresora: cortar y cargar el filamento (unos 45 s en la X1/P1, 70 s en la A1), expulsar la purga y subir la torre. En una X1 Carbon son unos **2 minutos por cambio**.
- **Purga y torre de purga como Bambu Studio.** La purga sale de la **tabla de purga de los colores que lleva la pieza** (antes se hacía la media de todos los filamentos del proyecto, y salía de menos), y se suma la **torre de purga**. En la calculadora hay un campo nuevo, **«Torre por cambio (g)»**.
- **La luz, el desgaste y los fallos usan las horas totales**, con los cambios de color incluidos. Debajo del precio se ve el **tiempo total en la impresora** y los **gramos totales**.
- **Relleno, paredes y capas del 3MF.** La calculadora lee el **relleno (%)**, las **paredes** y las **capas de arriba y abajo** que pusiste en Bambu Studio (también si los cambiaste solo en esa pieza). Puedes cambiarlos ahí mismo, por ejemplo del 15 % al 20 %, y se recalculan los gramos y las horas.
- **Con el 3MF laminado o el G-code** se siguen usando los datos exactos de Bambu Studio: tiempo total y gramos con purga y torre incluidas.

Prueba con una pieza real de 2 colores en una X1 Carbon (3MF sin laminar):

| | Bambu Studio | Antes | Ahora |
|---|---|---|---|
| Tiempo total | 8 h 4 min | 3 h 58 min | **8 h 6 min** |
| Cambios de color | 194 | 196 | **196** |
| Purga expulsada | 89,98 g | 68,6 g | **90,2 g** |
| Torre de purga | 16,86 g | no se contaba | **17,1 g** |
| Filamento total | 141,40 g | 102,8 g | **141,2 g** |

| | |
|---|---|
| ![Resultado con el tiempo total](docs/capturas/novedades-2026-12-08/mc-resultado-pc-es.png) | <img src="docs/capturas/novedades-2026-12-08/mc-resultado-movil-es.png" width="260" alt="En el móvil"> |
| El precio con las horas y los gramos totales | En el móvil |
| ![Colores, purga, torre y segundos por cambio](docs/capturas/novedades-2026-12-08/mc-colores-pc-es.png) | <img src="docs/capturas/novedades-2026-12-08/mc-colores-movil-es.png" width="260" alt="Colores en el móvil"> |
| Purga, torre y segundos por cambio, calculados del 3MF | En el móvil |
| ![Relleno y paredes del 3MF](docs/capturas/novedades-2026-12-08/mc-relleno20-pc-es.png) | <img src="docs/capturas/novedades-2026-12-08/mc-resultado-movil-en.png" width="260" alt="In English"> |
| Relleno, paredes y capas, cambiados al 20 % | In English, on mobile |

**Multi-colour parts: time, purge and prime tower like Bambu Studio.** Each colour change now takes its real time (cut, load, purge and tower: about 2 minutes on an X1 Carbon instead of 45 s). The purge comes from the flushing table of the colours the part really uses, and the prime tower is added (new field «Tower per change (g)»). Electricity, wear and failures use the total hours, shown under the price with the total grams. The calculator also reads the infill (%), walls and top/bottom layers from the 3MF, and you can change them there to recalculate. With a sliced 3MF or G-code, Bambu Studio's exact data are still used. Test part (2 colours, X1 Carbon): Bambu Studio 8 h 4 min and 141.40 g; now 8 h 6 min and 141.2 g (before: 3 h 58 min and 102.8 g).

### Cada bobina con la foto de SU color (1.0.152)

- **Ya no sale la foto de otro color.** Antes, si no había foto del color exacto, la bobina enseñaba la foto general del tipo, que muchas veces era de otro color (por ejemplo, todas las Smartfil con la misma bobina azul). Ahora solo sale la foto oficial del color de la bobina. Si no la hay, se ve el círculo con su color.
- **Encuentra mejor el color:** también si está en español («Naranja» → Orange), si el nombre es un poco distinto («Galaxy Black» → «Prusa Galaxy Black») o por el tono.
- **Las bobinas que tenían guardada una foto equivocada se arreglan solas.** El botón **«📷 Poner fotos oficiales»** además la borra. Si no encuentra el color, te lo dice en «Tienes que elegir tú»: «No encuentro su color en… Ábrela y elige el color de la lista».

| | |
|---|---|
| ![Bobinas sin fotos de otro color](docs/capturas/novedades-2026-12-07c/colfix-lista-pc-es.png) | <img src="docs/capturas/novedades-2026-12-07c/colfix-lista-movil-es.png" width="260" alt="En el móvil"> |
| Las Smartfil ya no llevan todas la misma foto azul | En el móvil |
| ![El botón avisa si no encuentra el color](docs/capturas/novedades-2026-12-07c/colfix-boton-pc-es.png) | <img src="docs/capturas/novedades-2026-12-07c/colfix-lista-movil-en.png" width="260" alt="In English"> |
| «Poner fotos oficiales» | In English, on mobile |

### «Poner fotos oficiales» enlaza solo tus bobinas, y 5 marcas más (1.0.151)

- **El botón «📷 Poner fotos oficiales» ahora hace casi todo solo:** enlaza cada bobina con su marca y su tipo del catálogo aunque la marca esté escrita de otra forma («bambu», «prusa», «sm3d»...), aunque no pongas la marca pero se adivine por el tipo, o aunque no pongas el tipo (entonces usa el tipo básico de ese material, por ejemplo Winkle PETG → PETG Estándar). Guarda la marca y el tipo correctos en la bobina.
- **Solo te pide ayuda cuando es imposible**, en un apartado «Tienes que elegir tú» con un botón **«Abrir»** y una frase clara: «No pone la marca...» o «No sé qué tipo de Creality es...». Las que ya están enlazadas pero aún no tienen foto oficial salen aparte, con el aviso de que la foto llegará sola en una actualización y no hay que hacer nada.
- **Fotos oficiales nuevas:** **Prusament** (cada color con su foto), **Extrudr** (PLA NX2 Matt, PLA HS, PLA Basic, PETG Matt), **3DJake** (ecoPLA, ASA, PCTG, PETG y Silk), **Formfutura** (EasyFil ePLA con 65 colores y ReForm rPET) y **Smart Materials 3D** (foto de cada tipo, 57 tipos).
- **Extrudr**: tipos nuevos en el catálogo: PETG (32 colores), GreenTEC Pro, GreenTEC Pro CF, DuraPro ASA, PCTG, FLEX Medium (TPU) y BioFusion.

| | |
|---|---|
| ![Fotos oficiales: solo pide ayuda en lo imposible](docs/capturas/novedades-2026-12-07b/fotosbtn-pc-es.png) | <img src="docs/capturas/novedades-2026-12-07b/fotosbtn-movil-es.png" width="260" alt="El botón en el móvil"> |
| El botón en el PC: 7 con foto, solo 2 para elegir a mano | En el móvil |
| ![Extrudr en el catálogo](docs/capturas/novedades-2026-12-07b/pc-es-extrudr.png) | <img src="docs/capturas/novedades-2026-12-07b/fotosbtn-movil-en.png" width="260" alt="Official photos in English"> |
| **Extrudr** con sus tipos nuevos | In English, on mobile |
| <img src="docs/capturas/novedades-2026-12-07b/movil-en-3djake.png" width="260" alt="3DJake in English"> | |
| **3DJake**, in English on mobile | |

### Fotos oficiales de Bambu Lab, Creality, Winkle y eSun (1.0.150)

- **Más fotos oficiales de filamentos:** al elegir un filamento de **Bambu Lab, Creality, Winkle o eSun** ya sale la foto de la bobina de su web oficial, y casi todos los colores con su propia foto (Bambu Lab: 41 tipos; Creality: 15; Winkle: 30; eSun: 21). Las fotos las baja el servidor la primera vez y luego las guarda, como las demás marcas.
- **Catálogo más completo:** tipos nuevos como Bambu **PETG Basic** y **PPA-CF**; Creality **Hyper PETG, Hyper PLA-CF, CR-Silk, Soleyin Ultra, Hyper Luminous, Hyper Rainbow, Hyper RFID Stardust, HP-TPU y HP-ASA**; eSun **PETG+, PETG-Matte, ASA+ y ABS**. En Winkle ya tienen sus colores **PLA PRO, PLA Tough, PLA Wood, TPU 95A, PEBA PRO, PLA Silk Tricolor (13 colores), PETG Glitter, Texture, Prototype, Retardante de llama y Reciclado**, que antes estaban vacíos, y hay colores nuevos en PLA HD, ASA, PETG y Pastel/Texture. Para los colores nuevos sin código oficial, el tono es aproximado.
- Para el botón **«📷 Poner fotos oficiales»** de Filamentos sirve igual: ahora empareja también las bobinas de estas cuatro marcas.

| | |
|---|---|
| ![Bambu Lab: PETG Basic nuevo](docs/capturas/novedades-2026-12-07/filamentos-pc-es-bambu.png) | ![Creality: tipos Hyper](docs/capturas/novedades-2026-12-07/filamentos-pc-es-creality.png) |
| **Bambu Lab**: tipo nuevo PETG Basic (17 colores) | **Creality**: Hyper PETG, Hyper PLA-CF y más |
| ![eSun: PETG+, PETG-Matte y PETG Basic](docs/capturas/novedades-2026-12-07/filamentos-pc-es-esun.png) | <img src="docs/capturas/novedades-2026-12-07/filamentos-movil-es-winkle.png" width="260" alt="Winkle en el móvil"> |
| **eSun**: PETG+, PETG-Matte y PETG Basic | **Winkle** PLA Silk Tricolor, en el móvil |
| <img src="docs/capturas/novedades-2026-12-07/filamentos-movil-en-creality.png" width="260" alt="Creality in English on mobile"> | |
| Creality, in English on mobile | |

### Lo nuevo del 7 de diciembre de 2026 (1.0.145)

- **Servicios: «Realizado» y «Cobrado» en vez de «Entregado» (1.0.149).** «Entregado» no dejaba claro si lo habías entregado tú o te habían pagado. Ahora un trabajo de Servicios está **Pendiente**, **En curso** o **Realizado** (ya lo has hecho) y, aparte, **cobrado** o sin cobrar: en la lista sale **«Realizado»** mientras te lo deben y **«Realizado y cobrado»** cuando ya te ha pagado. El botón **«✓ Realizado y cobrado»** (abajo, junto a «Guardar») te pregunta cómo te pagó (efectivo, tarjeta, Bizum, transferencia o PayPal) y lo hace todo solo: cierra las visitas, el trabajo queda **cobrado** y cuenta en el Panel, el cobro sale en **Tickets** con su **ticket** (con **Imprimir** en la impresora de tickets, Descargar y WhatsApp) y el bot avisa **«✅ Servicio realizado y cobrado»** con lo pagado a cuenta y lo cobrado ahora. Lo que te dio **a cuenta** se descuenta y **no se cobra dos veces** (el ticket pone «Pagado a cuenta» y «Cobrado ahora»). No se crea una venta aparte, porque el cobro del servicio ya cuenta en el Panel y saldría doble. Si pones el estado **«Realizado»** a mano y guardas, te pregunta lo mismo (o **«Solo realizado (sin cobrar)»** si aún no te ha pagado). En inglés: «Completed» y «Completed and paid».
- **«✓ Entregado y cobrado», sin pasar por Vender (1.0.148).** En el pedido hay un botón **«✓ Entregado y cobrado»**: eliges cómo te pagó (efectivo, tarjeta, Bizum, transferencia, PayPal o a deber) y la app **guarda la venta y el ticket sola**, descuenta lo que ya te dio **a cuenta** (no se cobra dos veces), quita las piezas del stock, deja el pedido **entregado y enlazado** con su ticket y el bot avisa «✅ Pedido entregado y cobrado». Si cambias el estado a **«Entregado»** y guardas, te pregunta lo mismo (o «Solo entregado (sin cobrar)»). «Entregar y cobrar» sigue estando por si quieres añadir más cosas en Vender.
- **El bot de Telegram avisa de tus pedidos.** Al entregar y cobrar un pedido con **«Entregar y cobrar»** te llega **«✅ Pedido #12 de Laura entregado y cobrado: 30,00 €»**, con el ticket, cómo te pagaron y lo que ya te había dado a cuenta (antes solo llegaba «Venta nueva» y no decía de qué pedido era). Si un pedido lo marcas como **«Entregado»** a mano, también te avisa y te dice si **queda algo por cobrar**. Además te avisa de cada **pedido nuevo** y cuando un pedido pasa a **«Listo para entregar»**. Se enciende o apaga en **Administración → Bot de Telegram → «Pedidos»**.
- **Varios pedidos del mismo cliente en un solo ticket.** Si pasas al ticket dos pedidos (por ejemplo dos de Laura) y los cobras juntos, ahora **los dos** quedan entregados (antes solo el último) y se descuentan los pagos a cuenta de los dos.
- **Pedidos entregados sin venta.** Si marcas un pedido como **«Entregado»** a mano (sin «Entregar y cobrar»), no se apuntaba ninguna venta y ese dinero **no contaba** en los ingresos ni en el beneficio del Panel. Ahora la app te pregunta **«¿Lo has cobrado?»** y con **«💶 Apuntar la venta»** lo pasas al ticket y lo cobras (los pagos a cuenta se descuentan solos). Los pedidos que ya estaban así salen en «Entregados» con **«sin venta apuntada»** y, al abrirlos, tienen el botón **«💶 Apuntar la venta»**.
- **Pedidos que ya cobraste en un ticket (1.0.146).** Si un pedido lo cobraste en **Vender** con un ticket, pero sale «sin venta apuntada», ábrelo y pulsa **«🧾 Ya lo cobré en un ticket»**: eliges el ticket (salen primero los del mismo cliente y con sus piezas) y queda **enlazado y entregado, sin cobrarlo dos veces**. Esa venta ya cuenta en el Panel y en el beneficio. Y desde ahora, si vendes en Vender las piezas de un pedido **con el cliente puesto**, el pedido se enlaza solo, queda entregado y el bot avisa «✅ Pedido entregado y cobrado».
- **«🧾 Ya lo cobré en un ticket» enseña todos los tickets (1.0.147).** Antes solo salían los tickets con la misma pieza del pedido; si lo cobraste con otra pieza o con una línea escrita a mano, no aparecía. Ahora salen **todos los tickets de los últimos 90 días** (primero los que llevan sus piezas, luego los del mismo cliente y luego los más nuevos) con un **buscador** por número de ticket, cliente, pieza o importe.
- **¿Llegan los avisos?** En **Administración → Bot de Telegram** se ve el **último aviso que se mandó** y, si Telegram dio un error (sin Internet, token cambiado…), **cuál fue**.

| | |
|---|---|
| ![Servicios: Realizado y Realizado y cobrado](docs/capturas/novedades-2026-12-07/servicios-lista-pc-es.png) | <img src="docs/capturas/novedades-2026-12-07/servicios-lista-movil-es.png" width="260" alt="Servicios en el móvil"> |
| **Servicios**: «Pendiente», «Realizado» (falta cobrar) y «Realizado y cobrado» | Lo mismo, en el móvil |
| ![Realizado y cobrado: cómo te pagó](docs/capturas/novedades-2026-12-07/servicios-cobrar-pc-es.png) | <img src="docs/capturas/novedades-2026-12-07/servicios-cobrar-movil-es.png" width="260" alt="Realizado y cobrado en el móvil"> |
| **«✓ Realizado y cobrado»**: eliges cómo te pagó; lo pagado a cuenta se descuenta | Lo mismo, en el móvil |
| ![Ticket del servicio](docs/capturas/novedades-2026-12-07/servicios-ticket-pc-es.png) | <img src="docs/capturas/novedades-2026-12-07/servicios-ticket-movil-en.png" width="260" alt="Service completed and paid (English)"> |
| El **ticket** sale solo, con lo pagado a cuenta y lo cobrado ahora | En inglés |
| ![Bot de Telegram con el último aviso](docs/capturas/novedades-2026-12-07/bot-pc-es.png) | <img src="docs/capturas/novedades-2026-12-07/bot-movil-es.png" width="260" alt="Bot de Telegram en el móvil"> |
| **Administración → Bot de Telegram**: el interruptor de **Pedidos** y el **último aviso enviado** | Lo mismo, en el móvil |
| ![Novedades de la versión](docs/capturas/novedades-2026-12-07/novedades-pc-es.png) | <img src="docs/capturas/novedades-2026-12-07/bot-movil-en.png" width="260" alt="Telegram bot in English"> |
| La ventana de **novedades** | En inglés |

Ejemplo de los avisos:

```
📋 Pedido nuevo #13 de Laura: 10,00 €
🎁 Pedido #13 de Laura listo para entregar
✅ Pedido #1, #2 de Laura entregado y cobrado: 42,00 €
   ticket #0001 · Bizum · a cuenta 10,00 €
```

### Lo nuevo del 5 de diciembre de 2026

- **Servicios en varias partes (visitas).** Si un trabajo de Manitas o de informática lo haces en varios días, al abrirlo tienes **«Partes del trabajo (visitas)»**. Con **«+ Añadir parte»** apuntas cada visita: **cuándo empieza** (o la fecha prevista), **cuándo termina**, las **horas** y **qué se hizo**.
  - Una visita que aún no has hecho se deja sin «Termina» y sale como **Pendiente** (con su fecha prevista o sin fecha). La que ya empezó sale **En curso** y la acabada, **Hecha**.
  - Las horas de todas las partes **se suman solas** en «Horas trabajadas» y el precio se calcula con ellas.
  - En la lista de Servicios se ve, por ejemplo, **«🗓 2 partes (2ª pendiente 10 dic)»**. Lo que el cliente va pagando sigue en **«Pagos a cuenta»**, con lo que falta («Pagado 20 € de 30 € · faltan 10 €»).
  - El botón **«✓ Finalizado y cobrado»** cierra las partes que queden, deja el trabajo **entregado y cobrado** y lo guarda de una vez.
  - La caja de **«Qué se hizo»** de cada parte sale grande, con letra normal, y **crece sola** al escribir (también se puede estirar con la esquina).
  - La fecha del trabajo se llama ahora **«Fecha de inicio»**, y las partes salen también en el **resguardo**.
- **El bot de Telegram apunta servicios.** Escríbele `/nuevo Ana García; colgar la lámpara; 30` y queda apuntado (empieza por «manitas» o «informática» para elegir el tipo). Luego, con el número del servicio: `/visita 2 12/12 lo que falta` (otra visita pendiente), `/hecho 2 2h lo que hiciste` (la visita de hoy, hecha), `/acuenta 2 10 bizum` (un pago a cuenta) y `/cobrado 2` (finalizado y cobrado). Todo sale al momento en la web.
- **`/servicios` en el bot** dice también la **visita pendiente** de cada trabajo, las **próximas visitas** con su fecha y los **terminados** de la última semana. Y te avisa cuando apuntas o terminas una parte desde la web.

| | |
|---|---|
| ![Lista de servicios con partes](docs/capturas/novedades-2026-12-05/partes-pc-1-lista.png) | ![Partes del trabajo](docs/capturas/novedades-2026-12-05/partes-pc-2-partes.png) |
| La lista dice cuántas partes lleva y si queda alguna **pendiente** | **Partes del trabajo**: una hecha y otra pendiente con fecha prevista |
| ![Pagos a cuenta](docs/capturas/novedades-2026-12-05/partes-pc-3-pagos.png) | ![Resguardo con las partes](docs/capturas/novedades-2026-12-05/partes-pc-4-resguardo.png) |
| Lo pagado y **lo que falta** sigue en «Pagos a cuenta» | Las partes salen en el **resguardo** |
| ![Finalizado y cobrado](docs/capturas/novedades-2026-12-05/partes-pc-5-finalizado.png) | <img src="docs/capturas/novedades-2026-12-05/partes-movil-es-2-partes.png" width="260" alt="Partes del trabajo en el móvil"> |
| Tras pulsar **«✓ Finalizado y cobrado»** | **Partes**, en el móvil |
| <img src="docs/capturas/novedades-2026-12-05/partes-movil-es-1-lista.png" width="260" alt="Lista de servicios en el móvil"> | <img src="docs/capturas/novedades-2026-12-05/partes-movil-es-3-finalizar.png" width="260" alt="Botón Finalizado y cobrado en el móvil"> |
| **Lista**, en el móvil | **«✓ Finalizado y cobrado»**, en el móvil |
| <img src="docs/capturas/novedades-2026-12-05/partes-movil-en-1-lista.png" width="260" alt="Services list in English"> | <img src="docs/capturas/novedades-2026-12-05/partes-movil-en-2-partes.png" width="260" alt="Job parts in English"> |
| En inglés: **Services** | En inglés: **Job parts (visits)** |

Ejemplo con el bot:

```
/nuevo Ana García; colgar la estantería y la lámpara; 30
🧰 Apuntado el servicio S-0002: Manitas · Ana García
/hecho 2 2h estantería colgada
✅ 1ª parte del servicio S-0002 hecha hoy (2 h).
/acuenta 2 20 efectivo
💶 precio 30,00 € · a cuenta 20,00 € · faltan 10,00 € por cobrar
/visita 2 10/12 poner la lámpara
🗓 Apuntada la 2ª parte del servicio S-0002 · prevista 10 dic.
/cobrado 2 bizum
💶 Servicio S-0002 finalizado y cobrado: 30,00 € (Bizum). 👌
```

### Lo nuevo del 4 de diciembre de 2026

- **Servidor nuevo: mini PC.** Taller3D Panel puede estar en un **mini PC**, una Raspberry o cualquier ordenador con Docker: donde antes ponía «la Raspberry» (imprimir etiquetas y tickets, copias de seguridad, la línea de actualizar) ahora pone **«el servidor»**. Los datos no cambian al mudarse: se copia la carpeta de datos y se instala igual.
- **Impresora de tickets y etiquetas por USB al servidor.** Se enchufa por USB al mini PC (o a la Raspberry donde esté la app), se pega la línea de actualizar por SSH y se instala sola. Desde ahí sale en «Imprimir» de los tickets y de las etiquetas, también desde el móvil.
- **Token del bot de Telegram:** el navegador ya no rellena solo ese campo con tu contraseña guardada (por eso podía salir «El token del bot no es válido»).
- **Botón «🗑 Vaciar calculadora»:** quita el archivo y deja la calculadora como nueva para empezar con otra pieza.
- **Lo que ganas en cada pedido:** debajo del total, **lo que cobras, lo que te cuesta y lo que ganas** (en € y en %). Si cobras menos de lo que te cuesta, sale **«Pierdes»** en rojo con un aviso. En la lista de pedidos también sale lo que ganas en cada uno.
- **Panel por fechas:** con el filtro de 7 días (o el que tengas), al pulsar **Ingresos cobrados** salen solo los tickets cobrados en esos días, **los más recientes primero**, con el total arriba. «✕ Ver todos» los enseña otra vez todos.
- **Filamentos de Elegoo completos:** todas sus líneas de la web oficial (PLA, PLA+, Rapid PLA+, PLA Matte de 14 colores, Silk, PETG, TPU, ASA, PAHT-CF…), **27 tipos y 288 colores**.
- **Fotos oficiales de los filamentos:** al elegir un filamento del catálogo sale la foto de la bobina de la web de la marca, y cada color con su foto (al tocarla se ve en grande). Ya están Elegoo, Eryone, Polymaker, Overture, Anycubic, Sunlu, SainSmart, Kingroon, Geeetech, Tinmorry, FlashForge, Kexcelled, Bambu Lab, Creality, Winkle, eSun, Prusament, Extrudr, 3DJake, Formfutura y Smart Materials 3D. Las fotos las descarga el servidor la primera vez (necesita internet) y luego las guarda. En **Filamentos**, el botón **«📷 Poner fotos oficiales»** repasa las bobinas que ya tenías, las empareja con el catálogo por marca, tipo y color (aunque estén en minúsculas o en español) y te dice cuáles no ha podido emparejar y por qué.

| | |
|---|---|
| ![Lo que ganas en el pedido](docs/capturas/novedades-2026-12-04/ganancia-pc-es-ganas.png) | ![Pierdes en el pedido](docs/capturas/novedades-2026-12-04/ganancia-pc-es-pierdes.png) |
| **Lo que ganas** en cada pedido | En rojo si **pierdes** |
| ![Vaciar calculadora](docs/capturas/novedades-2026-12-04/vaciar-pc-es.png) | ![Panel por fechas: ingresos cobrados](docs/capturas/novedades-2026-12-04/fechas-pc-es-2-ingresos.png) |
| Botón **«Vaciar calculadora»** | **Ingresos cobrados** de los últimos 7 días, los más recientes primero |
| ![Impresora por USB en el servidor](docs/capturas/novedades-2026-12-04/servidor-pc-es.png) | ![Token del bot de Telegram](docs/capturas/novedades-2026-12-04/token-pc-es.png) |
| **Instalar la impresora por USB en el servidor** (mini PC o Raspberry) | **Token del bot**: el navegador ya no lo rellena solo |
| ![Filamentos de Elegoo](docs/capturas/novedades-2026-12-04/elegoo-pc-es.png) | <img src="docs/capturas/novedades-2026-12-04/ganancia-movil-es-ganas.png" width="260" alt="Lo que ganas en el pedido, en el móvil"> |
| **Elegoo**: 27 tipos y 288 colores | **Lo que ganas**, en el móvil |
| <img src="docs/capturas/novedades-2026-12-04/fechas-movil-es-2-ingresos.png" width="260" alt="Panel por fechas en el móvil"> | <img src="docs/capturas/novedades-2026-12-04/servidor-movil-es.png" width="260" alt="Impresora por USB en el servidor, en el móvil"> |
| **Panel por fechas**, en el móvil | **Impresora USB en el servidor**, en el móvil |
| <img src="docs/capturas/novedades-2026-12-04/token-movil-es.png" width="260" alt="Token del bot en el móvil"> | <img src="docs/capturas/novedades-2026-12-04/elegoo-movil-es.png" width="260" alt="Elegoo en el móvil"> |
| **Token del bot**, en el móvil | **Elegoo**, en el móvil |
| <img src="docs/capturas/novedades-2026-12-04/vaciar-movil-en.png" width="260" alt="Clear calculator on mobile"> | <img src="docs/capturas/novedades-2026-12-04/ganancia-movil-en-lista.png" width="260" alt="Profit per order on mobile"> |
| **In English:** «Clear calculator» | **In English:** what you earn on each order |
| <img src="docs/capturas/novedades-2026-12-04/fechas-movil-en-2-ingresos.png" width="260" alt="Dashboard by dates on mobile"> | <img src="docs/capturas/novedades-2026-12-04/servidor-movil-en.png" width="260" alt="USB printer on the server, on mobile"> |
| **In English:** paid income by dates | **In English:** USB printer on the server |
| ![Poner fotos oficiales a tus bobinas](docs/capturas/filamentos-fotos-oficiales.png) | <img src="docs/capturas/movil-filamentos-fotos.png" width="260" alt="Fotos oficiales en el móvil"> |
| **«📷 Poner fotos oficiales»** a las bobinas que ya tenías | **Fotos oficiales**, en el móvil |

### Antes

- **3MF de varios colores:** la calculadora y la ficha de la pieza leen **cada color** del 3MF (también lo pintado a mano), con su **bobina y su precio por kilo**, cuántos **cambios de color** hay, la **purga** y el tiempo de cada cambio. Te dice qué color es cada uno y te propone tu bobina más parecida. El **coste se calcula solo** al subir el archivo.
- **Camas del 3MF:** al subir un 3MF (en un pedido o en la pieza) salen sus **camas (plates)** con su imagen, objetos, gramos y tiempo. Se guardan con la pieza y en el pedido se crean **con un botón**. En el Modo taller, **«+ Añadir una cama»**.
- **Duplicar** pedidos, trabajos de servicios, piezas y productos para cambiar solo lo que haga falta.
- **Beneficio en la ficha de la pieza:** coste 6 €, venta 20 € → **beneficio 14 € (70 %)**, y en rojo si pierdes.
- **Vender desde la pieza** te lleva al ticket y te pregunta **a quién** se lo vendes. Con **fecha pasada** apuntas ventas antiguas, y sin stock te deja venderla igual o sumarla y venderla en un paso.
- **Compartir** cada pieza por **Instagram, WhatsApp y Telegram** con su foto.
- **Pedidos:** el **teléfono** del cliente guardado se pone solo, y desde la calculadora se **actualiza la línea** del pedido en vez de repetirla.
- **Esferas litofanía:** en «3 · Generar» eliges la **impresora** y el **nombre**, y descargas un zip con el **3MF y el STL** ([más abajo](#esferas-litofanía)).
- **Horas de cada impresora:** pones las que ya lleva y se suman solas. **Avisos de mantenimiento** cada X horas (engrasar ejes y **husillos**, boquilla, correas, ventiladores, PTFE) en la impresora, en el Panel y en Telegram; «Hecho» reinicia solo esa tarea.

| | |
|---|---|
| ![Colores del 3MF](docs/capturas/calculadora-colores-3mf.png) | ![Camas del 3MF en la pieza](docs/capturas/pieza-camas-3mf.png) |
| **Colores del 3MF** con su coste | **Camas del 3MF** en la pieza |
| ![Beneficio de la pieza](docs/capturas/pieza-beneficio.png) | ![Mantenimiento de la impresora](docs/capturas/impresora-mantenimiento.png) |
| **Beneficio** de cada pieza | **Mantenimiento** cada X horas |
| <img src="docs/capturas/movil-horas-impresora.png" width="260" alt="Horas de la impresora en el móvil"> | <img src="docs/capturas/movil-mantenimiento.png" width="260" alt="Mantenimiento en el móvil"> |
| **Horas de impresión** en el móvil | **Mantenimiento** en el móvil |

![Panel](docs/capturas/panel.png)

![Vender con lector QR](docs/capturas/vender.png)

<details>
<summary><b>Más capturas</b></summary>

| | |
|---|---|
| ![Piezas y stock](docs/capturas/piezas.png) | ![Calculadora de impresión](docs/capturas/calculadora.png) |
| **Piezas y stock**, con fotos | **Calculadora** con un 3MF de Bambu Studio |
| ![Ticket](docs/capturas/ticket.png) | ![Presupuesto](docs/capturas/presupuesto.png) |
| **Ticket** con código de barras | **Presupuesto** con IVA y condiciones |
| ![Servicio informático](docs/capturas/informatica.png) | ![Filamentos](docs/capturas/filamentos.png) |
| **Servicio informático** | **Filamentos** y lo que queda de cada bobina |
| ![Catálogo de filamentos](docs/capturas/catalogo-filamentos.png) | ![Catálogo de impresoras](docs/capturas/impresoras.png) |
| **Catálogo de filamentos** | **Catálogo de impresoras** |
| ![Ventas a deber](docs/capturas/a-deber.png) | ![Post para Instagram](docs/capturas/instagram.png) |
| **Ventas a deber**, con «Cobrar ahora» | **Post para Instagram** de cada pieza |
| ![Gastos](docs/capturas/gastos.png) | ![Clientes](docs/capturas/clientes.png) |
| **Gastos** por categoría y por persona | **Clientes**: lo que gastan y lo que deben |
| ![Diseños 3D](docs/capturas/disenos.png) | ![Movimientos](docs/capturas/movimientos.png) |
| **Diseños 3D** | **Movimientos** de stock |
| ![Impresoras 3D](docs/capturas/impresoras-3d.png) | ![Boquillas con un toque](docs/capturas/boquillas.png) |
| **Impresoras 3D** | **Boquillas con un toque** |
| ![Categorías de informática](docs/capturas/informatica-categorias.png) | ![De dónde sale el beneficio](docs/capturas/beneficio.png) |
| **Categorías de informática con precio** | **Desglose del beneficio** |
| ![Modo oscuro](docs/capturas/modo-oscuro.png) | ![Piezas en modo oscuro](docs/capturas/piezas-oscuro.png) |
| **Modo oscuro** | **Modo oscuro** en piezas |
| ![Ajustes](docs/capturas/ajustes.png) | ![Entrar](docs/capturas/entrar.png) |
| **Ajustes**: empresa, impresoras, costes, usuarios | **Pantalla de entrada** |
| <img src="docs/capturas/movil.png" width="260" alt="En el móvil"> | <img src="docs/capturas/movil-piezas.png" width="260" alt="Piezas en el móvil"> |
| **En el móvil** | **Piezas en el móvil** |

</details>

## Imágenes para compartir

En [`docs/promo`](docs/promo) están las imágenes para GitHub, WhatsApp, redes (cuadradas y de historia),
el icono y los avatares claro y oscuro.

## Instalar

Necesitas un ordenador con **Docker** (un mini PC o una Raspberry Pi 4/5 van perfectos). Si no lo tienes:
`curl -fsSL https://get.docker.com | sh`

```bash
git clone https://github.com/iaonlineapps/taller3dpanel.git
cd taller3dpanel
./install.sh       # crea el .env, instala y arranca
```

Abre **http://IP-DE-TU-SERVIDOR:8095**. La primera vez te pide **crear el usuario administrador** (nick,
email y contraseña). Después, en **Ajustes**, pon los **datos de tu empresa y tu logo**, añade
**tus impresoras** desde el catálogo y revisa los costes (precio de la luz, tu hora de trabajo y tu
margen).

**Ajustes del archivo `.env`:**

| Variable | Para qué sirve |
|---|---|
| `DATA_DIR` | Carpeta de los datos (la base de datos `taller3d.db`). En una Raspberry, mejor un disco externo. |
| `PORT` | Puerto de la web (8095). |
| `TZ` | Zona horaria (`Europe/Madrid`). |
| `PUID` / `PGID` | Tu usuario del sistema (`id -u`, `id -g`). |
| `ADMIN_USER` / `ADMIN_PASSWORD` | Opcional: crea el administrador al arrancar. |
| `ALLOW_REGISTER` | `1` = otros pueden pedir cuenta (el administrador la activa); `0` = solo el administrador crea cuentas. |
| `REQUIRE_EMAIL` | `1` = pedir email al crear cuentas; `0` = solo nick y contraseña. |
| `TRUST_PROXY` | `1` si la publicas detrás de un proxy (Nginx Proxy Manager, Pangolin, Cloudflare Tunnel…). |
| `FARM_LAN` | `1` (por defecto) = conecta con las Bambu Lab en modo LAN de la granja; `0` = desactivado. |

**También con la imagen ya hecha** (sin compilar), en `docker-compose.yaml`:

```yaml
services:
  taller3d-panel:
    image: ghcr.io/iaonlineapps/taller3dpanel:latest
    container_name: taller3d-panel
    restart: unless-stopped
    ports: ["8095:8095"]
    environment: [TZ=Europe/Madrid, ALLOW_REGISTER=1, REQUIRE_EMAIL=1]
    volumes: ["./data:/data"]
```

Funciona en mini PC o PC (amd64), Raspberry Pi 4/5 (arm64) y Raspberry Pi de 32 bits (armv7).

## Esferas litofanía

Generador de **esferas litofanía para LED de globo**, dentro de la app (menú **«Esferas litofanía»**). Subes una foto, eliges tu **LED** (RGB o luz cálida/blanca, con 3 tamaños de agujero según tu prueba de encaje) y en **«3 · Generar»** eliges la **impresora** con la que la vas a imprimir y el **nombre de la pieza**. Descargas un **.zip con el 3MF** (ya con los ajustes de esa impresora) **y el STL**. Sale con el cuello abajo y la imagen boca abajo, lista para el laminador, con grosores pensados para boquilla de 0,4. También hay una **prueba de encaje del LED** (solo el cuello, sin esfera) para comprobar el agujero antes de imprimir la esfera entera. Sigue el tema de la app, en **modo claro y modo oscuro**, y está en español y en inglés.

| | |
|---|---|
| ![Esferas litofanía, modo claro](docs/capturas/litofania-pc-es-claro.png) | ![Esferas litofanía, modo oscuro](docs/capturas/litofania-pc-es-oscuro.png) |
| **Esferas litofanía** en el PC, modo claro | Modo oscuro |
| <img src="docs/capturas/litofania-movil-en-claro.png" width="260" alt="Lithophane spheres on mobile, light mode"> | <img src="docs/capturas/litofania-movil-en-oscuro.png" width="260" alt="Lithophane spheres on mobile, dark mode"> |
| **In English** on mobile, light mode | Dark mode |

## Granja de impresoras y servidor de impresión

**Un solo equipo hace de todo.** Instala la app en un mini PC, una Raspberry Pi o un PC (Ubuntu Server, Debian…)
que esté **en la misma red** que tus impresoras, y ese equipo es a la vez la app y el **servidor de
impresión**. No hace falta nada más.

1. Instala como arriba y dale **IP fija** al equipo en tu router.
2. En cada Bambu Lab: **Ajustes → Red → «Solo LAN» + «Modo desarrollador»**. Funciona por Wi-Fi o
   cable. Apunta la IP, el código de acceso y el nº de serie.
3. En la app: **Administración → Granja → Activada**, añade las impresoras (una a una o varias de golpe), pon
   IP, serie y código, e imprime sus **etiquetas QR**.

Todos los pasos, qué equipo elegir, cómo entrar desde fuera de casa y qué hacer si una impresora no
conecta: **[docs/GRANJA.md](docs/GRANJA.md)**.

![Granja de impresoras](docs/capturas/granja.png)

![Control en directo de una Bambu Lab](docs/capturas/granja-control.png)

![Estadísticas, costes y actividad de la granja](docs/capturas/granja-estadisticas.png)

**Otras marcas:** además de las Bambu Lab, la granja ve en directo (y puede pausar, seguir o parar)
las impresoras con **Klipper (Moonraker)**, **OctoPrint** y **PrusaLink** (Prusa MK4, XL, MINI…). Al
añadir la impresora, elige su tipo en «Conexión» y pon su IP.

![Impresora con Klipper en la granja](docs/capturas/granja-klipper.png)

### Modo taller (tablet o móvil)

![Modo taller](docs/capturas/modo-taller.png)

<img src="docs/capturas/modo-taller-movil.png" width="300" alt="Modo taller en el móvil">

## Bot de Telegram

Tu propio bot de Telegram te **avisa en el móvil** cuando una impresora empieza, va por el 25, 50 y
75 %, se pausa, termina o falla, cuando una pieza se agota, cuando entra una venta y de tus **servicios** (trabajo nuevo, terminado,
pagos a cuenta y lo que falta por cobrar, más un recordatorio por la mañana si hay pendientes). Y te **contesta**
si le preguntas: `/estado`, `/stock` (todo tu stock), `/poco`, `/ventas`, `/servicios` (con las visitas pendientes y las próximas), `/resumen`. Solo te habla a ti.
También **apunta servicios**: `/nuevo`, `/visita`, `/hecho`, `/acuenta` y `/cobrado`.

Se crea en 2 minutos con **@BotFather** y se pone en **Administración → Bot de Telegram** (pegas el
token, «Buscar mi chat», «Probar» y «Guardar»). El campo del token no lo rellena el navegador con tus
contraseñas guardadas: pega ahí solo el token que te da @BotFather. Va dentro del mismo servidor: no hay que instalar nada
más. Paso a paso, todos los mensajes y qué hacer si algo falla: **[docs/TELEGRAM.md](docs/TELEGRAM.md)**.

<img src="docs/capturas/bot-telegram-mensajes.png" width="300" alt="Avisos del bot de Telegram"> <img src="docs/capturas/bot-telegram-movil.png" width="300" alt="Bot de Telegram en Administración">

## Administración

Solo la ve el **administrador** (el dueño del taller): **usuarios** y permisos, **granja de
impresoras**, **bot de Telegram** y **copias de seguridad**. En **Ajustes** queda lo de tu empresa, tu
cuenta, el idioma, las impresoras de la calculadora y los costes.

![Administración](docs/capturas/bot-telegram-ajustes.png)

## App para Android

Descarga **Taller3DPanel.apk** desde [Releases](https://github.com/iaonlineapps/taller3dpanel/releases)
(las versiones `android-vX.Y.Z`), ábrela en el móvil y toca **Instalar**. La primera vez pide la
dirección de tu servidor (en casa, por ejemplo `192.168.1.x:8095`). Desde la app puedes leer códigos
con la **cámara**, subir fotos de tus piezas y archivos STL, 3MF o STEP, y guardar tickets y presupuestos en
Descargas. Avisa cuando hay una versión nueva.

También puedes **instalar la web como app** desde el navegador del móvil (menú → *Añadir a pantalla de
inicio*).

## Lector de códigos QR y de barras

Vale **cualquier lector USB, Bluetooth o 2.4G** que funcione como teclado (casi todos): escribe el
código y pulsa Intro, y la app lo recoge esté donde esté. Si tu lector viene configurado como teclado
inglés y tu ordenador está en español, los enlaces llegan como `httpsÑ--…`: la app lo detecta y lo
corrige sola. En el móvil, usa la cámara.

Lee los códigos de las piezas (los genera la app), los de los tickets y servicios, y el **QR de las
bobinas de filamento**: si el QR es un enlace de la marca o lleva los datos en JSON, rellena la bobina
sola.

## Versión

La versión de la web sale en el menú lateral y en **Ajustes**; si entras desde la app de Android,
también la de la app (por ejemplo `Taller3D Panel 1.0.0 · App Android 1.0.0`).

## Actualizar

```bash
curl -fsSL https://raw.githubusercontent.com/iaonlineapps/taller3dpanel/main/update.sh | bash
```

o, desde la carpeta: `./update.sh`. No toca tus datos ni tu `.env`.

## Copia de seguridad

En **Administración → Copias de seguridad → Copia de seguridad completa** descargas un archivo con todo, y desde ahí
mismo lo puedes restaurar. También basta con copiar la carpeta `DATA_DIR` con el contenedor parado.

## Desinstalar

`bash uninstall.sh` (desde la carpeta). Pregunta antes de borrar nada, ofrece una copia de seguridad,
quita el contenedor y la imagen, y pregunta si borrar también los datos (hay que escribir `BORRAR`).

<details>
<summary><b>🇬🇧 English</b></summary>

### Taller3D Panel in English

Self-hosted management for a **3D printing workshop** (plus an **IT repair service**): stock of your
printed parts with photos, a point of sale with **QR / barcode scanner** support, receipts and quotes
with your company logo and tax details, a **print cost calculator** that reads **STL and 3MF** files
(exact grams and time from sliced Bambu Studio 3MF files, or an estimate from your printer profile),
customers, expenses, collaborators, an optional **printer farm** (QR per printer, live status and control of Bambu Lab printers in LAN Only + Developer Mode over MQTT; the install itself acts as the print server, see docs/GRANJA.md), filament spools (with a brand catalogue and spool QR reading), Klipper (Moonraker), OctoPrint and PrusaLink printers in the farm too, an optional **Telegram bot** that alerts you when a print starts, reaches 25/50/75 %, finishes or fails, when stock runs out, when a sale comes in and about service jobs (new, finished, payments on account and what is owed, plus a morning reminder), and answers `/status`, `/stock`, `/sales`, `/services` (see docs/TELEGRAM.md), an **Administration** section for the owner (users, farm, Telegram bot, backups),
**USB label and receipt printers** installed automatically on update (Brother QL with DK rolls: 62 mm, 54 mm, 62 × 29, 62 × 100 and 29 × 90 mm two-in-one labels; ESC/POS thermal 80/58 mm receipt printers), labels and receipts printed straight to them, scanning a receipt or farm printer barcode opens it, printer catalogue with profiles, customer orders (photos of the finished piece, made-to-order parts, batches sent to the workshop queue, payments on account), IT and handyman jobs with payments on account (overpayment counts as a tip) and unlimited photos, as optional modules that are not part of the 3D printing workshop (disabled on new installs, switched on or off in Administration → Services, nothing is deleted when disabled), stock movements, sales on credit, Instagram post generator, users
with roles, CSV export and full backups. Light and dark mode, Android app, and all data in its own
SQLite database inside your installation. The interface is in Spanish.

**Lithophane spheres:** a built-in generator of lithophane spheres for globe LEDs: upload a photo, pick your LED and hole size, choose the printer and the part name in «3 · Generate» and download a zip with the 3MF (with that printer's settings) and the STL, plus an LED fit test. It follows the app theme, in light and dark mode.

**New on 7 December 2026:** in Services, the confusing “Delivered” status is gone: a job is **Pending**, **In progress** or **Completed**, and separately **paid**. The **“✓ Completed and paid”** button asks how you were paid and does everything by itself: the job is marked paid, the payment shows in Receipts with a printable receipt (what was paid on account is taken off, never charged twice) and the bot sends “✅ Service completed and paid”. Also: orders have a **“✓ Delivered and paid”** button that saves the sale and receipt by itself (taking off what was paid on account), marks the order delivered and sends the bot alert, without going through Sell. Also: the **Telegram bot now tells you about orders**: a new order, an order ready to deliver, and “✅ Order #12 for Laura delivered and paid” (with receipt, payment method and what was paid on account) when you use «Deliver and charge», or “delivered” plus what is still owed when you mark it by hand. Several orders from the same customer charged on one receipt are now **all** marked delivered. Orders marked “Delivered” by hand now ask **“Have you been paid?”** and offer **“💶 Record the sale”**, so the money counts in income and profit. Orders already charged on a receipt can be linked to it with **“🧾 I already charged it on a receipt”** (no double charge; it lists every receipt from the last 90 days with a search box), and selling an order's parts in Sell with the customer set links the order automatically. Administration → Telegram bot shows the **last alert sent** or the error Telegram returned.

**New on 5 December 2026:** Services jobs can have **several parts (visits)**, each with start or planned date, end date, hours and what was done; pending visits show in the list, hours add up on their own, payments on account keep showing what is left, and a **“✓ Finished and paid”** button closes it all. The **Telegram bot** can now record services (`/new`, `/visit`, `/done`, `/deposit`, `/paid`) and `/services` lists pending visits, upcoming visits and recently finished jobs.

**New on 4 December 2026:** the app can run on a **mini PC** (texts now say «the server» instead of «the Raspberry Pi»), USB receipt and label printers plugged into that server, the browser no longer autofills the Telegram bot token with your saved password, a **«Clear calculator»** button, **what you earn on each order** (and «You lose» in red), **dashboard by dates** (paid income shows only that period's tickets, newest first), the full **Elegoo** catalogue (27 types, 288 colours) and **official filament photos** from each brand's website, with an **«Add official photos»** button that matches the spools you already had (brand, type and colour, even in Spanish) and lists the ones it could not match.

**Recent additions:** multi-colour 3MF (each colour with its spool and price per kg, colour changes, purge and time, cost worked out on upload), 3MF beds (plates) saved with each part and created in an order with one button, duplicate orders/jobs/parts, profit per part (€ and %), sell from a part asking who it is for and with a past date, share by Instagram, WhatsApp and Telegram, printer hours and **maintenance reminders** every X hours (axes, lead screws, nozzle, belts, fans, PTFE) on the dashboard and Telegram.

**Install:** `git clone https://github.com/iaonlineapps/taller3dpanel.git && cd taller3dpanel && ./install.sh`
(it creates `.env`, builds and starts). Open `http://YOUR-IP:8095` and
create the admin account. Docker image: `ghcr.io/iaonlineapps/taller3dpanel` (amd64, arm64, armv7).
Android APK in Releases.

**License:** source-available for **non-commercial use** (PolyForm Noncommercial 1.0.0): free for personal, family, school and non-profit use; commercial use (for example in a business) is not allowed. Taller3D Panel is not affiliated with Bambu Lab or any other brand it mentions.

</details>

---

Hecho por [IA Online Apps](https://github.com/iaonlineapps). Si te falta algo o tienes una idea, cuéntalo en
[Issues](https://github.com/iaonlineapps/taller3dpanel/issues).

---

💛 Proyecto sin ánimo de lucro, gratis y sin anuncios · 🤖 App creada con ayuda de inteligencia artificial (IA) · © 2026 [IA Online Apps](https://github.com/iaonlineapps) · Uso personal no comercial

💛 Non-profit project, free and ad-free · 🤖 App made with the help of artificial intelligence (AI) · © 2026 [IA Online Apps](https://github.com/iaonlineapps) · Personal, non-commercial use
