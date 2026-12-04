// Lenis y ScrollTrigger en el mismo reloj (el del GSAP). En táctil el scroll es el nativo (el filtro devuelve true: cancelar
// el touchend mataría el clic de todos los botones en el celular).
// Tope: el destino de la rueda nunca queda más de TETO pantallas delante de la página, para que un gesto violento no atraviese
// la transición y el manifiesto de una vez. Nada de paradas: el gesto nunca se traga, solo se frena.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { REDUZIDO } from './ease.js';

gsap.registerPlugin(ScrollTrigger);

const TETO = 1.6;

export function criarScroll() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (REDUZIDO) return null;
  const lenis = new Lenis({ lerp: 0.12, smoothWheel: true, syncTouch: false, anchors: { offset: -20 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  lenis.options.virtualScroll = (data) => {
    const { deltaY, event } = data;
    if (event.type.includes('touch') || event.ctrlKey || !deltaY) return true;
    const alvo = lenis.targetScroll;
    const dir = Math.sign(deltaY);
    const lim = lenis.animatedScroll + dir * TETO * innerHeight;
    const novo = dir > 0 ? Math.max(alvo, Math.min(alvo + deltaY, lim)) : Math.min(alvo, Math.max(alvo + deltaY, lim));
    data.deltaY = novo - alvo;
    if (Math.abs(data.deltaY) < 0.5) {
      if (event.cancelable) event.preventDefault();
      return false;
    }
    return true;
  };
  return lenis;
}
