/* Billboard, tiles and footer used by the Experience and Projects worlds */
import { h, icon } from './dom.js';
import { createBackdrop } from './backdrop.js';
import { openDetails } from './modal.js';
import { attachPreview, hidePreview, tileArt } from './preview.js';
import { still } from '../data/media.js';
import { BRAND, links } from '../data/site.js';

export function createBillboard(hero, actions) {
  const backdrop = createBackdrop(hero.clips);
  const step = (i) => ({ style: `--i:${i}` });
  const element = h('section', { class: 'billboard', 'data-section': 'home' },
    backdrop.element,
    h('div', { class: 'billboard__content' },
      h('p', { class: 'series', ...step(0) }, h('b', {}, 'A'), hero.eyebrow),
      h('h1', { class: 'billboard__title', ...step(1) }, hero.title),
      h('p', { class: 'billboard__headline', ...step(2) }, hero.headline),
      h('p', { class: 'billboard__text', ...step(3) }, hero.text),
      h('div', { class: 'billboard__actions', ...step(4) }, actions)),
    backdrop.toggle);
  return { element, destroy: backdrop.destroy };
}

export function createTile(item, { poster = false } = {}) {
  const button = h('button', { type: 'button', class: poster ? 'tile tile--poster' : 'tile', 'aria-label': `${item.title}. ${item.meta}`, 'data-id': item.id,
    onclick: () => { hidePreview(); openDetails(item); } },
    h('img', { src: still(item.clip), alt: '', loading: 'lazy' }),
    h('span', { class: 'tile__brand', 'aria-hidden': 'true' }, 'A'),
    item.tag && h('span', { class: 'tile__tag' }, item.tag),
    poster ? h('span', { class: 'tile__poster' }, tileArt(item), h('small', {}, item.tags.slice(0, 3).join(' · '))) : tileArt(item));
  attachPreview(button, item);
  return button;
}

export const createFooter = (go) => h('footer', { class: 'footer' },
  h('ul', {},
    h('li', {}, h('a', { href: links.github, target: '_blank', rel: 'noopener noreferrer' }, 'GitHub')),
    h('li', {}, h('a', { href: links.linkedin, target: '_blank', rel: 'noopener noreferrer' }, 'LinkedIn')),
    h('li', {}, h('a', { href: `mailto:${links.email}` }, 'Email')),
    h('li', {}, h('button', { type: 'button', onclick: () => go('gate') }, 'Back to profiles'))),
  h('p', {}, `© ${new Date().getFullYear()} ${BRAND}. Stock footage: Mixkit.`));

export const playButton = (label, onclick) => h('button', { type: 'button', class: 'btn btn--play', onclick }, icon('play'), label);
