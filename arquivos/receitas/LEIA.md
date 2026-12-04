# Recetas de las imágenes de Purpa

El sitio está hecho de imágenes fijas: ningún video, ningún 3D. Son 22 archivos en `public/img/` (20 vienen en el
paquete y 2 los descarga `npm run fotos`), de cinco tipos:

| pieza | archivos | de dónde salió |
|---|---|---|
| el vaso (hero, menú, app, pie de página) | `copo.webp` | generado (`copo.txt`, luego `copo-alto.txt`), recortado |
| los 12 toppings (hero y "Arma el tuyo") | `extra-*.webp` | generados en dos hojas de seis (`complementos.txt`, `complementos2.txt`), recortados |
| las 6 fotos de la cinta del manifiesto | `fotos/f-*.webp` | generadas (`f-*.txt`); la de la barra es un recorte cuadrado de `janela.txt` |
| la fachada de la franquicia | `fachada.webp` | generada (`fachada.txt`) |
| la foto de dentro de las letras del hero y la de la transición | `janela.webp`, `passagem.webp` | fotos de banco (abajo) |

Las recetas están en `prompts/`, en inglés (es el idioma en el que mejor responden los generadores de imagen). Sirven
en cualquier generador que acepte texto y, para que la serie tenga la misma cara, una imagen de referencia adjunta.
Cuesta poco: cada imagen es una generación (de centavos a pocos dólares, según la herramienta).

## Orden

1. **El vaso primero.** `copo.txt` da el vaso; luego `copo-alto.txt`, con el resultado adjunto, lo rehace en cuadro
   vertical y con el açaí más violeta. Es la imagen que más aparece: vale la pena generar algunas y elegir.
2. **Los toppings.** `complementos.txt` hace la primera hoja (seis toppings en una cuadrícula de 3 × 2).
   `complementos2.txt` hace la segunda, con la primera adjunta como referencia (misma luz, mismo fondo).
3. **Las fotos de la cinta**, cuadradas: `f-montando`, `f-colher`, `f-dividindo`, `f-entrega` y `f-academia`, y la
   `janela.txt` (la barra de toppings, desde arriba), de la que sale el recorte cuadrado `f-balcao`. O genera una
   `f-balcao` cuadrada directo.
4. **La fachada** (`fachada.txt`).
5. Guarda cada una en PNG en `fonte/bruto/`, con los nombres de `fonte/bruto/LEIA.txt`, y corre `npm run imagens`. El
   script recorta el vaso y los toppings (en macOS, solo; en otro sistema, con un removedor de fondo antes), dibuja
   el contorno blanco de sticker y las guarda en `public/img/` en el tamaño correcto.

Lo que hace que la serie funcione, en todas las recetas: foto de celular con flash directo (nítida, un poco
contrastada, "de verdad", con una gota o una migaja fuera de lugar), açaí violeta oscuro y espeso, y ningún texto,
logo ni rostro. El vaso y los toppings van sobre fondo gris claro liso (`#e6e6e6`), sin sombra: es lo que deja el
recorte limpio.

## Adaptar al producto de la persona

- **Otro producto** (helado, malteada, poke, ensalada en frasco): cambia el objeto en las recetas y mantén el resto
  (de frente, entero, fondo liso, flash). El producto necesita una silueta fuerte, porque se vuelve sticker.
- **Otros toppings**: la hoja siempre es de seis, en una cuadrícula de 3 × 2, un solo topping por celda. El orden de
  las celdas es el orden de los nombres en `fonte/imagens.mjs` (`FOLHAS`).
- **Fotos de su tienda** (la barra, la entrega, la fachada): mejores que las generadas. Cuadradas para la cinta,
  horizontal para la fachada. Sin rostros en primer plano, o con autorización de imagen de quien aparece.

## Las fotos de banco

No vienen en el paquete: `npm run fotos` (el `fonte/fotos.mjs`) las descarga de Pexels y las guarda en `public/img/`.
Licencia de Pexels: uso libre, incluso comercial, sin atribución obligatoria.

- `passagem.webp`: "Delicious açaí bowl with silver spoon", foto de y glmmes,
  https://www.pexels.com/photo/delicious-acai-bowl-with-silver-spoon-36457777/
- `janela.webp`: "Vibrant smoothie bowl with fresh berries",
  https://www.pexels.com/photo/vibrant-smoothie-bowl-with-fresh-berries-34227829/

Si la descarga falla, bájalas desde las páginas de arriba (la versión más grande), guárdalas en `fonte/bruto/` y
conviértelas a WebP de 2400 px de ancho con el nombre correcto (la guía, en "Personalizar", dice cómo cambiarlas por
una foto tuya).
