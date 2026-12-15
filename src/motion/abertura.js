// Apertura del hero, por tiempo: el nombre nace como ventana a la foto del açaí, se llena de tinta de abajo hacia arriba,
// el vaso salta del piso al frente del nombre y los toppings brincan desde detrás de él y se pegan alrededor como stickers.
import gsap from 'gsap';

export function abertura(nome, { pronto }) {
  const copo = document.querySelector('.hero__copo');
  const extras = [...document.querySelectorAll('.hero__extra')];
  const linhas = document.querySelectorAll('.hero__frase .linha > span');
  const extrasBase = document.querySelectorAll('.hero__botoes .botao, .hero__hora');
  const cue = document.querySelector('.hero__cue');
  const fila = [copo, ...extras, ...document.querySelectorAll('.hero__base > *')];

  if (pronto) {
    nome.estado.tinta = 1; nome.pinta();
    if (cue) gsap.set(cue, { opacity: 0.9 });
    return null;
  }
  gsap.set(fila, { visibility: 'visible' });
  gsap.set(copo, { yPercent: 115, rotate: -8 });
  // cada topping sale del centro del vaso
  for (const el of extras) {
    const cx = copo.offsetWidth / 2 - (el.offsetLeft + el.offsetWidth / 2);
    const cy = copo.offsetHeight * 0.35 - (el.offsetTop + el.offsetHeight / 2);
    gsap.set(el, { x: cx, y: cy, scale: 0.2, opacity: 0, rotate: gsap.utils.random(-60, 60) });
  }
  gsap.set(linhas, { yPercent: 115, opacity: 0 });
  gsap.set(extrasBase, { y: 16, opacity: 0 });

  const tl = gsap.timeline({ delay: 0.15 });
  tl.fromTo(nome.estado, { zoom: 1.25 }, { zoom: 1, duration: 1.9, ease: 'power2.out', onUpdate: nome.encaixa }, 0)
    .to(nome.estado, { tinta: 1, fase: 2.4, duration: 1.15, ease: 'power2.inOut', onUpdate: nome.pinta }, 0.8)
    .to(copo, { yPercent: 0, rotate: 0, duration: 0.85, ease: 'back.out(1.5)' }, 1.35)
    .to(extras, {
      x: 0, y: 0, scale: 1, opacity: 1, rotate: 0, duration: 0.7, ease: 'back.out(2.2)',
      stagger: { each: 0.055, from: 'random' },
    }, 1.75)
    .to(linhas, { yPercent: 0, duration: 0.7, ease: 'power4.out', stagger: 0.07 }, 1.6)
    // la línea solo se enciende cuando las mayúsculas llegan al borde (si no, el acento aparece solo antes)
    .to(linhas, { opacity: 1, duration: 0.2, ease: 'none', stagger: 0.07 }, 1.69)
    .to(extrasBase, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.06 }, 1.95)
  // la promesa aparece al último, cuando el vaso y los toppings ya llegaron (~2.6 s)
  if (cue) tl.to(cue, { opacity: 0.9, duration: 0.5, ease: 'power2.out' }, 2.6);
  return tl;
}
