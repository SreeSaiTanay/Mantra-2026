'use strict';


const gFilterBtns = document.querySelectorAll('[data-gfilter]');
const galleryItems= document.querySelectorAll('.gallery-item[data-gcat]');

gFilterBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    gFilterBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const filter = this.dataset.gfilter;

    galleryItems.forEach((item, i) => {
      const cat = item.dataset.gcat;
      const show = filter === 'all' || cat === filter;

      if (show) {
        item.style.display = '';
        item.style.animationDelay = (i * 0.05) + 's';
        item.style.animation = 'fadeUp 0.4s ease both';
      } else {
        item.style.display = 'none';
      }
    });
  });
});



const lightbox        = document.getElementById('lightbox');
const lightboxImg     = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose   = document.getElementById('lightboxClose');
const lightboxPrev    = document.getElementById('lightboxPrev');
const lightboxNext    = document.getElementById('lightboxNext');

if (!lightbox) { /* Not on gallery page */ }
else {

  let currentLightboxIndex = 0;
  // Only consider currently visible items
  function getVisibleItems() {
    return Array.from(galleryItems).filter(item => item.style.display !== 'none');
  }

  function openLightbox(index) {
    const visible = getVisibleItems();
    if (visible.length === 0) return;

    currentLightboxIndex = Math.max(0, Math.min(index, visible.length - 1));

    const item    = visible[currentLightboxIndex];
    const img     = item.querySelector('img');
    const caption = item.dataset.caption || '';

    lightboxImg.src = img.src.replace('w=500', 'w=1200');
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = caption;

    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';

    updateNavButtons(visible.length);
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function prevLightbox() {
    const visible = getVisibleItems();
    currentLightboxIndex = currentLightboxIndex <= 0
      ? visible.length - 1
      : currentLightboxIndex - 1;
    openLightbox(currentLightboxIndex);
  }

  function nextLightbox() {
    const visible = getVisibleItems();
    currentLightboxIndex = currentLightboxIndex >= visible.length - 1
      ? 0
      : currentLightboxIndex + 1;
    openLightbox(currentLightboxIndex);
  }

  function updateNavButtons(total) {
    lightboxPrev.style.display = total > 1 ? '' : 'none';
    lightboxNext.style.display = total > 1 ? '' : 'none';
  }

  // Attach click to each gallery item
  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => {
      const visible = getVisibleItems();
      const visibleIdx = visible.indexOf(item);
      openLightbox(visibleIdx >= 0 ? visibleIdx : i);
    });

    // Keyboard accessibility
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const visible = getVisibleItems();
        const visibleIdx = visible.indexOf(item);
        openLightbox(visibleIdx >= 0 ? visibleIdx : i);
      }
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', prevLightbox);
  lightboxNext?.addEventListener('click', nextLightbox);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   prevLightbox();
    if (e.key === 'ArrowRight')  nextLightbox();
  });

  // Close on backdrop click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Touch swipe support for lightbox
  let lbTouchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    lbTouchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    const diff = lbTouchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextLightbox() : prevLightbox();
    }
  });
}
