/* Tiny element builder. Text always goes in as text, never as HTML. */
export function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'class') node.className = value;
    else if (key === 'style') node.style.cssText = value;
    else node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}

const ICONS = {
  play: '<path fill="currentColor" d="M7 4l13 8-13 8z"/>',
  pause: '<path fill="currentColor" d="M7 4h4v16H7zM13 4h4v16h-4z"/>',
  down: '<path fill="none" stroke="currentColor" stroke-width="2.4" d="M5 9l7 7 7-7"/>',
  close: '<path fill="none" stroke="currentColor" stroke-width="2.2" d="M5 5l14 14M19 5L5 19"/>',
  download: '<path fill="none" stroke="currentColor" stroke-width="2.2" d="M12 4v11m-5-5l5 5 5-5M5 20h14"/>',
  info: '<path fill="none" stroke="currentColor" stroke-width="2" d="M12 3a9 9 0 100 18 9 9 0 000-18zm0 8v6m0-10v1"/>'
};

export function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = ICONS[name];
  return svg;
}

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Fade elements in as they enter the screen; returns a cleanup function */
export function revealOnScroll(root) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  root.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}
