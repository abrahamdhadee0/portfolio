/* Top bar shared by the four worlds */
import { h } from './dom.js';
import { BRAND, PROFILES, card } from '../data/site.js';

export function createNav({ profile, sections = [], root, go }) {
  const close = () => { links.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); };
  const goTo = (id) => {
    close();
    const target = id === 'home' ? null : root.querySelector(`[data-section="${id}"]`);
    const top = target ? target.getBoundingClientRect().top + window.scrollY - 70 : 0;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const links = h('nav', { class: 'nav__links', 'aria-label': 'Sections' },
    sections.map(([id, label]) => h('button', { type: 'button', 'data-target': id, onclick: () => goTo(id) }, label)));

  const burger = h('button', {
    type: 'button', class: 'nav__burger', 'aria-expanded': 'false',
    onclick: () => burger.setAttribute('aria-expanded', String(links.classList.toggle('is-open')))
  }, 'Browse ▾');

  const menu = h('ul', { class: 'account__menu', hidden: true },
    Object.entries(PROFILES).filter(([key]) => key !== profile).map(([key, p]) =>
      h('li', {}, h('button', { type: 'button', onclick: () => go(key) }, h('img', { src: card(key), alt: '' }), p.name))),
    h('li', {}, h('button', { type: 'button', onclick: () => go('gate') }, 'All profiles')));

  const account = h('button', {
    type: 'button', class: 'account__button', 'aria-label': 'Switch profile', 'aria-expanded': 'false',
    onclick: () => { menu.hidden = !menu.hidden; account.setAttribute('aria-expanded', String(!menu.hidden)); }
  }, h('img', { src: card(profile), alt: '' }));

  const element = h('header', { class: 'nav' },
    h('button', { type: 'button', class: 'logo', 'aria-label': `${BRAND}, back to top`, onclick: () => goTo('home') }, BRAND),
    burger, links,
    h('button', { type: 'button', class: 'nav__home', onclick: () => go('gate') }, 'Profiles'),
    h('div', { class: 'account' }, account, menu));

  function onScroll() {
    element.classList.toggle('is-solid', window.scrollY > 10);
    let current = 'home';
    for (const [id] of sections) {
      const section = root.querySelector(`[data-section="${id}"]`);
      if (section && section.getBoundingClientRect().top <= 140) current = id;
    }
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections.at(-1)[0];
    links.querySelectorAll('button').forEach((b) => b.setAttribute('aria-current', String(b.dataset.target === current)));
  }
  const onOutside = (event) => {
    if (!event.target.closest?.('.account')) { menu.hidden = true; account.setAttribute('aria-expanded', 'false'); }
    if (!links.contains(event.target) && event.target !== burger) close();
  };
  const onKey = (event) => { if (event.key === 'Escape') { menu.hidden = true; close(); } };

  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('click', onOutside);
  document.addEventListener('keydown', onKey);
  requestAnimationFrame(onScroll);

  return {
    element, goTo,
    destroy() {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onOutside);
      document.removeEventListener('keydown', onKey);
    }
  };
}
