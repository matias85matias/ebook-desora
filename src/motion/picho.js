// Grafiti: cuando el título entra, el trazo de pintura pasa por encima de la palabra impresa y la palabra nueva se pinta
// de izquierda a derecha, con un rebote de resorte al final. Vale para todo .picho de la página.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO } from './ease.js';

export function pichos() {
  if (REDUZIDO) return;
  for (const p of document.querySelectorAll('.picho')) {
    const risco = p.querySelector('.picho__risco'), nova = p.querySelector('.picho__nova > span');
    gsap.set(risco, { scaleX: 0, rotation: -4 }); // la rotación va explícita: WebKit pierde el rotate del CSS
    gsap.set(nova, { clipPath: 'inset(-30% 100% -40% -10%)', scale: 1.12 });
    const tl = gsap.timeline({ paused: true, delay: 0.55 })
      .to(risco, { scaleX: 1, duration: 0.32, ease: 'power2.in' })
      .to(nova, { clipPath: 'inset(-30% -10% -40% -10%)', duration: 0.5, ease: 'power2.out' }, 0.25)
      .to(nova, { scale: 1, duration: 0.6, ease: 'back.out(3)' }, 0.25);
    ScrollTrigger.create({ trigger: p, start: 'top 80%', once: true, onEnter: () => tl.play() });
  }
}
