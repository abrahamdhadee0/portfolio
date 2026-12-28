/* LEADERSHIP & GOALS: full-screen acts on a timeline, then the road ahead */
import { h, revealOnScroll } from '../components/dom.js';
import { createBackdrop } from '../components/backdrop.js';
import { createNav } from '../components/nav.js';
import { createFooter, playButton } from '../components/catalogue.js';
import { parallax } from '../components/parallax.js';
import { hero, acts, road, companies } from '../data/leadership.js';

const logoCloud = () => h('ul', { class: 'logos', 'aria-label': 'Companies' }, companies.map((c, i) =>
  h('li', { style: `--i:${i}` }, c.logo ? h('img', { src: `assets/logos/${c.logo}`, alt: c.name }) : h('span', {}, c.name))));

export function leadershipView({ go }) {
  const root = h('div', { class: 'view view--leadership' });
  const nav = createNav({ profile: 'leadership', root, go, sections: [['home', 'Home'], ['timeline', 'Leadership'], ['goals', 'Goals']] });
  const backdrops = [createBackdrop(hero.clips)];

  const opening = h('section', { class: 'opening', 'data-section': 'home', 'data-parallax': true },
    backdrops[0].element,
    h('div', { class: 'opening__content' },
      h('p', { class: 'opening__eyebrow' }, 'Beyond technology'),
      h('h1', {}, hero.title),
      h('p', { class: 'opening__text' }, hero.text),
      playButton('Start the timeline', () => nav.goTo('timeline'))),
    backdrops[0].toggle);

  const timeline = h('ol', { class: 'saga', 'data-section': 'timeline' }, acts.map((act) => {
    const backdrop = createBackdrop([act.clip]);
    backdrops.push(backdrop);
    return h('li', { class: 'act' },
      h('div', { class: 'act__scene', 'data-parallax': true }, backdrop.element, backdrop.toggle),
      h('div', { class: 'act__text reveal' }, h('p', {}, act.act), h('h2', {}, act.title), h('p', {}, act.text), act.logos && logoCloud()));
  }));

  const ahead = h('section', { class: 'road reveal', 'data-section': 'goals' },
    h('h2', {}, 'The road ahead'),
    h('p', {}, road));

  root.append(nav.element, opening, timeline, ahead, createFooter(go));

  let stopReveal = () => {};
  let stopParallax = () => {};
  return {
    element: root,
    title: 'ABRAHAM | Explore My World',
    mounted() { stopReveal = revealOnScroll(root); stopParallax = parallax(root); },
    destroy() { stopReveal(); stopParallax(); nav.destroy(); backdrops.forEach((b) => b.destroy()); }
  };
}
