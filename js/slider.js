'use strict';

const track    = document.getElementById('testimonialsTrack');
const prevBtn  = document.getElementById('testimPrev');
const nextBtn  = document.getElementById('testimNext');
const dots     = document.querySelectorAll('.slider-dot');

if (!track) { /* Not on a page with testimonials — skip */ }
else {

  let currentSlide  = 0;
  let slidesPerView = getSlidesPerView();
  let totalSlides   = track.children.length;
  let autoInterval  = null;

  function getSlidesPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640)  return 2;
    return 1;
  }

  function getMaxSlide() {
    return Math.max(0, totalSlides - slidesPerView);
  }

  function goToSlide(index) {
    const max = getMaxSlide();
    currentSlide = Math.max(0, Math.min(index, max));

    // Calculate percentage
    const slideWidth = 100 / slidesPerView;
    track.style.transform = `translateX(-${currentSlide * slideWidth}%)`;

    // Update dots
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function nextSlide() {
    goToSlide(currentSlide >= getMaxSlide() ? 0 : currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide <= 0 ? getMaxSlide() : currentSlide - 1);
  }

  // Button events
  nextBtn?.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
  });

  prevBtn?.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
  });

  // Dot navigation
  dots.forEach(dot => {
    dot.addEventListener('click', function() {
      goToSlide(parseInt(this.dataset.index, 10));
      resetAutoplay();
    });
  });

  // Autoplay
  function startAutoplay() {
    autoInterval = setInterval(nextSlide, 4500);
  }

  function resetAutoplay() {
    clearInterval(autoInterval);
    startAutoplay();
  }

  // Touch / Swipe support
  let touchStartX = 0;
  let touchEndX   = 0;

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
      resetAutoplay();
    }
  });

  // Responsive recalc
  window.addEventListener('resize', () => {
    slidesPerView = getSlidesPerView();
    goToSlide(0);
  });

  // Initialize
  goToSlide(0);
  startAutoplay();

  // Pause on hover
  track.parentElement?.addEventListener('mouseenter', () => clearInterval(autoInterval));
  track.parentElement?.addEventListener('mouseleave', startAutoplay);
}
