/* ============================================
   assets/js/components/Hero.js
   3D Multi-layer Hero Component
   ============================================ */

import { IMAGES } from '../utils/data.js';

export class Hero {
  constructor(data = {}) {
    this.title    = data.title    || 'Reliable.<br><em>Practical.</em><br>Full-Service.';
    this.eyebrow  = data.eyebrow  || 'Est. 2001 &middot; India\'s Premier Law Firm';
    this.subtitle = data.subtitle || 'AZB &amp; Partners offers unmatched legal expertise across India — providing clarity, strength, and an in-depth understanding of legal, regulatory and commercial environments.';
    this.stats    = data.stats    || [];
    this.cta      = data.cta      || [
      { label: 'Explore Practice Areas', href: 'pages/practice-areas.html', style: 'btn-primary' },
      { label: 'Meet Our People',        href: 'pages/people.html',         style: 'btn-outline'  },
    ];
  }

  _renderStats() {
    if (!this.stats.length) return '';
    const items = this.stats.map((s, i) => {
      const divider = i < this.stats.length - 1 ? '<div class="stat-divider"></div>' : '';
      return `
        <div class="stat">
          <span class="stat-num">${s.num}</span>
          <span class="stat-label">${s.label}</span>
        </div>
        ${divider}
      `;
    }).join('');
    return `<div class="hero-stats">${items}</div>`;
  }

  _renderCta() {
    return this.cta.map(c => `
      <a href="${c.href}" class="btn ${c.style}">${c.label}</a>
    `).join('');
  }

  render() {
    const bgUrl = IMAGES.hero;
    return `
      <section class="hero" id="hero">
        <!-- Parallax Background Layer -->
        <div class="hero-bg" id="heroBg" data-parallax-speed="0.35" style="background-image: url('${bgUrl}')"></div>
        <div class="hero-overlay"></div>

        <!-- 3D Geometric Floating Shapes -->
        <div class="hero-3d-shape-1" data-parallax-speed="-0.15"></div>
        <div class="hero-3d-shape-2" data-parallax-speed="0.25"></div>

        <!-- Floating Glassmorphism Badge -->
        <div class="hero-glass-badge" data-parallax-speed="-0.08">
          <div class="badge-icon">🏛️</div>
          <div>
            <div class="badge-title">Band 1 Ranked Firm</div>
            <div class="badge-sub">Chambers &amp; Partners 2026</div>
          </div>
        </div>

        <!-- Foreground Content Layer -->
        <div class="hero-content" data-parallax-speed="0.05">
          <p class="hero-eyebrow">${this.eyebrow}</p>
          <h1 class="hero-title">${this.title}</h1>
          <p class="hero-subtitle">${this.subtitle}</p>

          <div class="hero-cta">
            ${this._renderCta()}
          </div>

          ${this._renderStats()}
        </div>

        <div class="hero-scroll" id="heroScroll">
          <span>Scroll</span>
          <div class="scroll-line"></div>
        </div>
      </section>
    `;
  }

  init() {
    // Loaded state
    const bg = document.getElementById('heroBg');
    if (bg) requestAnimationFrame(() => bg.classList.add('loaded'));

    // Scroll indicator
    const scroll = document.getElementById('heroScroll');
    if (scroll) {
      scroll.addEventListener('click', () => {
        window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' });
      });
    }
  }
}
