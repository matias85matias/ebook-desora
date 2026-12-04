// Al salir del hero con el scroll, las piezas se separan en profundidad: el nombre baja despacio (se queda atrás),
// el vaso sube un poco y los toppings suben más rápido, cada uno con un giro.
import gsap from 'gsap';
import { REDUZIDO } from './ease.js';

export function camadas() {
  if (REDUZIDO) return;
  const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.nome__linhas', { yPercent: 16, ease: 'none', scrollTrigger: st });
  gsap.to('.hero__copo', { y: () => -innerHeight * 0.1, ease: 'none', scrollTrigger: { ...st, invalidateOnRefresh: true } });
  document.querySelectorAll('.hero__extra').forEach((el, i) => {
    gsap.to(el, { y: () => -innerHeight * (0.22 + (i % 3) * 0.1), rotation: (i % 2 ? 1 : -1) * (14 + i * 4), ease: 'none', scrollTrigger: { ...st, invalidateOnRefresh: true } });
  });
}
