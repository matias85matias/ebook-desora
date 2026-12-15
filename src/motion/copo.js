// Centra .hero__copo en el punto medio exacto entre la "E" de "DES" y la "R" de "ORA",
// midiendo sus posiciones reales en el SVG (getEndPositionOfChar / getStartPositionOfChar
// + getScreenCTM) una vez que la fuente ya cargó (fonteDoNome la garantiza antes de llamar aquí).
// Solo aplica en mobile (dos líneas "DES ORA"); en desktop resetea al 50% del CSS.
const CELULAR = matchMedia('(max-width: 760px)');

export function centraCopo() {
  const copo = document.querySelector('.hero__copo');
  const palco = document.querySelector('.hero__palco');
  const hero = document.querySelector('.hero');
  if (!copo || !palco || !hero) return;

  function medir() {
    const svgs = palco.querySelectorAll('.nome');
    // Desktop: una sola línea → el CSS left:50% translate(-50%) es suficiente
    if (svgs.length < 2) { copo.style.left = '50%'; return; }

    const textDes = svgs[0].querySelector('text'); // línea "DES"
    const textOra = svgs[1].querySelector('text'); // línea "ORA"
    if (!textDes || !textOra) return;

    try {
      // getBoundingClientRect().left de .hero da el origen horizontal del contenedor
      const heroLeft = hero.getBoundingClientRect().left;

      // Borde derecho de "E" (índice 1 en "DES") en coordenadas de pantalla
      const p0 = svgs[0].createSVGPoint();
      p0.x = textDes.getEndPositionOfChar(1).x;
      const xBordeDerE = p0.matrixTransform(textDes.getScreenCTM()).x - heroLeft;

      // Borde izquierdo de "R" (índice 1 en "ORA") en coordenadas de pantalla
      const p1 = svgs[1].createSVGPoint();
      p1.x = textOra.getStartPositionOfChar(1).x;
      const xBordeIzqR = p1.matrixTransform(textOra.getScreenCTM()).x - heroLeft;

      // Punto medio → se combina con translate:-50% del CSS para centrar el div
      copo.style.left = `${(xBordeDerE + xBordeIzqR) / 2}px`;
    } catch (_) {
      copo.style.left = '50%'; // fallback si el API SVG no está disponible
    }
  }

  // Diferir un frame: nome.js (encaixa vía ResizeObserver) se registró antes,
  // así que ya terminó su cálculo cuando rAF ejecuta medir.
  const reMedir = () => requestAnimationFrame(medir);

  medir();
  new ResizeObserver(reMedir).observe(palco);
  // Cuando el breakpoint cambia, nome.js reconstruye los SVG (monta es síncrono);
  // el rAF garantiza que ya terminó antes de medir.
  CELULAR.addEventListener('change', reMedir);
}
