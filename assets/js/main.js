// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Lightbox functionality for gallery items
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  if (lightbox && lightboxImg) {
    // Delegated so gallery items inserted later (e.g. lazy-loaded galleries) also open the lightbox.
    document.addEventListener('click', (e) => {
      const item = e.target.closest('[data-lightbox]');
      if (!item) return;
      e.preventDefault();
      const fullSrc = item.getAttribute('href') || item.querySelector('img')?.src;
      if (fullSrc) {
        lightboxImg.src = fullSrc;
        lightbox.classList.add('active');
      }
    });

    lightboxClose?.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
      }
    });
  }
});

