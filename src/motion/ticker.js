// Franjas que corren solas: repite las frases hasta que la mitad de la franja pase la pantalla más ancha probable y duplica
// el conjunto (la animación avanza -50%, así que las dos mitades tienen que ser iguales). La velocidad es en px/s.
// La comanda es más ancha que la pantalla (135vw, inclinada), por eso llena más.
export function tickers() {
  const FAIXAS = [['.ticker__fila', 70, 1.1], ['.faixa__fila', 120, 1.1], ['.comanda__fotos', 55, 1.5], ['.comanda__texto', 45, 1.5]];
  for (const [sel, vel, folga] of FAIXAS) {
    for (const fila of document.querySelectorAll(sel)) {
      const base = [...fila.children];
      const alvo = Math.max(innerWidth, screen.width || 0, 1920) * folga;
      let n = 0;
      while (fila.scrollWidth < alvo && n++ < 40) for (const el of base) fila.append(copia(el));
      const metade = fila.scrollWidth;
      for (const el of [...fila.children]) fila.append(copia(el));
      fila.style.animationDuration = `${(metade / vel).toFixed(1)}s`;
    }
  }
}

// Foto con loading="lazy" dentro de una franja que avanza por animación: Safari solo mira la posición del layout y no
// carga las que entran por la animación. Cuando la franja llega a una pantalla de distancia, todas empiezan a cargar.
export function fotosDasFaixas() {
  const io = new IntersectionObserver((vistas) => {
    for (const v of vistas) if (v.isIntersecting) {
      for (const img of v.target.querySelectorAll('img[loading="lazy"]')) img.loading = 'eager';
      io.unobserve(v.target);
    }
  }, { rootMargin: '100% 0px' });
  for (const f of document.querySelectorAll('.comanda__fotos')) io.observe(f);
}

// las copias son adorno: el lector de pantalla lee solo el conjunto original
function copia(el) {
  const c = el.cloneNode(true);
  c.setAttribute('aria-hidden', 'true');
  for (const img of c.querySelectorAll('img')) img.alt = '';
  return c;
}
