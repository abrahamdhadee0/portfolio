/* Detail view and media lightbox (native <dialog>: focus trap and Escape come free) */
import { h, icon } from './dom.js';
import { createBackdrop } from './backdrop.js';

const dialog = document.getElementById('modal');
let backdrop = null;
let keys = null;

function cleanup() {
  backdrop?.destroy();
  backdrop = null;
  if (keys) dialog.removeEventListener('keydown', keys);
  keys = null;
  dialog.querySelectorAll('video').forEach((v) => { v.pause(); v.removeAttribute('src'); v.load(); });
  dialog.replaceChildren();
  dialog.classList.remove('modal--media');
  document.body.classList.remove('is-locked');
}

export function closeModal() {
  if (dialog.open) dialog.close();
  cleanup();
}

dialog.addEventListener('click', (event) => { if (event.target === dialog) closeModal(); });
dialog.addEventListener('close', () => { if (!dialog.open) cleanup(); });

function show(...content) {
  dialog.replaceChildren(...content);
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('is-locked');
}

const closeButton = () => h('button', { type: 'button', class: 'round modal__close', 'aria-label': 'Close', onclick: closeModal }, icon('close'));
const side = (label, value) => h('p', {}, h('span', {}, `${label}: `), value);
const link = (href, label, kind) => h('a', { class: `btn ${kind}`, href, target: '_blank', rel: 'noopener noreferrer' }, label);

function block({ title, items, images, placeholder }) {
  let body;
  if (items?.length) body = h('ul', {}, items.map((text, i) => h('li', {}, h('b', {}, String(i + 1)), text)));
  else if (images?.length) body = h('div', { class: 'shots' }, images.map((img) => h('img', { src: img.src, alt: img.alt || '', loading: 'lazy' })));
  else body = h('p', { class: 'modal__note' }, placeholder);
  return h('section', { class: 'modal__section' }, h('h3', {}, title), body);
}

export function openDetails(item) {
  closeModal();
  backdrop = createBackdrop([item.clip]);

  const actions = h('div', { class: 'modal__actions' },
    item.repo && link(item.repo, 'View on GitHub', 'btn--play'),
    item.demo && link(item.demo, 'Live demo', 'btn--info'),
    backdrop.toggle && Object.assign(backdrop.toggle, { className: 'round' }));

  show(
    closeButton(),
    h('div', { class: 'modal__hero' }, backdrop.element,
      h('div', { class: 'modal__headline' }, h('h2', { id: 'modalTitle' }, item.title), actions)),
    h('div', { class: 'modal__body' },
      h('div', {},
        item.meta && h('p', { class: 'modal__meta' }, item.meta),
        h('p', {}, item.description),
        item.repo === '' && h('p', { class: 'modal__note' }, 'No public source code link yet.')),
      h('div', { class: 'modal__side' },
        item.when && side('When', item.when),
        side('Technologies', item.tags.join(', '))),
      (item.sections || []).map(block))
  );
}

/* Photos and clips: arrows or arrow keys move through the set */
export function openMedia(list, start = 0) {
  closeModal();
  let index = start;
  const stage = h('div', { class: 'lightbox__stage' });
  const caption = h('h2', { id: 'modalTitle' });

  function draw() {
    const item = list[index];
    stage.querySelector('video')?.pause();
    const node = item.video || (item.src?.endsWith('.mp4'))
      ? h('video', { src: item.video || item.src, poster: item.poster || item.image, controls: true, autoplay: true, playsinline: true, loop: true })
      : h('img', { src: item.src || item.image, alt: item.alt || item.title || '' });
    stage.replaceChildren(node);
    caption.textContent = item.title || item.alt || '';
  }
  const move = (step) => { index = (index + step + list.length) % list.length; draw(); };
  const arrow = (step, label, glyph) => h('button', { type: 'button', class: `round lightbox__arrow lightbox__arrow--${step < 0 ? 'prev' : 'next'}`, 'aria-label': label, onclick: () => move(step) }, glyph);

  dialog.classList.add('modal--media');
  draw();
  show(closeButton(), stage, list.length > 1 ? arrow(-1, 'Previous', '‹') : '', list.length > 1 ? arrow(1, 'Next', '›') : '', caption);
  keys = (event) => {
    if (list.length < 2 || event.target.tagName === 'VIDEO') return;
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  };
  dialog.addEventListener('keydown', keys);
}
