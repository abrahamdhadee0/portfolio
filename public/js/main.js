/* Screen router: profile selection <-> the four worlds */
import { h, reducedMotion } from './components/dom.js';
import { closeModal } from './components/modal.js';
import { createBackdrop } from './components/backdrop.js';
import { PROFILES, card } from './data/site.js';
import { hadeeView } from './views/hadee.js';
import { experienceView } from './views/experience.js';
import { projectsView } from './views/projects.js';
import { leadershipView } from './views/leadership.js';

const VIEWS = { hadee: hadeeView, experience: experienceView, projects: projectsView, leadership: leadershipView };
const TITLE = 'ABRAHAM | Explore My World';
const gate = document.getElementById('gate');
const stage = document.getElementById('stage');
const list = document.getElementById('profiles');
let active = null;
let pending = 0;

/* Looping animation behind profile selection. It pauses itself while the gate is hidden,
   and stays a still picture for reduced-motion or data-saver visitors. */
const scene = createBackdrop(['assets/gate/background.mp4']);
scene.element.classList.add('gate__scene');
gate.prepend(scene.element);
if (scene.toggle) gate.append(scene.toggle);

function show(name) {
  closeModal();
  active?.destroy();
  active = null;
  stage.replaceChildren();
  window.scrollTo(0, 0);

  const factory = VIEWS[name];
  gate.hidden = Boolean(factory);
  document.title = TITLE;
  if (!factory) return;
  active = factory({ go });
  document.title = active.title;
  stage.append(active.element);
  stage.focus({ preventScroll: true });
  active.mounted();
}

/* Profile-switch transition: the chosen card flies to the centre, then the world loads */
function transition(name, from) {
  if (reducedMotion()) return show(name);
  const rect = from?.getBoundingClientRect();
  const avatar = h('img', { class: 'switcher__avatar', src: card(name), alt: '' });
  const place = (left, top, size) => Object.assign(avatar.style, { left: `${left}px`, top: `${top}px`, width: `${size}px`, height: `${size}px` });
  const centre = () => place(window.innerWidth / 2 - 70, window.innerHeight / 2 - 70, 140);
  if (rect?.width) place(rect.left, rect.top, rect.width); else centre();

  const overlay = h('div', { class: 'switcher', 'aria-hidden': 'true' }, avatar, h('span', { class: 'switcher__ring' }));
  document.body.append(overlay);
  void avatar.offsetWidth;
  centre();

  clearTimeout(pending);
  pending = setTimeout(() => {
    show(name);
    overlay.classList.add('is-done');
    setTimeout(() => overlay.remove(), 550);
  }, 1100);
}

function go(name, from) {
  closeModal();
  history.pushState({ view: name }, '');
  if (name === 'gate') show('gate');
  else transition(name, from);
}

list.append(...Object.entries(PROFILES).map(([key, p]) => {
  const image = h('img', { src: card(key), alt: '', width: 480, height: 480 });
  return h('li', {}, h('button', { type: 'button', class: `profile profile--${key}`, 'data-profile': key, onclick: () => {
    if (!document.querySelector('.switcher:not(.is-done)')) go(key, image);   // ignore while switching
  } },
    h('span', { class: 'profile__avatar' }, image),
    h('span', { class: 'profile__name' }, p.name),
    h('span', { class: 'profile__tagline' }, p.tagline)));
}));

window.addEventListener('popstate', (event) => {
  clearTimeout(pending);
  document.querySelector('.switcher')?.remove();
  show(event.state?.view ?? 'gate');
});

// A fresh visit or reload always starts at profile selection
history.replaceState({ view: 'gate' }, '');
show('gate');
