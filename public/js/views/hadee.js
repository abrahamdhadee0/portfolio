/* HADEE: a personal documentary built from real photos and clips */
import { h, icon, reducedMotion, revealOnScroll } from '../components/dom.js';
import { createNav } from '../components/nav.js';
import { openMedia } from '../components/modal.js';
import { createFooter, playButton } from '../components/catalogue.js';
import { parallax } from '../components/parallax.js';
import { heroPhotos, gallery, clips, intro, chapters } from '../data/hadee.js';

const words = (item) => (item.text ? h('p', {}, item.text) : h('p', { class: 'placeholder' }, item.prompt));

function slideshow() {
  const frames = heroPhotos.map((p, i) => h('img', { src: p.src, alt: '', style: `object-position:${p.focus}`, class: i ? '' : 'is-on', loading: i ? 'lazy' : 'eager' }));
  const element = h('div', { class: 'slideshow', 'aria-hidden': 'true' }, frames);
  let index = 0;
  let timer = 0;
  const next = () => {
    frames[index].classList.remove('is-on');
    index = (index + 1) % frames.length;
    frames[index].loading = 'eager';
    frames[index].classList.add('is-on');
  };
  const toggle = h('button', { type: 'button', class: 'round backdrop-toggle', 'aria-label': 'Pause slideshow', onclick: () => {
    const paused = element.classList.toggle('is-paused');
    clearInterval(timer);
    if (!paused) timer = setInterval(next, 6500);
    toggle.replaceChildren(icon(paused ? 'play' : 'pause'));
    toggle.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
  } }, icon('pause'));
  if (!reducedMotion()) timer = setInterval(next, 6500);
  return { element, toggle: reducedMotion() ? null : toggle, destroy: () => clearInterval(timer) };
}

const frame = (photo, open) => h('button', { type: 'button', class: photo.w > photo.h ? 'shot shot--wide' : 'shot', onclick: open, 'aria-label': `View photo: ${photo.alt}`, style: `aspect-ratio:${photo.w}/${photo.h}` },
  h('img', { src: photo.small, srcset: `${photo.small} 900w, ${photo.src} 2000w`, sizes: '(max-width: 700px) 100vw, 45vw', alt: photo.alt, width: photo.w, height: photo.h, loading: 'lazy' }));

export function hadeeView({ go }) {
  const root = h('div', { class: 'view view--hadee' });
  const nav = createNav({ profile: 'hadee', root, go, sections: [['home', 'Home'], ['intro', 'About me'], ['story', 'Story'], ['gallery', 'Photos'], ['clips', 'Home videos']] });
  const show = slideshow();

  const opening = h('section', { class: 'opening', 'data-section': 'home', 'data-parallax': true },
    show.element,
    h('div', { class: 'opening__content' },
      h('p', { class: 'opening__eyebrow' }, intro.line),
      h('h1', {}, intro.title),
      playButton('Begin the story', () => nav.goTo('intro'))),
    show.toggle);

  const about = h('section', { class: 'intro reveal', 'data-section': 'intro' }, h('h2', {}, 'Who I am'), words(intro));

  const story = h('section', { 'data-section': 'story' }, chapters.map((c, i) =>
    h('article', { class: `chapter reveal${c.photo ? '' : ' chapter--empty'}` },
      h('div', { class: 'chapter__text' }, h('p', { class: 'chapter__number' }, `Chapter ${i + 1}`), h('h2', {}, c.title), words(c)),
      c.photo
        ? frame(c.photo, () => openMedia(gallery, gallery.indexOf(c.photo)))
        : h('div', { class: 'slot' }, h('span', {}, 'Your photo goes here')))));

  const grid = h('section', { class: 'gallery', 'data-section': 'gallery' }, h('h2', {}, 'Photographs'),
    h('div', { class: 'gallery__grid' }, gallery.map((p, i) => h('div', { class: 'reveal' }, frame(p, () => openMedia(gallery, i))))));

  const players = clips.map((c) => h('video', { src: c.src, poster: c.poster, muted: true, loop: true, playsinline: true, preload: 'none' }));
  players.forEach((v) => { v.muted = true; });
  const videos = h('section', { class: 'reels', 'data-section': 'clips' }, h('h2', {}, 'Home videos'),
    h('div', { class: 'reels__list' }, clips.map((c, i) =>
      h('button', { type: 'button', class: 'reel reveal', style: `aspect-ratio:${c.w}/${c.h}`, onclick: () => openMedia(clips, i), 'aria-label': `Play with sound: ${c.title}` },
        players[i], h('span', {}, icon('play'), c.title)))));

  const watcher = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting && !reducedMotion()) e.target.play().catch(() => {});
    else e.target.pause();
  }), { threshold: 0.4 });

  root.append(nav.element, opening, about, story, grid, videos, createFooter(go));

  let stopReveal = () => {};
  let stopParallax = () => {};
  return {
    element: root,
    title: 'ABRAHAM | Explore My World',
    mounted() { stopReveal = revealOnScroll(root); stopParallax = parallax(root); players.forEach((v) => watcher.observe(v)); },
    destroy() {
      stopReveal(); stopParallax(); watcher.disconnect(); nav.destroy(); show.destroy();
      players.forEach((v) => { v.pause(); v.removeAttribute('src'); v.load(); });
    }
  };
}
