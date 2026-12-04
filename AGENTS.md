# Guía del proyecto — Purpa

(Guárdala como `CLAUDE.md` en la raíz del proyecto si usas Claude Code, o como `AGENTS.md` si usas Codex, Cursor u otro agente. El contenido es el mismo.)

Sitio de Purpa, un negocio de açaí ficticio (açaí en vaso, ármalo a tu gusto, tienda y delivery). Vite sin framework, GSAP con ScrollTrigger, Lenis, fuentes Dela Gothic One, Outfit y Rubik Wet Paint (Google Fonts). **Un cartel callejero: bloque violeta plano, el nombre gigante que muestra una foto por dentro y se llena de tinta, el producto recortado como sticker y un grafiti verde limón encima de las palabras.** El código ya viene listo en `arquivos/src/`, la página en `arquivos/index.html` y las imágenes en `arquivos/public/` (dos fotos de banco llegan con `npm run fotos`): el trabajo es armar, revisar y, después, personalizar. La vara es un sitio de premiación: los tiempos, las curvas y las medidas están ajustados. Si algo parece "ok", todavía no está listo.

Los nombres de archivos, carpetas, clases e identificadores del código están en portugués (el idioma original de la plantilla): no los traduzcas, el código los busca por esos nombres. Lo que ve el visitante ya está en español.

## Arquitectura
- **Una sección por archivo.** El `index.html` solo tiene el `<head>` y el orden de las partes (`<!-- @secao hero -->` etc.); el plugin `secoes` del `vite.config.js` cambia cada marca por `src/sections/<nombre>.html`, en el dev y en el build. Cada parte tiene su HTML y su hoja lado a lado en `src/sections/` (`hero.html` y `hero.css`). Los textos, los precios y los datos están en esos HTML; el JS no guarda texto.
- **El CSS es una sola hoja**, `src/styles/site.css` (por `@import`, en este orden: las fuentes de Google Fonts, `tokens.css`, `base.css` y la hoja de cada sección), enlazada por `<link>` en el `<head>`. Antes de ella, inline: el script que activa el tema (`?tema=`), la clase `js`, la `reduzido` y la `abertura-on`; el color de fondo; el bloqueo de las transiciones; y el `preload` de la foto de las letras. Nunca importes CSS desde el JS: en el dev de Vite llega después de los módulos y la página se pinta cruda por un instante en cada recarga.
- **Módulos** (`src/motion/`; cada uno explica lo que hace en el encabezado):

  | archivo | qué hace |
  |---|---|
  | `src/main.js` | espera a que la fuente del nombre cargue de verdad (hasta 2.5 s), activa todo en orden, quita la `abertura-on`, marca `assentou` después de dos cuadros y la `passou-hero` (el nombre de la barra desaparece) |
  | `ease.js` | `REDUZIDO` (movimiento reducido) |
  | `smooth.js` | Lenis en el reloj del GSAP, con tope de 1.6 pantallas por gesto de la rueda; en táctil, el scroll nativo |
  | `ticker.js` | las franjas que corren solas (ticker, franja de la transición, fotos y bordes de la comanda): repite hasta cubrir la pantalla más ancha, duplica el conjunto y ajusta la velocidad en px/s; carga las fotos de la comanda cuando se acerca |
  | `nome.js` | el nombre gigante en SVG: mide la tinta de las letras en un canvas, ocupa el ancho, estira la altura (tope de 1.75), pone la foto dentro (sin estirar) y dibuja la tinta en onda |
  | `abertura.js` | la apertura por tiempo: zoom de la foto, tinta subiendo, vaso saltando, toppings brincando, frases y botones |
  | `vivo.js` | después de la apertura: los toppings flotan y tiran hacia el cursor con un resorte (`MOLA` 110, `ATRITO` 8.5); el vaso se inclina; usa las propiedades `translate` y `rotate` |
  | `monta.js` | el clic en un topping: el arco hasta la boca del vaso, el vaso se aplasta, el topping vuelve a nacer |
  | `camadas.js` | al salir del hero, nombre, vaso y toppings se separan en profundidad |
  | `passagem.js` | la escena fija: la foto baja dentro del marco, la franja avanza, el vaso-símbolo nace y crece hasta cubrir la pantalla |
  | `manifesto.js` | el título por máscara y los bloques de texto por hito |
  | `picho.js` | todo `.picho`: el trazo pasa y la palabra nueva se pinta de izquierda a derecha |
  | `secoes.js` | las secciones del medio: stickers fijos al scroll, vasos del menú, celular y toppings marcados, cierre y vaso del pie de página; `nomeRodape()` ajusta el nombre gigante del pie de página al ancho |
  | `menu.js` | el cajón del menú: botón, fondo, Esc, enlaces, foco |
- **Parámetros de URL**: `?tema=uva|limao` cambia la paleta; `?pronto` abre la página ya armada (sin la apertura), lo mismo que pasa con movimiento reducido o con un enlace que llega a un ancla.

## Design system
- **Colores por papeles**, nunca por el nombre (`tokens.css`): `--bloco` (el violeta: hero, manifiesto, pie de página, tarjeta de la franquicia), `--tinta` (la letra gigante, los títulos, los bordes, las secciones oscuras), `--papel` (las secciones claras, el botón claro), `--acento` (el verde limón: botón principal, botón del menú, grafiti, foco) y `--lilas` (el botón claro sobre el violeta). Los temas cambian esos papeles de una vez; el `<style>` del `<head>` repite `--bloco` y `--tinta` para la primera pintura.
- **Tipos**: `--f-nome` (Dela Gothic One) solo en el nombre gigante; `--f-titulo` (Outfit) en todo lo demás, títulos en 900, mayúsculas y espaciado de −0.02em; `--f-picho` (Rubik Wet Paint) solo en el grafiti.
- **Escala**: `--su` es 1 px de verdad a partir de 1280 de ancho, se encoge por debajo y nunca crece (en el celular, la regla es 390). Títulos de sección en 64 px (72 en el manifiesto, 80 en el cierre), cuerpo de 17–18; en el celular, 38 a 44 y 16–19. `--margem` es el margen lateral (16 a 40 px).
- **Formas**: `--borda` (3 px, 2.5 en el celular) en el color de la tinta; `--sombra` dura, sin desenfoque (4 px; 3 en el celular). Botones (`.botao`, `.botao--acento`) en píldora con borde y sombra: se hunden en el hover y en el clic. El borde de domos (menú y pie de página) es una máscara de `radial-gradient` en un `::before`.
- **El sticker**: producto recortado con contorno blanco grueso. El contorno viene listo en el archivo (`fonte/imagens.mjs` engrosa el alfa del recorte); no lo hagas con `filter: drop-shadow` en el navegador.
- **El grafiti** (`.picho` en `manifesto.css`): `.picho__velha` (la palabra impresa), `.picho__risco` (el trazo) y `.picho__nova`, un envoltorio con la posición (`translate`, `rotate`) y un `<span>` adentro, que es lo que anima el GSAP. No juntes los dos: en Safari el GSAP descarta el `translate` del CSS del elemento que anima y la palabra se sale de su lugar.

## Reglas de movimiento
- **La apertura es solo del hero y es por tiempo**, no por scroll, y no es pantalla de carga: la página se desplaza desde el primer cuadro. Espera la fuente del nombre (o 2.5 s).
- **El nombre se mide en la fuente correcta.** La medida de la tinta de las letras es la pieza más frágil del sitio: el `main.js` repite `document.fonts.load` hasta que llega la fuente. No lo cambies por un simple `await document.fonts.ready` ni quites la espera.
- **El texto entra por tiempo, en un hito**, una vez. Fijo al scroll, solo imagen: la transición, los stickers, el celular, el nombre y los toppings saliendo del hero.
- **Las franjas corren solas y no se acaban.** Las dos mitades de la franja tienen que ser iguales (la animación avanza −50%): el espacio entre los elementos va en `padding` o `margin` de cada elemento, nunca en `gap`.
- **GSAP y CSS en el mismo elemento**: el GSAP lee y reescribe el `transform`. Un elemento con `translate` o `rotate` en el CSS que el GSAP también anima sale torcido en Safari: pon la posición en un envoltorio, o deja la rotación solo al GSAP.
- **Nada tiene transición antes de `assentou`.** Sin el bloqueo, las piezas ocultas parpadean en la primera pintura.
- **Freno sin parada**: el tope de Lenis sostiene un gesto violento, pero nunca se traga el gesto ni traba la página. No pongas secciones fijas por tiempo ni `snap`.
- **Hover solo con mouse** (`@media (hover: hover)`); el foco del teclado y el toque dan la misma respuesta. Todo lo clicable nuevo recibe los tres.
- `prefers-reduced-motion`: sin apertura, sin Lenis, sin franjas corriendo, sin resorte, todo en su lugar (`.reduzido` en el `<html>`).

## Celular: reglas que no se rompen
- **Nunca desplazarse hacia el lado**, en ningún momento (la apertura, el menú, la transición, la cinta inclinada). Si algo se sale, arregla el origen; `overflow-x: clip` en el `html` y el `body` es solo la red de seguridad (`clip`, no `hidden`, que rompe el `sticky` de la transición). La cinta y los stickers, más anchos que la pantalla a propósito, quedan dentro de secciones con `overflow-x: clip`.
- **El script nunca pelea con el dedo.** En táctil el scroll es el del dispositivo (el filtro de Lenis devuelve `true` para el toque). Nunca canceles el `touchend` (mata el clic de todos los botones) y nunca llames a `scrollTo` mientras el dedo se desliza.
- **El escenario no cambia de tamaño en cada cuadro.** Alturas en `svh`, nunca `100vh` ni `dvh` (la barra de Safari desaparece y vuelve). El nombre del hero se reacomoda por `ResizeObserver`: solo toca atributos del SVG, que es barato.
- **La primera pintura nunca es cruda.** CSS por `<link>`, el color de fondo inline, las piezas del hero ocultas hasta la apertura y el nombre armado solo con la fuente cargada.
- **Imágenes**: todo fuera de la primera pantalla con `loading="lazy"`. Una foto dentro de una franja que avanza por animación no carga sola en Safari: el `ticker.js` activa las de la comanda cuando se acerca (haz lo mismo en una franja nueva).
- Composición propia: el nombre en dos líneas (`data-celular="PUR PA"` en `hero.html`), cuatro toppings alrededor del vaso, la frase y los botones abajo; el menú en 2 × 2; el celular dibujado debajo del texto; los números de la franquicia en columna; el pie de página en dos columnas. El corte es 760 px.
- Áreas táctiles de 44 px. Revisar en 390 × 844, 393 × 659 y 375 × 553 (iPhone con las barras de Safari), y en un Safari de verdad el nombre del hero y el grafiti.

## Cómo revisar
- `npm run build` sin error y sin aviso de archivo faltante.
- `npx vite preview`: el primer cuadro es el violeta con la barra; el nombre se llena de tinta, el vaso salta, los toppings brincan; recargar nunca muestra la página cruda; consola limpia.
- Página quieta arriba, en 1440 × 900, 1440 × 810, 1280 × 720 y 1920 × 1080: el nombre de punta a punta; el vaso entero, sin cortarse abajo; los textos de abajo sin tocar el vaso ni los toppings.
- **El sticker de cerca**: amplía el vaso y los stickers al 300% y mira el contorno blanco. No puede haber anillo gris del fondo anterior ni hueco en el contorno.
- Haciendo scroll de arriba abajo, despacio y rápido, y de regreso: la transición cubre la pantalla sin borde dentado; los dos grafitis aparecen enteros ("CUATRO" queda por encima del borde superior de su sección); las franjas nunca se acaban; los vasos saltan; el celular marca tres toppings; el pie de página termina en la franja oscura.
- Clic, teclado (Tab con el contorno verde limón, Enter en un topping, Esc en el menú) y toque en cada botón y enlace.
- Celular en los tres tamaños (nada se desplaza hacia el lado) y el `dist/` en una subcarpeta, con un servidor estático de verdad (el prompt dice cómo): sin 404.

## Personalizar

Vale para cualquier cambio, ahora o después.

### Las tres preguntas
1. ¿Es la demo, el sitio de la persona, o piezas sueltas?
2. ¿Qué material ya tiene (el logo y el símbolo, fotos del producto y de los toppings, de la tienda y de la entrega, el menú con tamaños y precios, los canales de pedido, los contactos, los números de la franquicia) y qué falta?
3. ¿Qué quiere mantener de la demo (el nombre que se llena de tinta, el producto como sticker, el clic que arma el vaso, la transición por el símbolo, el grafiti, la comanda, el menú de vasos, los stickers, el celular de la app, la franquicia, el pie de página con el nombre)?

### Qué cambia y dónde

Las rutas son de `src/sections/`, salvo cuando se indica.

| qué | dónde | ¿necesita material nuevo? |
|---|---|---|
| Nombre de la marca | `nav.html` (`.nav__nome` y el `aria-label`), `hero.html` (el `.sr` del `<h1>`, `data-nome` y `data-celular`), `fecho.html` (`.rodape__nome`, la franja de abajo y el correo), el `<title>` y la `description` del `index.html`, el nombre en la app (`delivery.html`, `.app__marca`) y en el título de la franquicia | no. Ver "El nombre gigante" |
| Símbolo | el mismo dibujo en cuatro lugares: `src/img/simbolo.svg` (el separador del ticker), `public/favicon.svg`, el `<svg>` del sello en `nav.html` y el `<svg class="passagem__simbolo">` en `passagem.html`. Ver "La transición" | su símbolo, en SVG, de silueta llena |
| Ticker y franja | `hero.html` (`.ticker__fila`, las frases) y `passagem.html` (`.faixa__fila`) | no. El JS repite las frases solo: de tres a seis cortas bastan |
| Hero | `hero.html`: las dos frases de abajo (dos líneas cada una), los botones y la línea del horario; los seis toppings (el `aria-label` de cada botón y la imagen) | su vaso y sus toppings, recortados (ver "Material de la persona") |
| Manifiesto | `manifesto.html`: el título (con el grafiti: `.picho__velha`, la palabra tachada, y `.picho__nova`, la pintada, y el `.sr` con la frase que vale), el texto de los dos bordes de la comanda, las seis fotos (el `alt` de cada una) y los dos bloques de texto | seis fotos cuadradas de su tienda, si quiere cambiarlas |
| Menú (tamaños) | `cardapio.html`: un `<a class="tamanho">` por tamaño (`--alt` es la altura del vaso, de 0 a 1, y crece de izquierda a derecha), el número, la unidad, el precio, la nota; el sello va en el tamaño que más se vende; las bases en la lista | sus precios. Caben tres o cinco tamaños: revisa el ancho en los dos dispositivos |
| Arma el tuyo | `monte.html`: el título con el grafiti (tiene que ser verdad: si son tres gratis, cambia el juego o quita el `.picho`), la frase del extra y las dos filas de stickers (imagen y nombre) | las fotos de sus toppings |
| Delivery | `delivery.html`: el título, el párrafo, los tres datos, los botones (los `href` de ejemplo apuntan a la propia sección: cámbialos por el enlace de la app y por `https://wa.me/<código de país><número>`) y la pantalla de la app dibujada (la marca, los tamaños, los toppings, el total) | el tiempo de entrega de verdad; el enlace de la app y el WhatsApp. Sin app propia, cambia "Descargar la app" por la app de delivery que use |
| Franquicia | `franquia.html`: el título, el párrafo, los tres números, el botón y la foto. Sin franquicia, quita la sección del `index.html` (y el enlace "Franquicia" del menú y del pie de página) | los números de su documento de oferta de franquicia y una foto de la tienda |
| Cierre y pie de página | `fecho.html`: el título (las dos líneas), los botones, el horario, el correo, el WhatsApp, las tres redes (cada `<a>` con el `href` y el `aria-label`), los enlaces y la franja de abajo | los contactos |
| Menú de navegación | `nav.html`: los cinco enlaces del cajón, el botón y el horario de abajo | no |
| Colores | `tokens.css` (los papeles y los temas `uva` y `limao`), la lista de temas en el script del `<head>`, el `theme-color` y el `<style>` inline del `index.html` | no. Para adoptar un tema como predeterminado, copia sus papeles al `:root`. El verde limón sobre el violeta y la tinta casi negra son el contraste del cartel: cambia los dos juntos |
| Letras | `--f-nome`, `--f-titulo` y `--f-picho` en `tokens.css`, el `@import` de Google Fonts en `site.css` y el nombre de la fuente en `main.js` (`fonteDoNome`) | solo fuentes libres para uso comercial; para el nombre, una bien ancha y pesada, sin trazos finos |
| Sección nueva | un HTML y un CSS en `src/sections/`, el `@import` del CSS en `site.css`, la marca `<!-- @secao nombre -->` en el `index.html` y, en la `<section>`, un `id` | no |

### El nombre gigante
- El hero escribe el nombre de `data-nome` (computadora) y de `data-celular` (celular), en `hero.html`. Cada espacio rompe la línea: en la demo, `data-nome="PURPA"` da una línea y `data-celular="PUR PA"`, dos. Para dos palabras en la misma línea, usa `&nbsp;` entre ellas.
- Cada línea ocupa todo el ancho y estira la altura hasta 1.75 veces: una palabra corta queda alta, una larga queda baja. Un nombre de hasta unas siete letras funciona en una línea en la computadora; más largo, o de dos palabras, queda mejor en dos líneas también ahí (`data-nome="AÇAÍ BOM"`).
- Parte donde las líneas queden con anchos parecidos: cada línea se estira hasta el ancho total, así que una línea de dos letras junto a una de cinco queda con la letra mucho más grande.
- El pie de página ajusta el nombre al ancho solo (`nomeRodape()` en `secoes.js`).
- Si cambias la letra del nombre, cambia el nombre de la fuente en `fonteDoNome()` (`main.js`); si no, el nombre se mide en la fuente de respaldo y se sale de la pantalla.

### La transición
- El símbolo (`<svg class="passagem__simbolo">`, `viewBox="0 0 100 120"`) crece hasta que "el cuerpo" cubre la pantalla: la cuenta está en `passagem.js` (`cobre()`, la media altura del cuerpo, 29 unidades) y el punto desde donde crece, en el `transform-origin` (50% 74%) y en el `translate` (−50% −74%) de `passagem.css`. Con otro símbolo, encuentra su parte más ancha y llena (el núcleo), pon el origen en su centro y ajusta las 29 unidades a su media altura. Un símbolo hueco en el centro (un anillo, una letra delgada) nunca cubre la pantalla: en ese caso usa un círculo lleno con el símbolo dentro.
- El color del símbolo es `--bloco`, el mismo del fondo del manifiesto: es lo que cose las dos escenas. No cambies uno sin el otro.

### Material de la persona

El sitio no tiene video ni 3D: son 22 imágenes. Para cada una, de lo más simple a lo más trabajoso: (1) mantener la de la demo; (2) usar la foto de la persona en el formato correcto; (3) generarla con las recetas de `arquivos/receitas/` (el `LEIA.md` da el orden y qué adjuntar como referencia).

- **Toda foto nueva pasa por `fonte/imagens.mjs`.** Guarda la foto en PNG en `fonte/bruto/`, con el nombre de la foto que reemplaza (`copo.png`, `complementos.png`, `fachada.png`, `f-entrega.png`...; la lista y los formatos están en `fonte/bruto/LEIA.txt`), y corre `npm run imagens` desde la raíz del proyecto. Guarda en `public/img/` cada imagen en el ancho y con el nombre que el HTML ya usa, recorta el vaso y los toppings y dibuja el contorno de sticker. Solo toca las fotos que están en `bruto/`. Nunca sueltes un JPG o PNG grande directo en `public/img/`.
- **El vaso**: de frente, entero, de pie, sobre un fondo claro y liso, con luz pareja. Aparece en el hero, en el menú (en cuatro alturas), en la app dibujada y en el pie de página. El script imprime su proporción: ponla en `--copo-ar` (`hero.css`) y en el `width`/`height` de la `<img class="copo">`.
- **Los toppings**: dos hojas de seis, en una cuadrícula de 3 × 2, un solo topping por celda, desde arriba, sobre fondo claro y liso (o doce fotos separadas: guarda cada una como `extra-<nombre>.png` y el recorte sale igual). Si cambian los toppings, cambia los nombres en `FOLHAS` (`imagens.mjs`), los archivos citados en `hero.html` y `monte.html` y los nombres de las etiquetas.
- **Los recortes**: en macOS (14 o más reciente) el script recorta solo, con `fonte/recorta.swift`; en otro sistema, recorta antes con cualquier removedor de fondo y guarda como `fonte/bruto/<nombre>-recorte.png` (PNG transparente, del tamaño de la foto). Después, mira el contorno al 300%.
- **Las fotos de la comanda**: seis, cuadradas, de la tienda y de quien come (sin rostros en primer plano, o con autorización de imagen).
- **La foto de dentro de las letras** (`janela.webp`) y **la de la transición** (`passagem.webp`) son de banco y vienen de `npm run fotos` (`fonte/fotos.mjs`). Para usar las tuyas: foto horizontal de 2400 px, guardada en WebP con el mismo nombre en `public/img/` (sharp la convierte: `npx sharp-cli` o un fragmento como el de `fotos.mjs`). La de las letras necesita color fuerte y cálido en toda el área (solo aparece dentro de las letras, por un segundo); la de la transición, un sujeto al centro (el símbolo nace en medio de ella). Al cambiarla, quita su línea de `fotos.mjs`; si no, el script descarga la de la demo encima.
- **La app dibujada** es HTML (`delivery.html`): cambia la marca, los tamaños, los toppings y el total por texto. Una captura de su app de verdad también sirve, en una `<img>` dentro de `.celular__tela`, vertical, en proporción 9 : 19.
- Dile a la persona, sin rodeos: el vaso, los toppings, las fotos de la cinta y la fachada de la demo son generados y no se "editan" con un prompt. O manda sus fotos, o genera la serie con las recetas, o el sitio se queda con las de la demo hasta tenerlas. Ninguna imagen de la demo lleva marca ni letrero, así que todas sirven a cualquier negocio de açaí.

### Reglas al cambiar
- Nada de datos inventados como si fueran de la persona: precio, tamaño, tiempo de entrega, horario, número de tiendas, inversión, retorno, contactos y redes que no mandó quedan `[completar]` (nunca en el hero ni en un título).
- Moneda: la demo muestra dólares con el formato 1,234.56 (US$ 6.90, US$ 60 mil). Con los precios de la persona, usa su moneda y su formato.
- Franquicia: los números (tiendas, inversión, retorno) vienen del documento de oferta de franquicia de la persona. En México es la Circular de Oferta de Franquicia (COF): la Ley Federal de Protección a la Propiedad Industrial (art. 245) obliga al franquiciante a entregar la información de su empresa al menos 30 días antes de firmar, y si esa información es falsa el franquiciatario puede pedir la nulidad del contrato y daños y perjuicios. En otros países, el documento y el plazo son los de su ley. Una promesa de retorno sin respaldo es publicidad engañosa. En la duda, muestra solo lo que está en el documento, o quita la sección.
- El grafiti tiene que ser verdad: "CUATRO" encima de "TRES" solo si son cuatro gratis. El texto del menú y el de la app dicen el mismo número.
- Mantén lo que da el efecto: el nombre de punta a punta, con la foto dentro y la tinta que llena; el producto recortado con contorno blanco grueso y sombra dura; el bloque de color plano; el grafiti en pocas palabras; el texto corto, en mayúsculas, con humor.
- Los enlaces de la demo no llaman a nadie: los botones de pedido, el WhatsApp, el correo y las redes son de ejemplo. Cámbialos todos y prueba cada uno antes de publicar.
- Nada de ciudades reales en la demo; en el sitio de la persona, usa su dirección.
- Termina con la lista de lo que todavía es de la demo: las 22 imágenes (el vaso, los doce toppings, las seis fotos de la comanda, la fachada y las dos fotos de banco), el nombre, el símbolo, las frases del ticker, los cuatro tamaños con los precios, las cinco bases, los doce toppings y el precio del extra, los datos del delivery, la pantalla de la app, los números de la franquicia, el horario, el correo, los enlaces de pedido y las redes.
