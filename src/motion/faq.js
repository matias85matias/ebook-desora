export function faq() {
  const items = document.querySelectorAll('.faq__item');
  if (!items.length) return;

  items.forEach((item) => {
    const btn = item.querySelector('.faq__pregunta');
    const body = item.querySelector('.faq__cuerpo');

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('abierto');

      // close all
      items.forEach((i) => {
        i.classList.remove('abierto');
        i.querySelector('.faq__pregunta').setAttribute('aria-expanded', 'false');
        i.querySelector('.faq__cuerpo').style.maxHeight = '';
      });

      // open this one if it was closed
      if (!isOpen) {
        item.classList.add('abierto');
        btn.setAttribute('aria-expanded', 'true');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
}
