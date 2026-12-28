import { h, revealOnScroll } from '../components/dom.js';
import { createNav } from '../components/nav.js';
import { createRow } from '../components/slider.js';
import { openDetails } from '../components/modal.js';
import { hidePreview } from '../components/preview.js';
import { createBillboard, createTile, createFooter, playButton } from '../components/catalogue.js';
import { hero, rows, projects } from '../data/projects.js';

export function projectsView({ go }) {
  const root = h('div', { class: 'view view--projects' });
  const nav = createNav({ profile: 'projects', root, go, sections: [['home', 'Home'], ...rows.map((r) => [r.id, r.id === 'ai' ? 'AI' : r.id[0].toUpperCase() + r.id.slice(1)])] });
  const billboard = createBillboard(hero, [
    playButton('Browse the originals', () => nav.goTo('originals')),
    h('button', { type: 'button', class: 'btn btn--info', onclick: () => openDetails(projects[0]) }, 'About AMRUT AI')]);

  const list = rows.map((row) => {
    const element = createRow({ id: row.id, title: row.title, slides: row.items.map((item) => createTile(item, row)) });
    if (row.poster) element.classList.add('row--posters'); else element.classList.add('reveal');
    return element;
  });

  root.append(nav.element, billboard.element, h('div', { class: 'rows' }, list), createFooter(go));

  let stop = () => {};
  return {
    element: root,
    title: 'ABRAHAM | Explore My World',
    mounted() { stop = revealOnScroll(root); },
    destroy() { stop(); nav.destroy(); billboard.destroy(); hidePreview(); }
  };
}
