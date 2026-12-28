/* The pop-out preview shown when the pointer rests on a tile */
import { h, icon, reducedMotion } from './dom.js';
import { openDetails } from './modal.js';
import { video, still } from '../data/media.js';

const DELAY = 380;
let timer = 0;
let current = null;

export function hidePreview() {
  clearTimeout(timer);
  if (!current) return;
  current.querySelector('video')?.removeAttribute('src');
  current.remove();
  current = null;
}

export const tileArt = (item) => h('span', { class: `tile__art art--${item.art}` }, item.title);

function show(tile, item) {
  hidePreview();
  const rect = tile.getBoundingClientRect();
  const width = Math.max(rect.width * 1.4, 300);
  const open = () => { hidePreview(); openDetails(item); };

  const media = h('div', { class: 'preview__media', onclick: open },
    reducedMotion()
      ? h('img', { src: still(item.clip), alt: '' })
      : h('video', { src: video(item.clip), poster: still(item.clip), muted: true, loop: true, playsinline: true, autoplay: true }),
    tileArt(item));
  const player = media.querySelector('video');
  if (player) player.muted = true;

  const primary = item.repo
    ? h('a', { class: 'round round--solid', href: item.repo, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `Open ${item.title} on GitHub`, title: 'View on GitHub' }, icon('play'))
    : h('button', { type: 'button', class: 'round round--solid', 'aria-label': `Open ${item.title}`, title: 'Open', onclick: open }, icon('play'));

  current = h('div', { class: 'preview', style: `width:${width}px`, onmouseleave: hidePreview },
    media,
    h('div', { class: 'preview__body' },
      h('div', { class: 'preview__actions' }, primary,
        h('button', { type: 'button', class: 'round', 'aria-label': 'More info', title: 'More info', onclick: open }, icon('down'))),
      h('p', { class: 'preview__meta' }, item.meta),
      h('p', { class: 'preview__summary' }, item.summary),
      h('ul', { class: 'preview__tags' }, item.tags.slice(0, 4).map((t) => h('li', {}, t)))));

  document.getElementById('stage').append(current);
  player?.play().catch(() => {});

  const left = Math.min(Math.max(rect.left + rect.width / 2 - width / 2, 10), document.documentElement.clientWidth - width - 10);
  const top = rect.top + rect.height / 2 - current.offsetHeight / 2;
  current.style.left = `${left + window.scrollX}px`;
  current.style.top = `${Math.max(top, 70) + window.scrollY}px`;
}

export function attachPreview(tile, item) {
  tile.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(timer);
    timer = setTimeout(() => show(tile, item), DELAY);
  });
  tile.addEventListener('pointerleave', (event) => {
    // moving onto the preview that covers this tile is not "leaving"
    if (!current?.contains(event.relatedTarget)) clearTimeout(timer);
  });
}
