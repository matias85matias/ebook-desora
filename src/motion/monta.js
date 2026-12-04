// Arma el tuyo: un clic en un topping lo lanza en un arco hasta la boca del vaso; se hunde, el vaso se aplasta con resorte,
// y el topping vuelve a nacer en su lugar. Es el producto armado frente a quien lo ve.
import gsap from 'gsap';
import { REDUZIDO } from './ease.js';

export function monta() {
  const copo = document.querySelector('.hero__copo');
  const imgCopo = copo.querySelector('.copo');
  for (const el of document.querySelectorAll('.hero__extra')) {
    let ocupado = false;
    el.addEventListener('click', () => {
      if (ocupado) return;
      ocupado = true;
      const r = el.getBoundingClientRect(), c = copo.getBoundingClientRect();
      // boca del vaso: centro, a ~28% de la altura (donde la cobertura se junta con el borde)
      const dx = c.left + c.width / 2 - (r.left + r.width / 2);
      const dy = c.top + c.height * 0.28 - (r.top + r.height / 2);
      const dur = REDUZIDO ? 0.01 : 0.62;
      const tl = gsap.timeline({ onComplete: () => { ocupado = false; } });
      tl.to(el, { x: dx, duration: dur, ease: 'power1.inOut' }, 0)
        .to(el, { y: dy - Math.min(220, innerHeight * 0.22), duration: dur * 0.45, ease: 'power2.out' }, 0)
        .to(el, { y: dy, duration: dur * 0.55, ease: 'power2.in' }, dur * 0.45)
        .to(el, { scale: 0.35, rotation: '+=220', duration: dur, ease: 'power1.in' }, 0)
        .to(el, { opacity: 0, duration: 0.08 }, dur - 0.04)
        .fromTo(imgCopo, { scaleY: 0.9, scaleX: 1.06, transformOrigin: '50% 100%' }, { scaleY: 1, scaleX: 1, duration: 0.8, ease: 'elastic.out(1, 0.35)' }, dur)
        .set(el, { x: 0, y: 0, rotation: 0, scale: 0.2 }, dur + 0.5)
        .to(el, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2.4)' }, dur + 0.5);
    });
  }
}
