// La escena fija de la transición. La foto (con sobrante) baja despacio dentro del marco; la franja avanza de lado.
// El símbolo de la marca (el vaso) nace pequeño y entero, como un sticker, se queda un instante legible y luego crece
// hasta que el cuerpo del vaso cubre la pantalla: su violeta ya es el fondo del manifiesto, que viene justo debajo.
import gsap from 'gsap';
import { REDUZIDO } from './ease.js';

export function passagem() {
  const simbolo = document.querySelector('.passagem__simbolo');
  // cuánto tiene que crecer el símbolo para que el cuerpo del vaso pase las esquinas de la pantalla
  // (ancho por el CSS, que no cambia con la escala). El cuerpo del vaso tiene media altura de 29 unidades (de 100 de
  // ancho) y la boca más angosta, abajo, medio ancho de 29: crece hasta que esas medidas pasan la pantalla.
  const cobre = () => {
    const u = parseFloat(getComputedStyle(simbolo).width) / 100;
    return (Math.max(innerWidth, innerHeight) / 2 / (29 * u)) * 1.3;
  };
  if (REDUZIDO) { gsap.set(simbolo, { scale: 1 }); return; }
  const st = { trigger: '.passagem', start: 'top bottom', end: 'bottom bottom', scrub: true };
  gsap.fromTo('.passagem__foto', { yPercent: -7, scale: 1.08 }, { yPercent: 5, scale: 1, ease: 'none', scrollTrigger: st });
  gsap.fromTo('.passagem__faixa', { xPercent: 0 }, { xPercent: -10, ease: 'none', scrollTrigger: st });

  gsap.set(simbolo, { scale: 0, rotation: -25 });
  gsap.timeline({ scrollTrigger: { trigger: '.passagem', start: 'top 30%', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } })
    .to(simbolo, { scale: 1, rotation: 0, duration: 0.18, ease: 'back.out(2)' })
    .to(simbolo, { scale: 1.08, duration: 0.2, ease: 'none' })
    .to(simbolo, { scale: cobre, duration: 0.62, ease: 'power3.in' });
}
