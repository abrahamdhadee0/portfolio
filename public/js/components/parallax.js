/* Footage drifts a little slower than the page. Returns a cleanup function. */
import { reducedMotion } from './dom.js';

export function parallax(root, selector = '[data-parallax]') {
  if (reducedMotion()) return () => {};
  let frame = 0;
  const update = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      root.querySelectorAll(selector).forEach((scene) => {
        const rect = scene.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.1;
        scene.firstElementChild.style.transform = `translate3d(0, ${offset}px, 0) scale(1.16)`;
      });
    });
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
  return () => window.removeEventListener('scroll', update);
}
