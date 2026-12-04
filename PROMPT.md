# Purpa: sitio de açaí con el nombre gigante que se llena de açaí, el vaso que salta al frente y el símbolo que crece hasta cubrir la pantalla

## Antes de empezar: pregunta

Antes de escribir cualquier código, haz estas preguntas, una por vez y en lenguaje sencillo (la persona puede no ser programadora):

1. **¿Qué quieres hacer con este sitio?**
   - **Armar la demo tal como es**, para verla funcionando y cambiarla después.
   - **Hacer mi sitio** (de açaí, o de un negocio vecino: heladería, malteadas, poke, cafetería, tienda de bebidas, cualquier marca de calle con un producto fotogénico) con esta estructura y este movimiento.
   - **Usar solo algunas piezas** (el nombre gigante con una foto dentro que se llena de tinta, el producto recortado como sticker con las piezas alrededor que vuelan hacia él con un clic, la franja de frases que corre sola, el símbolo que crece sobre una foto fija hasta cubrir la pantalla, la palabra tachada y pintada encima como grafiti, la cinta inclinada de fotos que corre sin fin, el menú de tamaños con los vasos creciendo, los stickers en dos filas, el celular dibujado con la app, la tarjeta de franquicia, el pie de página con el nombre cortado abajo) en un sitio que ya tengo.
2. Si es su sitio: el nombre del negocio, los tamaños y los precios, las bases, los toppings (y cuántos van gratis), el horario, los canales de pedido (app propia, WhatsApp, apps de delivery), el tiempo de entrega, el correo y las redes, si tiene franquicia (y sus números) y **qué material ya tiene** (el logo, fotos del vaso, de los toppings, de la tienda, de la entrega). Avisa desde ya:
   - **el sitio está hecho de imágenes recortadas**: el vaso y los doce toppings aparecen sin fondo, con un contorno blanco de sticker. Para que el recorte salga limpio, cada uno se fotografía de frente (el vaso) o desde arriba (los toppings), entero, sobre un fondo claro y liso;
   - el vaso, los toppings, las fotos de la cinta y la fachada de la demo son generados, y las dos fotos de açaí (la de dentro de las letras y la de la transición) son de banco: no se puede "poner mi vaso" con un prompt. O la persona manda sus fotos, o el sitio se queda con las de la demo hasta tenerlas, o la serie se genera con las recetas de `arquivos/receitas/`;
   - **el nombre de la marca es el dibujo del hero**: ocupa todo el ancho, en una línea en la computadora y en dos en el celular ("PUR" y "PA"). Funciona con un nombre corto, de una palabra, de hasta unas siete letras (la guía explica cómo partirlo en el celular). El símbolo de la demo es un vaso de açaí en silueta: la transición usa el símbolo de la persona, si tiene uno con silueta fuerte;
   - **el grafiti juega con una palabra del título** ("VASO" tachado, "BALDE" pintado; "TRES" tachado, "CUATRO" pintado): con su menú, el juego tiene que ser verdad (si son tres toppings gratis, el título cambia);
   - **precios, tiempo de entrega y números de franquicia no se inventan**: sin los suyos, quedan marcados `[completar]` o la pieza sale. Los números de franquicia (tiendas, inversión, retorno) solo con los de su Circular de Oferta de Franquicia (o el documento que pida la ley de su país).
3. Si son piezas: cuáles, y dónde está el sitio que las va a recibir.

Después, en cualquier camino, **arma primero la demo completa como se describe abajo** y confirma que corre: es el camino probado y queda de referencia. Solo entonces aplica la marca o extrae las piezas, siguiendo la sección "Personalizar" de la guía. Termina con una lista corta de lo que todavía es de la demo y de lo que falta que la persona mande.

## La demo

Construye el sitio de **Purpa** (negocio de açaí ficticio: açaí en vaso, ármalo a tu gusto, tienda y delivery). Lee antes la guía del proyecto de esta carpeta (`CLAUDE.md`, o `AGENTS.md` en Codex y otros agentes: arquitectura, design system, las reglas del movimiento y del celular, cómo revisar y cómo personalizar) y mira las imágenes en `arquivos/conceito/`: son capturas del sitio listo, el objetivo de cada momento, en `-desktop` (1440 × 900) y `-mobile` (390 × 844): `01-hero`, `02-passagem` (la transición: el vaso-símbolo creciendo sobre la foto), `03-manifesto`, `04-cardapio` (el menú), `05-monte` (arma el tuyo), `06-delivery`, `07-franquia`, `08-fecho` (el cierre), `09-rodape` (el final de la página) y `10-menu` (el menú de navegación abierto). Solo en el celular: las continuaciones `03b`, `04b` y `06b` de las secciones más altas que la pantalla.

**Todo lo que usa el sitio ya viene listo en `arquivos/`:** el `index.html`, el `vite.config.js` (con el plugin que arma las secciones), el código entero en `arquivos/src/` (nueve secciones en `src/sections/`, cada una con su HTML y su hoja de estilo, tres hojas en `src/styles/`, el `main.js`, el símbolo en `src/img/simbolo.svg` y trece módulos en `src/motion/`) y, en `arquivos/public/`, el ícono y 20 imágenes. Dos fotos de banco no vienen en el paquete: el script `fonte/fotos.mjs` las descarga (`npm run fotos`). Usa todo eso tal cual: no generes imágenes nuevas, no reescribas los módulos y no cambies nada por una versión "más simple". El trabajo es armar el proyecto, instalar las dependencias con las versiones correctas, copiar los archivos a su lugar, descargar las dos fotos y revisar.

La idea de la página: **un cartel callejero que vende açaí.** Bloque violeta plano, letra negra gigante, verde limón de grafiti y el producto recortado como sticker, con actitud y buen humor. Tres cosas sostienen la página, y son el producto: los tiempos, las curvas y las medidas están ajustados y no se tocan.
- **El nombre que se llena de açaí.** PURPA ocupa todo el ancho del hero. En la apertura las letras son ventanas a una foto de açaí; después una tinta oscura sube de abajo hacia arriba, con la superficie en onda, como el açaí llenando el vaso, y el vaso salta del piso al frente del nombre.
- **El producto como sticker.** El vaso y los toppings recortados, con contorno blanco grueso, flotan alrededor, tiran hacia el lado del cursor con resorte y, con un clic, vuelan hacia dentro del vaso.
- **La transición por el símbolo.** Sobre una foto de açaí fija en la pantalla, el símbolo de la marca (un vaso en silueta) nace pequeño, se queda legible un instante y crece hasta que su cuerpo cubre la pantalla: el violeta del vaso ya es el fondo de la sección siguiente.

Nivel de acabado: sitio de premiación, con cara de marca de consumo joven. Textos cortos, en mayúsculas, gritados y con humor.

---

## Parte 1 — El sitio

### Marca y tono
- **Purpa** (ficticia, de "pulpa" + "púrpura"), en español de América Latina. Habla de açaí espeso, recién batido, ármalo a tu gusto, delivery que llega bien frío. Habla de "tú" y con un toque coloquial ("¿Te dio antojo?"). Ninguna ciudad.
- El símbolo es el vaso en silueta: la cuchara, la cobertura en domo, la tapa y el cuerpo (`src/img/simbolo.svg` y `public/favicon.svg`; el mismo dibujo, en SVG, en el sello de arriba y en la transición). El domo de la cobertura vuelve como borde recortado en domos en el menú y en el pie de página. El correo (`hola@purpa.ejemplo`) y los enlaces de pedido y redes son de ejemplo.
- Colores por papeles (`src/styles/tokens.css`), nunca por el nombre: `--bloco` `#7a22e6` (el violeta del hero, del manifiesto y del pie de página), `--tinta` `#170a1f` (la letra gigante, los títulos, los bordes y las secciones oscuras), `--papel` `#fff6ea` (las secciones claras), `--acento` `#c6ff3d` (el verde limón: botón del menú, botón principal, grafiti) y `--lilas` (el botón claro sobre el violeta). `?tema=uva` y `?tema=limao` cambian la paleta.
- Tipos (Google Fonts, libres para uso comercial): **Dela Gothic One** solo en el nombre gigante (hero y pie de página); **Outfit** de 500 a 900 en todo lo demás, títulos en 900 y mayúsculas; **Rubik Wet Paint**, un pincel escurrido, solo en el grafiti.
- Formas: bordes de 3 px en el color de la tinta, sombra dura de 4 px sin desenfoque (`--sombra`), botones en píldora que se hunden en el hover y en el clic.

### El motion de la casa (los números)
- **La apertura es por tiempo** (`src/motion/abertura.js`, unos 2.6 s, sin pantalla de carga): la foto dentro de las letras sale de un zoom de 1.25 en 1.9 s; a los 0.8 s la tinta sube en las letras en 1.15 s, con la onda avanzando; a los 1.35 s el vaso salta del piso (0.85 s, pasándose un poco del punto); a los 1.75 s los toppings brincan desde dentro del vaso y se pegan alrededor (0.7 s, en orden aleatorio, 55 ms entre uno y otro); las frases suben por máscara y los botones llegan al final. Con `?pronto`, movimiento reducido o un enlace con ancla, la página nace armada.
- **El hero está vivo** (`vivo.js`): los toppings flotan despacio y, con mouse, cada uno tira hacia el lado del cursor con un resorte subamortiguado (se pasa un poco del punto y vuelve), con fuerza según la profundidad; el vaso solo se inclina. **Clic en un topping** (`monta.js`): vuela en un arco hasta la boca del vaso, se hunde, el vaso se aplasta con resorte y el topping vuelve a nacer en su lugar.
- **Scroll saliendo del hero** (`camadas.js`): el nombre baja despacio, el vaso sube un poco y los toppings suben más rápido, cada uno girando.
- **Entradas por hito**: los títulos suben por máscara, línea por línea; el grafiti tacha y pinta (`picho.js`); los vasos del menú saltan de la línea; el celular marca los toppings. Cada una entra una vez, por tiempo, cuando llega a la pantalla.
- **Fijo al scroll, solo imagen**: la transición (la foto y el símbolo), los stickers y el celular del delivery. El texto nunca queda fijo al scroll.
- **Franjas que corren solas** (`ticker.js`): el ticker de arriba, la franja de la transición y la comanda del manifiesto. Sin fin y sin huecos, en cualquier ancho de pantalla.
- Scroll suave con Lenis (con tope: el destino de la rueda nunca queda más de 1.6 pantallas adelante); en táctil, el scroll es el del dispositivo.

### 01 — Hero (una pantalla)
- Fondo violeta. Arriba, la barra: el sello redondo con el vaso y el nombre "Purpa" (que desaparece cuando la página pasa el hero), el botón "Menú" y el botón redondo verde limón del menú de navegación. Justo debajo, entre dos líneas negras, el **ticker** con las frases de la casa separadas por el vaso-símbolo: "Açaí espeso de verdad", "Recién batido", "Ármalo a tu gusto", "Llega bien frío", "Todos los días hasta las 23:00".
- **PURPA gigante** de punta a punta, en SVG (`nome.js`): cada línea mide la tinta de sus propias letras y ocupa el ancho del escenario; la altura que sobra estira las letras (hasta 1.75 veces). Dentro de ellas, la foto de açaí (sin estirar, para no deformarse); encima, la tinta que llena.
- **El vaso** recortado, de pie en el piso, al centro, delante del nombre; alrededor, **seis toppings** (fresa, banana, granola, leche en polvo, mazapán, kiwi), cada uno un botón ("Poner fresa en el vaso").
- Abajo, en las dos esquinas: a la izquierda, "AÇAÍ ESPESO, RECIÉN BATIDO" y los botones "Pedir ahora" (verde limón) y "Ver menú"; a la derecha, "A TU MANERA, HASTA TU PUERTA" y "Todos los días, de 11:00 a 23:00 · tienda y delivery".
- En el celular: el nombre en dos líneas (PUR / PA), el vaso al centro, cuatro toppings (el mazapán y el kiwi salen), la frase de la izquierda y los dos botones abajo.

### 02 — La transición
- Una escena fija de 2.7 pantallas: la foto de açaí con la cuchara ocupa la pantalla y baja despacio dentro del marco; una franja "RECIÉN BATIDO" avanza de lado arriba. Encima, el **vaso-símbolo** violeta nace girando, se queda legible un instante y después crece (`passagem.js`) hasta que su cuerpo pasa las esquinas de la pantalla: el violeta cubre todo y el manifiesto, justo debajo, ya está en ese color. El trazo del símbolo queda nítido en cualquier tamaño.

### 03 — Manifiesto
- "SIEMPRE CABE / OTRO VASO" (72 px), en el eje de la página. "VASO" se tacha con un trazo verde limón y "BALDE" se pinta debajo, con el pincel escurrido, de izquierda a derecha, con un rebote de resorte al final.
- **La comanda**: una cinta oscura inclinada (−4°, de borde a borde y más allá) con seis fotos cuadradas de borde claro y el texto de pedido en los dos bordes ("Pedido 0412 · 500 ml · açaí tradicional · fresa..."), separadas por líneas punteadas. Las fotos y los dos bordes corren solos, sin fin (los bordes en sentidos opuestos).
- Dos bloques de texto en mayúsculas, que entran por hito.

### 04 — Menú
- Fondo crema, con el borde de arriba recortado en domos. "ELIGE TU TAMAÑO" y "Todos recién batidos, en la base que quieras, con cuatro toppings gratis."
- **Cuatro vasos de pie sobre una línea**, creciendo de izquierda a derecha (300 ml, 500 ml, 700 ml y 1 litro), cada uno con el número gigante, el precio en una píldora (US$ 4.90, US$ 6.90, US$ 8.90, US$ 10.90) y una nota ("Para el antojo", "El clásico", "Para compartir (o no)", "El balde"). Los vasos saltan de la línea cuando la sección entra; en el hover el vaso salta y el precio se enciende en verde limón. En el de 500 ml, el sello "El más pedido" colgado de un cordel, balanceándose.
- Abajo, las bases como etiquetas torcidas: Tradicional, Con banana, Con fresa, Sin azúcar, Pitaya.
- En el celular: los cuatro vasos en 2 × 2, con líneas.

### 05 — Arma el tuyo
- "~~TRES~~ CUATRO TOPPINGS GRATIS": el mismo trazo y el mismo grafiti, con "CUATRO" pintado encima de "TRES". "Son doce para elegir. ¿Quieres más? Cada extra cuesta US$ 0.90."
- **Doce toppings como stickers** (recortados, contorno blanco, sombra dura), con el nombre en una etiqueta oscura, en dos filas que avanzan en sentidos opuestos con el scroll, de borde a borde. En el hover, el sticker crece y gira.

### 06 — Delivery
- Sección oscura. A la izquierda: "PIDE Y TE LLEGA BIEN FRÍO", un párrafo, tres datos con líneas ("Hasta 40 min", "Empaque térmico", "Ármalo en la app") y los botones "Descargar la app" y "Pedir por WhatsApp".
- A la derecha, **un celular dibujado en HTML** (no es imagen: el cliente lo cambia por su app), inclinado, sobre un círculo violeta: la pantalla "Arma el tuyo" con el vaso, los tamaños, los toppings ("3 de 4 gratis") y el total (US$ 6.90, el precio del de 500 ml) con el botón "Pedir". El celular sube y se endereza con el scroll, y tres toppings se marcan solos, uno a uno, cuando aparece.

### 07 — Franquicia
- Una tarjeta violeta de borde grueso: "ABRE UNA PURPA", un párrafo, tres números con líneas (84 tiendas abiertas, inversión desde US$ 60 mil, retorno promedio en 18 meses), el botón "Quiero una franquicia" y la foto de la fachada inclinada. "Franquicia" en grafiti al fondo, al pie de la tarjeta.

### 08 — Cierre y pie de página
- Sección oscura: "¿TE DIO ANTOJO? / LO BATIMOS AL MOMENTO." (la primera línea en violeta, la segunda en crema), por máscara, y los botones "Pedir ahora" y "Ver menú".
- **El pie de página** violeta sube con el borde de domos: cuatro columnas (Horario, Contacto, Síguenos con tres redes en círculos, Navegar), el **nombre PURPA gigante**, ajustado al ancho por el JS y cortado abajo por la franja oscura del final, y el vaso asomándose por la derecha, que sube girando cuando entra el pie. La franja: "© 2026 Purpa Açaí" y "Açaí espeso, recién batido". La página termina en esa franja.

### Menú de navegación
- El botón verde limón abre un cajón oscuro por la derecha en 0.25 s, con todo ya en su lugar: cinco enlaces grandes (Menú, Arma el tuyo, Delivery, Franquicia, Contacto), "Pedir ahora" y el horario. Se cierra con la X, con el fondo, con Esc y con cualquier enlace; los enlaces llevan a la sección con scroll suave.

### Interacciones y accesibilidad
- Todo lo clicable tiene hover, foco visible (contorno verde limón) y respuesta al clic y al toque: el botón se hunde en la sombra; el topping del hero da un salto con resorte y gana sombra; el vaso del menú salta; el sticker crece; el enlace del pie de página gana la línea; la red se hunde.
- El hero, la barra de arriba y la transición no seleccionan texto (son pieza gráfica); el resto sí.
- `prefers-reduced-motion`: todo en su lugar, sin apertura, sin franjas corriendo, sin scroll suave.

---

## Parte 2 — Cómo construir (stack)

- **Vite sin framework**: HTML, CSS y JS puros. Crea el archivo `package.json` escribiéndolo directo (no uses `npm init` ni una plantilla de `npm create`, que traen campos y archivos de más), con `"type": "module"`, `"private": true` y los scripts `"dev": "vite"`, `"build": "vite build"`, `"preview": "vite preview"`, `"imagens": "node fonte/imagens.mjs"` y `"fotos": "node fonte/fotos.mjs"` (nombre y versión a tu elección), e instala con versión fija, escrito completo (`npm install`, no `npm i`), un comando por línea:
  - `npm install -E gsap@3.15.0 lenis@1.3.26`;
  - `npm install -E -D vite@8.3.5 sharp@0.35.5` (dependencias de desarrollo: Vite y sharp, que los scripts de `fonte/` usan para guardar las imágenes).
- **Copia los archivos** con `cp` (las carpetas enteras de una vez, un comando por línea, sin encadenar con `&&`: en sesiones con permisos restringidos, un comando compuesto pide aprobación):

  | de | a |
  |---|---|
  | `arquivos/index.html` | la raíz |
  | `arquivos/vite.config.js` | la raíz (el plugin `secoes` cambia cada `<!-- @secao nombre -->` por `src/sections/nombre.html`; `base: './'`: el `dist/` abre en cualquier carpeta del hosting) |
  | `arquivos/src/` (la carpeta entera) | `src/` |
  | `arquivos/public/` (la carpeta entera) | `public/` |
  | `arquivos/fonte/` (la carpeta entera) | `fonte/` (los scripts de las imágenes; guardan en `public/img/` a partir de la carpeta donde están, por eso viven en la raíz) |

  Los comandos, desde la raíz del proyecto: `cp arquivos/index.html .`, `cp arquivos/vite.config.js .`, `cp -R arquivos/src src`, `cp -R arquivos/public public` y `cp -R arquivos/fonte fonte` (sin barra al final del nombre de la carpeta). Copia antes de que exista una carpeta `src/`, `public/` o `fonte/` en la raíz (si no, el `cp -R` crea `src/src/`); si alguna ya existe de un intento anterior, bórrala antes de copiar. La carpeta `arquivos/` se queda donde está: no entra en el sitio ni en el `dist/`.

  Revisa después de copiar: `src/main.js` y `src/img/simbolo.svg`; `src/motion/` con 13 módulos (`abertura.js`, `camadas.js`, `ease.js`, `manifesto.js`, `menu.js`, `monta.js`, `nome.js`, `passagem.js`, `picho.js`, `secoes.js`, `smooth.js`, `ticker.js`, `vivo.js`); `src/sections/` con 18 archivos, un HTML y un CSS de cada parte (`nav`, `hero`, `passagem`, `manifesto`, `cardapio`, `monte`, `delivery`, `franquia`, `fecho`); `src/styles/` con `site.css`, `tokens.css` y `base.css`; `public/favicon.svg`; `public/img/` con 20 archivos (`copo.webp`, `fachada.webp`, doce `extra-<nombre>.webp` y, en `img/fotos/`, seis `f-<nombre>.webp`); `fonte/imagens.mjs`, `fonte/fotos.mjs`, `fonte/recorta.swift` y `fonte/bruto/LEIA.txt`.
- **Descarga las dos fotos de banco**: `npm run fotos`. El script las descarga de Pexels (licencia libre, incluso comercial) y guarda `public/img/janela.webp` (la foto de dentro de las letras) y `public/img/passagem.webp` (la de la transición), en el tamaño que usa la página. Necesita internet; si falla, `arquivos/receitas/LEIA.md` tiene las páginas de las fotos. Sin ellas, el nombre abre vacío y la transición se queda sin foto.
- **CSS en una sola hoja, por `<link>`**: el `arquivos/index.html` ya trae, en el `<head>`, el script que activa el tema y la apertura antes de cualquier archivo, el color de fondo inline, el bloqueo de las transiciones, el `preload` de la foto de las letras y después `<link rel="stylesheet" href="/src/styles/site.css">` (las fuentes de Google Fonts, los tokens y las secciones por `@import`). Déjalo así y nunca importes CSS desde el JS: en el dev de Vite llega después de los módulos y la página aparece cruda por un instante en cada recarga.
- **Bloqueos de la primera pintura, no quites ninguno**: nada tiene transición mientras el `<html>` no tiene la clase `assentou` (el `main.js` la activa después de dos cuadros); el vaso, los toppings y el pie del hero quedan ocultos mientras la apertura no empieza (clase `abertura-on`, que cae sola en 4 s si el script no sube); y el nombre solo se mide con su fuente cargada de verdad (el `main.js` repite el `document.fonts.load` hasta que llega la fuente, porque viene por `@import` y, antes de la hoja de Google Fonts, el `load` se resuelve vacío: en Safari el nombre salía medido en la fuente de respaldo y se salía de la pantalla).
- **No corras `npm run imagens` al armar la demo.** Las imágenes ya están listas en `public/img/`; el script solo sirve cuando hay una foto nueva en `fonte/bruto/` (ver la guía).
- Lee el encabezado de los módulos antes de tocar cualquier cosa: cada uno explica lo que hace. El mapa de cada archivo está en la guía.
- `arquivos/conceito/` y `arquivos/receitas/` no entran en el sitio.
- Al final:
  - `npm run build` pasa sin error y sin aviso de archivo faltante; el `dist/` sale con `index.html`, `favicon.svg`, `img/` (22 archivos, con las dos fotos descargadas) y `assets/` (el JS, el CSS y el `simbolo-<código>.svg`);
  - `npx vite preview` abre el sitio: el primer cuadro es el violeta con la barra y el ticker; el nombre muestra la foto por dentro y se llena de tinta, el vaso salta y los toppings brincan; la consola queda limpia y recargar nunca muestra la página sin estilo; `?tema=uva` y `?tema=limao` cambian la paleta y `?pronto` abre con todo armado;
  - con la página quieta arriba, en 1440 × 900, 1440 × 810, 1280 × 720 y 1920 × 1080: el nombre de punta a punta, el vaso entero delante de él, los textos y los botones de abajo sin tocar el vaso ni los toppings; con el mouse, los toppings tiran hacia el cursor y vuelven con resorte; hacer clic en un topping lo lleva dentro del vaso y vuelve a nacer;
  - haciendo scroll despacio y rápido, y de regreso: el nombre baja y los toppings suben girando al salir del hero; en la transición la foto queda fija, el vaso-símbolo nace, se queda legible y crece hasta cubrir la pantalla de violeta, sin borde dentado; "VASO" se tacha y "BALDE" se pinta debajo; la comanda y las franjas corren solas y nunca se acaban (ningún hueco al final de la cinta); los vasos del menú saltan de la línea y el sello se balancea; "CUATRO" aparece entero encima de "TRES"; los stickers avanzan en sentidos opuestos; el celular sube y se endereza y tres toppings se marcan; el pie de página termina en la franja oscura, sin nada violeta debajo de ella, con el vaso asomándose;
  - el menú de navegación abre por la derecha, cierra con la X, con el fondo, con Esc y con un enlace, y el enlace lleva a la sección;
  - con el teclado: el Tab pasa por la barra de arriba, por los seis toppings del hero, por los botones y por los enlaces, con el contorno verde limón visible; Enter en un topping lo lleva al vaso;
  - en el celular (390 × 844, y también en pantallas bajas, 393 × 659 y 375 × 553) nada se desplaza hacia el lado en ningún momento (la apertura, el menú abierto, la transición): el nombre en dos líneas, el menú en 2 × 2, el celular dibujado debajo del texto, "Franquicia" entero al pie de la tarjeta, el pie de página en dos columnas;
  - el `dist/` sube a cualquier hosting estático, incluso en una subcarpeta. Revísalo con un servidor estático de verdad, no con el `vite preview` (devuelve el `index.html` para cualquier ruta y esconde archivos faltantes): crea una carpeta de prueba junto a la carpeta del proyecto, con un nombre que no sea el del proyecto (por ejemplo `../purpa-servidor-prueba/`), copia el `dist/` dentro de ella con el nombre `site/` (`cp -R dist ../purpa-servidor-prueba/site`), corre `python3 -m http.server 8765` dentro de la carpeta de prueba (u otro puerto, si ese está ocupado), abre `http://localhost:8765/site/` y revisa la consola sin ningún 404, la apertura del hero y las fotos llegando. Sin navegador, haz esa parte por la terminal, pidiendo cada archivo con `curl -I http://localhost:8765/site/<ruta>` y revisando que todos respondan 200. Guarda la lista en un archivo dentro de la carpeta de prueba, una ruta por línea, y recórrela con `while read f; do curl -sI "http://localhost:8765/site/$f" | head -1; done < lista.txt` (en zsh, un `for` sobre una variable no separa las líneas). La lista sale de tres lugares: (1) lo que cita la página, con `grep -oE '(assets|img)/[A-Za-z0-9._/-]+' dist/index.html | sort -u` (da el JS, el CSS y las 22 imágenes, ya con la carpeta adelante); (2) `favicon.svg` (`echo favicon.svg`); (3) el símbolo que cita el CSS, con `grep -ohE 'simbolo-[A-Za-z0-9_-]+\.svg' dist/assets/*.css | sort -u | sed 's|^|assets/|'` (queda en `assets/`). Junta los tres en el `lista.txt` con `>` en el primer comando y `>>` en los otros dos. Son 26 archivos en total. Las fuentes vienen de Google Fonts y no entran en la lista; `href="#…"` (anclas) y `mailto:` tampoco. Después apaga el servidor y borra la carpeta de prueba;
  - las revisiones de pantalla (la apertura, el scroll, mouse y teclado, celular) piden un navegador. Si no tienes cómo ver la página, ábrele el sitio a la persona y revísalo con ella, punto por punto, en vez de darlo por revisado; si no hay nadie para mirar, termina diciendo con todas sus letras lo que quedó sin revisar.
