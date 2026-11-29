'use strict';

// Responsive navigation
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.site-nav');
menuToggle?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Full-size images, including CAD diagrams and project photos
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox?.querySelector('img');
const lightboxCaption = lightbox?.querySelector('.lightbox-caption');
const lightboxClose = lightbox?.querySelector('.lightbox-close');
let imageOpener = null;

for (const trigger of document.querySelectorAll('[data-lightbox]')) {
  trigger.addEventListener('click', () => {
    if (!lightbox || !lightboxImage || !lightboxCaption) return;
    imageOpener = trigger;
    lightboxImage.src = trigger.dataset.lightbox;
    lightboxImage.alt = trigger.querySelector('img')?.alt || 'Project image';
    lightboxCaption.textContent = trigger.dataset.caption || '';
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
    else lightbox.setAttribute('open', '');
  });
}
function closeLightbox() {
  if (!lightbox) return;
  if (typeof lightbox.close === 'function' && lightbox.open) lightbox.close();
  else lightbox.removeAttribute('open');
  if (lightboxImage) lightboxImage.src = '';
  imageOpener?.focus();
}
lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightbox?.addEventListener('close', () => {
  if (lightboxImage) lightboxImage.src = '';
  imageOpener?.focus();
});

// Active section in navigation
if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('.site-nav a')];
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        links.forEach((a) => a.classList.toggle('active', a.hash === `#${entry.target.id}`));
      }
    }
  }, { rootMargin: '-18% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section));
}
const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
