import { h, icon, revealOnScroll } from '../components/dom.js';
import { createNav } from '../components/nav.js';
import { createRow } from '../components/slider.js';
import { openDetails } from '../components/modal.js';
import { hidePreview } from '../components/preview.js';
import { createBillboard, createTile, createFooter, playButton } from '../components/catalogue.js';
import { still } from '../data/media.js';
import { links } from '../data/site.js';
import { hero, internships } from '../data/experience.js';

export function experienceView({ go }) {
  const root = h('div', { class: 'view view--experience' });
  const nav = createNav({ profile: 'experience', root, go, sections: [['home', 'Home'], ['episodes', 'Internships'], ['details', 'Details'], ['contact', 'Contact']] });
  const billboard = createBillboard(hero, [
    playButton('Watch the journey', () => nav.goTo('episodes')),
    h('a', { class: 'btn btn--info', href: links.resume, download: true }, icon('download'), 'Download Resume')]);

  const carousel = createRow({ id: 'episodes', title: 'Internships', slides: internships.map((item) => createTile(item)) });
  carousel.classList.add('row--feature');

  const episodes = h('section', { class: 'episodes', 'data-section': 'details' }, h('h2', {}, 'Episodes'),
    internships.map((item, i) => h('button', { type: 'button', class: 'episode reveal', onclick: () => openDetails(item) },
      h('b', {}, String(i + 1)),
      h('img', { src: still(item.clip), alt: '', loading: 'lazy' }),
      h('span', {}, h('strong', {}, item.meta), item.when && h('em', {}, item.when), h('span', {}, item.description),
        h('small', {}, item.tags.join(' · '))))));

  const contact = h('section', { class: 'contact reveal', 'data-section': 'contact' },
    h('h2', {}, "Let's work together"),
    h('p', {}, links.email),
    h('div', { class: 'contact__list' },
      h('a', { class: 'btn btn--red', href: `mailto:${links.email}` }, 'Email me'),
      h('a', { class: 'btn btn--info', href: links.linkedin, target: '_blank', rel: 'noopener noreferrer' }, 'LinkedIn'),
      h('a', { class: 'btn btn--info', href: links.github, target: '_blank', rel: 'noopener noreferrer' }, 'GitHub')));

  root.append(nav.element, billboard.element, h('div', { class: 'rows' }, carousel, episodes), contact, createFooter(go));

  let stop = () => {};
  return {
    element: root,
    title: 'ABRAHAM | Explore My World',
    mounted() { stop = revealOnScroll(root); },
    destroy() { stop(); nav.destroy(); billboard.destroy(); hidePreview(); }
  };
}
