/* A titled horizontal row with paging arrows and page markers */
import { h } from './dom.js';
import { hidePreview } from './preview.js';

export function createRow({ id, title, slides }) {
  const track = h('ul', { class: 'slider__track' }, slides.map((slide) => h('li', {}, slide)));
  const pages = h('div', { class: 'row__pages', 'aria-hidden': 'true' });
  const page = (direction) => track.scrollBy({ left: direction * track.clientWidth * 0.9, behavior: 'smooth' });
  const arrow = (direction) => h('button', {
    type: 'button', class: `slider__arrow slider__arrow--${direction < 0 ? 'prev' : 'next'}`,
    'aria-label': `${direction < 0 ? 'Previous' : 'Next'} in ${title}`, onclick: () => page(direction)
  }, direction < 0 ? '‹' : '›');
  const prev = arrow(-1);
  const next = arrow(1);

  function update() {
    const max = track.scrollWidth - track.clientWidth;
    prev.hidden = track.scrollLeft <= 4;
    next.hidden = track.scrollLeft >= max - 4;
    const count = max > 4 ? Math.ceil(track.scrollWidth / track.clientWidth) : 0;
    const active = count ? Math.round((track.scrollLeft / max) * (count - 1)) : 0;
    pages.replaceChildren(...Array.from({ length: count }, (_, i) => h('i', { class: i === active && 'is-on' })));
  }
  track.addEventListener('scroll', () => { hidePreview(); update(); }, { passive: true });
  new ResizeObserver(update).observe(track);

  return h('section', { class: 'row', 'data-section': id },
    h('div', { class: 'row__head' }, h('h2', { class: 'row__title' }, title), pages),
    h('div', { class: 'slider' }, prev, track, next));
}
