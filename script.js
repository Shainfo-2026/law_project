// ================================================
//   AZB & Partners — Premium Law Firm Scripts
// ================================================

document.addEventListener('DOMContentLoaded', () => {

  // ===== DISCLAIMER MODAL =====
  createDisclaimerModal();

  // ===== HERO BG ANIMATION =====
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    setTimeout(() => heroBg.classList.add('loaded'), 100);
  }

  // ===== NAVBAR SCROLL BEHAVIOR =====
  const navbar = document.getElementById('navbar');
  const announcementBar = document.getElementById('announcementBar');

  function updateNavbar() {
    const offset = announcementBar && announcementBar.style.display !== 'none'
      ? announcementBar.offsetHeight
      : 0;
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      navbar.style.top = '0';
    } else {
      navbar.classList.remove('scrolled');
      navbar.style.top = offset + 'px';
    }
  }
  updateNavbar();
  window.addEventListener('scroll', updateNavbar, { passive: true });

  // ===== MOBILE NAV TOGGLE =====
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = navToggle.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      });
    });
  }

  // ===== SCROLL REVEAL ANIMATIONS =====
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, entry.target.dataset.delay || 0);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  // Add reveal class to elements
  const revealSelectors = [
    '.news-card', '.practice-card', '.resource-card',
    '.spotlight-main', '.spotlight-side',
    '.people-image-col', '.people-content-col',
    '.about-image-col', '.about-content-col',
    '.award-item', '.office', '.section-title',
    '.section-subtitle', '.stat', '.people-highlight'
  ];

  revealSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.dataset.delay = (i % 4) * 100;
    });
  });

  // Observe all
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ===== STAT COUNTER ANIMATION =====
  const stats = document.querySelectorAll('.stat-num, .highlight-num');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => statObserver.observe(stat));

  function animateCounter(el) {
    const text = el.textContent;
    const match = text.match(/^(\d+)([+]?)$/);
    if (!match) return;

    const end = parseInt(match[1]);
    const suffix = match[2] || '';
    const duration = 1800;
    const start = Date.now();

    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * end);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // ===== CONTACT FORM =====
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled = true;
      btn.style.opacity = '0.7';

      setTimeout(() => {
        contactForm.style.opacity = '0';
        contactForm.style.transform = 'translateY(-10px)';
        contactForm.style.transition = '0.4s ease';
        setTimeout(() => {
          contactForm.style.display = 'none';
          formSuccess.style.display = 'block';
          formSuccess.style.animation = 'heroFadeUp 0.5s ease both';
        }, 400);
      }, 1500);
    });
  }

  // ===== SMOOTH ANCHOR NAVIGATION =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ===== TICKER PAUSE ON HOVER =====
  const ticker = document.querySelector('.news-ticker');
  if (ticker) {
    ticker.addEventListener('mouseenter', () => {
      ticker.style.animationPlayState = 'paused';
    });
    ticker.addEventListener('mouseleave', () => {
      ticker.style.animationPlayState = 'running';
    });
  }
});

// ===== DISCLAIMER MODAL =====
function createDisclaimerModal() {
  // Check if already accepted
  if (sessionStorage.getItem('azb_disclaimer_accepted')) return;

  const overlay = document.createElement('div');
  overlay.id = 'disclaimerModal';
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 99999;
    background: rgba(10, 15, 30, 0.97);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    backdrop-filter: blur(8px);
    animation: modalFadeIn 0.5s ease;
  `;

  const style = document.createElement('style');
  style.textContent = `
    @keyframes modalFadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes modalSlideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
    #disclaimerModal .modal-box {
      background: #0f1a2e;
      border: 1px solid rgba(180, 130, 60, 0.3);
      max-width: 680px;
      width: 100%;
      padding: 56px 60px;
      text-align: center;
      animation: modalSlideUp 0.6s ease 0.2s both;
      position: relative;
    }
    #disclaimerModal .modal-logo {
      font-family: 'Playfair Display', serif;
      font-size: 36px;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 4px;
      letter-spacing: -0.02em;
    }
    #disclaimerModal .modal-logo span {
      font-family: 'Inter', sans-serif;
      font-size: 12px;
      color: rgba(255,255,255,0.45);
      display: block;
      letter-spacing: 0.1em;
      margin-top: 2px;
    }
    #disclaimerModal .modal-divider {
      width: 60px;
      height: 1px;
      background: rgba(180, 130, 60, 0.6);
      margin: 28px auto;
    }
    #disclaimerModal h2 {
      font-family: 'Playfair Display', serif;
      font-size: 22px;
      font-weight: 600;
      color: #ffffff;
      margin-bottom: 20px;
      letter-spacing: -0.01em;
    }
    #disclaimerModal p {
      font-family: 'Inter', sans-serif;
      font-size: 13px;
      color: rgba(255,255,255,0.55);
      line-height: 1.9;
      margin-bottom: 14px;
      text-align: left;
    }
    #disclaimerModal .copper-line {
      width: 100%;
      height: 1px;
      background: rgba(180, 130, 60, 0.2);
      margin: 28px 0;
    }
    #disclaimerModal .agree-btn {
      display: inline-block;
      padding: 14px 52px;
      border: 1px solid rgba(180, 130, 60, 0.7);
      background: transparent;
      color: rgba(180, 130, 60, 0.9);
      font-family: 'Inter', sans-serif;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-top: 8px;
    }
    #disclaimerModal .agree-btn:hover {
      background: rgba(180, 130, 60, 0.15);
      border-color: rgba(180, 130, 60, 1);
      color: #c9a050;
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(180, 130, 60, 0.2);
    }
    #disclaimerModal .decline-note {
      display: block;
      margin-top: 16px;
      font-family: 'Inter', sans-serif;
      font-size: 11px;
      color: rgba(255,255,255,0.25);
      letter-spacing: 0.05em;
    }
  `;
  document.head.appendChild(style);

  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-logo">
        AZB
        <span>& PARTNERS</span>
      </div>
      <div class="modal-divider"></div>
      <h2>Disclaimer & Confirmation</h2>
      <p>
        As per the rules of the Bar Council of India, lawyers and law firms are not permitted to solicit work or advertise in any manner. By agreeing to proceed, you acknowledge that you are seeking information of your own accord, and that there has been no solicitation, advertisement or inducement by AZB & Partners or its members.
      </p>
      <p>
        The content of this website is provided for informational purposes only and should not be treated as legal advice in respect of any matter. AZB & Partners expressly disclaims all liability in respect of the consequences of any action taken on the basis of the information provided.
      </p>
      <div class="copper-line"></div>
      <button class="agree-btn" id="disclaimerAgreeBtn">I Agree &amp; Proceed</button>
      <span class="decline-note">By proceeding, you confirm you have read and understood the disclaimer above.</span>
    </div>
  `;

  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  document.getElementById('disclaimerAgreeBtn').addEventListener('click', () => {
    sessionStorage.setItem('azb_disclaimer_accepted', 'true');
    overlay.style.transition = 'opacity 0.5s ease';
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.remove();
      document.body.style.overflow = '';
    }, 500);
  });
}
