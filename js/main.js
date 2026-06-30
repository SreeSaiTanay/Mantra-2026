'use strict';


(function loadAuthScript() {
  if (typeof isLoggedIn !== 'undefined') return; // already loaded
  const s = document.createElement('script');
  s.src = 'js/auth.js';
  s.defer = false;
  document.head.appendChild(s);
})();


const navbar  = document.getElementById('navbar');
const SCROLL_THRESHOLD = 80;

function updateNavbar() {
  if (!navbar) return;
  if (window.scrollY > SCROLL_THRESHOLD) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar(); // run immediately on page load



const hamburger    = document.getElementById('hamburger');
const mobileMenu   = document.getElementById('mobileMenu');
const mobileOverlay= document.getElementById('mobileOverlay');
const mobileClose  = document.getElementById('mobileClose');

function openMobileMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.add('open');
  mobileOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  hamburger?.setAttribute('aria-expanded', 'true');
  hamburger?.classList.add('open');
}

function closeMobileMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.remove('open');
  mobileOverlay.classList.remove('open');
  document.body.style.overflow = '';
  hamburger?.setAttribute('aria-expanded', 'false');
  hamburger?.classList.remove('open');
}

hamburger?.addEventListener('click', openMobileMenu);
mobileClose?.addEventListener('click', closeMobileMenu);
mobileOverlay?.addEventListener('click', closeMobileMenu);

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMobileMenu();
});



const scrollBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
  if (!scrollBtn) return;
  if (window.scrollY > 300) {
    scrollBtn.classList.add('visible');
  } else {
    scrollBtn.classList.remove('visible');
  }
}, { passive: true });

scrollBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});



const revealElements = document.querySelectorAll(
  '.reveal, .reveal-left, .reveal-right'
);

if (revealElements.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(el => revealObserver.observe(el));
}



function animateCounter(el) {
  const target  = parseInt(el.dataset.target, 10);
  const suffix  = el.dataset.suffix || '';
  const duration= 2000; // ms
  const start   = Date.now();

  function tick() {
    const elapsed  = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = Math.floor(eased * target);
    el.textContent = current.toLocaleString('en-IN') + suffix;

    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

const counterEls = document.querySelectorAll('[data-target]');

if (counterEls.length) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counterEls.forEach(el => counterObserver.observe(el));
}



const newsletterForm = document.getElementById('newsletterForm');
const newsletterEmail = document.getElementById('newsletter-email');

newsletterForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = newsletterEmail?.value.trim();
  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !emailReg.test(email)) {
    newsletterEmail.style.borderBottomColor = '#e74c3c';
    newsletterEmail.placeholder = 'Please enter a valid email!';
    return;
  }

  // Success state
  const submitBtn = newsletterForm.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.textContent = '✓ Subscribed!';
    submitBtn.style.background = '#22c55e';
    submitBtn.disabled = true;
  }

  newsletterEmail.value = '';
  newsletterEmail.placeholder = 'You\'re subscribed!';
  newsletterEmail.style.borderBottomColor = '#22c55e';
});



(function setActiveLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
})();



(function setMinDates() {
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(input => {
    input.min = today;
  });
})();



document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', function() {
    const isOpen    = this.getAttribute('aria-expanded') === 'true';
    const answerId  = this.getAttribute('aria-controls');
    const answer    = document.getElementById(answerId);
    const icon      = this.querySelector('.fas');

    // Close all
    document.querySelectorAll('.faq-question').forEach(otherBtn => {
      const otherId  = otherBtn.getAttribute('aria-controls');
      const otherAns = document.getElementById(otherId);
      const otherIcon= otherBtn.querySelector('.fas');
      otherBtn.setAttribute('aria-expanded', 'false');
      if (otherAns) otherAns.style.maxHeight = '0';
      if (otherIcon) {
        otherIcon.style.transform = 'rotate(0deg)';
        otherIcon.classList.replace('fa-minus', 'fa-plus');
      }
    });

    // Toggle this
    if (!isOpen) {
      this.setAttribute('aria-expanded', 'true');
      if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
      if (icon) {
        icon.style.transform = 'rotate(45deg)';
        icon.classList.replace('fa-plus', 'fa-minus');
      }
    }
  });
});
