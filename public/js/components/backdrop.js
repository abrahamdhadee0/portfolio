/* Looping background footage: crossfades between clips, pauses off screen,
   and stays a still image for reduced-motion or data-saver visitors. */
import { h, icon, reducedMotion } from './dom.js';
import { video, still } from '../data/media.js';

const HOLD = 11000;

export function createBackdrop(sources) {
  const image = h('img', { class: 'backdrop__still', src: still(sources[0]), alt: '' });
  const element = h('div', { class: 'backdrop', 'aria-hidden': 'true' }, image);
  const allowed = !reducedMotion() && !navigator.connection?.saveData;

  let videos = [];
  let index = 0;
  let front = 0;
  let timer = 0;
  let visible = false;
  let paused = false;
  let destroyed = false;

  const playing = () => visible && !paused && !destroyed && !document.hidden;

  function load(player, source) {
    player.poster = still(source);
    player.src = video(source);
  }

  function play() {
    if (!playing()) return;
    videos[front].play().catch(() => { /* autoplay refused: the still stays */ });
    clearTimeout(timer);
    if (sources.length > 1) timer = setTimeout(advance, HOLD);
  }

  function stop() {
    clearTimeout(timer);
    videos.forEach((v) => v.pause());
  }

  function advance() {
    index = (index + 1) % sources.length;
    front = 1 - front;
    const next = videos[front];
    next.addEventListener('playing', () => {
      next.classList.add('is-on');
      videos[1 - front].classList.remove('is-on');
    }, { once: true });
    load(next, sources[index]);
    play();
  }

  let observer;
  if (allowed) {
    videos = [0, 1].map(() => {
      const v = h('video', { muted: true, loop: true, playsinline: true, autoplay: true, preload: 'auto', tabindex: '-1' });
      v.muted = true;
      return v;
    });
    element.append(...videos);
    videos[0].addEventListener('playing', () => videos[0].classList.add('is-on'), { once: true });
    let failures = 0;
    videos.forEach((v) => v.addEventListener('error', () => { if (!destroyed && v.getAttribute('src') && ++failures < sources.length) advance(); }));
    load(videos[0], sources[0]);
    observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play(); else stop();
    });
    observer.observe(element);
  }

  const onVisibility = () => (document.hidden ? stop() : play());
  document.addEventListener('visibilitychange', onVisibility);

  /* WCAG: moving backgrounds need a way to stop them */
  let toggle = null;
  if (allowed) {
    toggle = h('button', {
      type: 'button', class: 'round backdrop-toggle', 'aria-label': 'Pause background video',
      onclick: () => {
        paused = !paused;
        if (paused) stop(); else play();
        toggle.replaceChildren(icon(paused ? 'play' : 'pause'));
        toggle.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video');
      }
    }, icon('pause'));
  }

  function destroy() {
    destroyed = true;
    stop();
    observer?.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    videos.forEach((v) => { v.removeAttribute('src'); v.load(); });
  }

  return { element, toggle, destroy };
}
