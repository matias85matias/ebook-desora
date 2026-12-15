import { criarScroll } from './motion/smooth.js';
import { montarNome } from './motion/nome.js';
import { abertura } from './motion/abertura.js';
import { vivo } from './motion/vivo.js';
import { camadas } from './motion/camadas.js';
import { monta } from './motion/monta.js';
import { manifesto } from './motion/manifesto.js';
import { passagem } from './motion/passagem.js';
import { tickers, fotosDasFaixas } from './motion/ticker.js';
import { pichos } from './motion/picho.js';
import { secoes, nomeRodape } from './motion/secoes.js';
import { faq } from './motion/faq.js';
import { menu } from './motion/menu.js';
import { centraCopo } from './motion/copo.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const raiz = document.documentElement;
requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.add('assentou')));

// La fuente llega por @import dentro de la hoja: mientras la hoja de Google Fonts no llega, no existe @font-face, y
// fonts.load se resuelve al instante, vacío (en Safari la tinta se medía en la fuente de respaldo y el nombre se salía de la pantalla).
// Por eso repite hasta que la fuente cargue de verdad, con un tope de 2.5 s.
async function fonteDoNome() {
  const fim = performance.now() + 2500;
  while (performance.now() < fim) {
    const faces = await document.fonts.load('100px "Dela Gothic One"').catch(() => []);
    if (faces.length) return;
    await new Promise((r) => setTimeout(r, 60));
  }
}

async function iniciar() {
  window.__purpa = true;
  // la fuente del nombre tiene que estar cargada para medir la tinta de las letras
  await fonteDoNome();
  const pronto = !raiz.classList.contains('abertura-on');
  raiz.classList.remove('abertura-on');
  tickers();
  fotosDasFaixas();
  const lenis = criarScroll();
  nomeRodape();
  menu(lenis);
  const nome = montarNome();
  centraCopo();
  const tl = abertura(nome, { pronto });
  const depois = () => { vivo(); camadas(); monta(); };
  if (tl) tl.eventCallback('onComplete', depois); else depois();
  passagem();
  manifesto();
  pichos();
  secoes();
  faq();

  ScrollTrigger.create({
    trigger: '.hero', start: 'bottom 80px',
    onEnter: () => raiz.classList.add('passou-hero'), onLeaveBack: () => raiz.classList.remove('passou-hero'),
  });
}
iniciar();
