/* ============================================
   assets/js/utils/animations.js
   3D Tilt & Multi-Layer Parallax Engine
   ============================================ */

/**
 * 3D Tilt Card Effect
 * Applies realistic 3D perspective tilt on mouse movement with subtle glare
 */
export function init3DTilt(selector = '.tilt-3d') {
  const cards = document.querySelectorAll(selector);

  cards.forEach(card => {
    // Wrap content if needed or set style
    card.style.transformStyle = 'preserve-3d';
    card.style.transition = 'transform 0.15s cubic-bezier(0.2, 0, 0.2, 1), box-shadow 0.3s ease';

    // Add glass reflection glare layer if not present
    let glare = card.querySelector('.glare-overlay');
    if (!glare) {
      glare = document.createElement('div');
      glare.className = 'glare-overlay';
      glare.style.cssText = `
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.15), transparent 70%);
        opacity: 0;
        transition: opacity 0.3s ease;
        border-radius: inherit;
        z-index: 1;
      `;
      card.style.position = 'relative';
      card.appendChild(glare);
    }

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within the element
      const y = e.clientY - rect.top;  // y position within the element

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -12; // Max 12deg tilt
      const rotateY = ((x - centerX) / centerX) * 12;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.03, 1.03, 1.03) translateZ(10px)`;
      
      // Update glare position
      const percentX = (x / rect.width) * 100;
      const percentY = (y / rect.height) * 100;
      glare.style.background = `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(212, 168, 75, 0.22), transparent 65%)`;
      glare.style.opacity = '1';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.6s ease';
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)';
      glare.style.opacity = '0';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease-out, box-shadow 0.2s ease';
    });
  });
}

/**
 * Multi-layer Parallax Scrolling Effect
 * Moves background, middle layer, and foreground text at different speeds
 */
export function initMultiLayerParallax() {
  const parallaxLayers = document.querySelectorAll('[data-parallax-speed]');
  if (!parallaxLayers.length) return;

  let ticking = false;

  const updateParallax = () => {
    const scrollTop = window.scrollY;

    parallaxLayers.forEach(layer => {
      const speed = parseFloat(layer.dataset.parallaxSpeed) || 0.2;
      const direction = layer.dataset.parallaxDirection === 'horizontal' ? 'X' : 'Y';
      const offset = scrollTop * speed;

      if (direction === 'X') {
        layer.style.transform = `translateX(${offset}px)`;
      } else {
        layer.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
    });

    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });
}

/**
 * 3D Scroll Reveal Engine with Staggered Delays
 */
export function init3DScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || '0', 10);
        setTimeout(() => {
          entry.target.classList.add('visible');
          entry.target.classList.add('visible-3d');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

  // Auto detect all cards, headers, sections and elements
  const elements = document.querySelectorAll(
    '.reveal, .reveal-3d, .section-header, .news-card, .practice-card, .resource-card, .award-card, .office-card, .person-card, .contact-form-wrap, .spotlight-left, .spotlight-right, .people-img-wrap, .people-content, .about-img-wrap, .about-body'
  );

  elements.forEach((el, i) => {
    if (!el.classList.contains('reveal') && !el.classList.contains('reveal-3d')) {
      el.classList.add('reveal-3d');
    }
    if (!el.dataset.delay) {
      el.dataset.delay = String((i % 4) * 90);
    }
    observer.observe(el);
  });
}

/**
 * Counter animation
 */
export function initCounters() {
  const targets = document.querySelectorAll('.stat-num, [data-count]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCount(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  targets.forEach(el => observer.observe(el));
}

function animateCount(el) {
  const raw = el.dataset.count || el.textContent;
  const suffix = raw.replace(/[0-9]/g, '').trim();
  const end = parseInt(raw.replace(/\D/g, ''), 10);
  if (isNaN(end)) return;

  const duration = 1800;
  const startTime = performance.now();

  const tick = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * end) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

/**
 * Ticker pause on hover
 */
export function initTicker(selector = '.news-ticker, .ticker-content') {
  const ticker = document.querySelector(selector);
  if (!ticker) return;
  ticker.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
  ticker.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
}
