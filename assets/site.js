document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const menu = document.querySelector('[data-menu-toggle]');
const nav = document.getElementById('primary-nav');
const mobile = matchMedia('(max-width: 760px)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

mobile.addEventListener('change', () => {
  if (mobile.matches && nav.contains(document.activeElement)) menu.focus();
  setMenu(false);
});

const announcement = document.querySelector('[data-announcement-toggle]');
announcement.addEventListener('click', () => {
  const paused = announcement.toggleAttribute('data-paused');
  announcement.setAttribute('aria-label', paused ? 'Play announcement animation' : 'Pause announcement animation');
});

document.documentElement.classList.add('js-ready');
