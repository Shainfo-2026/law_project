/* ============================================
   assets/js/pages/PracticePage.js
   ============================================ */

import { Navbar } from '../components/Navbar.js';
import { Footer } from '../components/Footer.js';
import { FIRM_DATA } from '../utils/data.js';

export class PracticePage {
  mount(container) {
    const navbar = new Navbar('practice');
    const footer = new Footer('practice');

    const sectors = [
      'Aviation & Aerospace', 'Banking & Financial Institutions', 'Defense & Security',
      'E-Commerce & Digital Economy', 'Energy & Renewable Infrastructure', 'Healthcare & Life Sciences',
      'Insurance & Reinsurance', 'Manufacturing & Heavy Industry', 'Real Estate & Infrastructure',
      'Technology, Media & Telecommunications', 'Automotive & Mobility'
    ];

    container.innerHTML = `
      ${navbar.render()}
      <main class="page-content" style="padding-top: 80px;">
        <section class="page-hero" style="background: var(--navy-deep); padding: 70px 0; border-bottom: 1px solid rgba(184, 131, 42, 0.25);">
          <div class="container">
            <div class="section-tag">Legal Specializations</div>
            <h1 style="font-family: var(--font-classic); font-size: 3.2rem; color: var(--white); margin-top: 10px;">Practice Areas &amp; Sectors</h1>
            <p style="font-size: 1.1rem; color: rgba(255,255,255,0.75); max-width: 650px; margin-top: 14px; line-height: 1.8;">
              Offering deep domain knowledge and integrated legal strategy across 18 core practice disciplines.
            </p>
          </div>
        </section>

        <section class="section section--cream">
          <div class="container">
            <div class="section-header">
              <div class="section-tag">Core Disciplines</div>
              <h2 class="section-title">All 18 Practice Areas</h2>
            </div>
            <div class="practice-cards-responsive-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;">
              ${FIRM_DATA.practiceAreas.map(area => `
                <div class="tilt-3d" id="${area.id}" style="background: var(--white); padding: 28px 24px; border-radius: 4px; border-top: 3px solid var(--copper); box-shadow: 0 10px 30px rgba(0,0,0,0.05); position: relative;">
                  <div style="font-size: 1.8rem; margin-bottom: 12px; position: relative; z-index: 2;">${area.icon}</div>
                  <h3 style="font-family: var(--font-serif); font-size: 1.1rem; color: var(--navy); margin-bottom: 8px; position: relative; z-index: 2;">${area.title}</h3>
                  <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.7; position: relative; z-index: 2;">${area.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <section class="section section--navy" style="background: var(--navy-deep) !important;">
          <div class="container">
            <div class="section-header">
              <div class="section-tag" style="color: var(--copper-light) !important;">Industry Focus</div>
              <h2 class="section-title" style="color: #ffffff !important;">Sectors We Serve</h2>
            </div>
            <div class="sectors-responsive-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px;">
              ${sectors.map(s => `
                <div class="sector-card" style="background: rgba(14, 41, 34, 0.95); padding: 20px 18px; border: 1px solid rgba(197, 155, 39, 0.35); color: #ffffff !important; font-size: 0.92rem; font-weight: 600; display: flex; align-items: center; gap: 12px; border-radius: 4px; position: relative; z-index: 2; box-shadow: 0 4px 14px rgba(0,0,0,0.3);">
                  <span style="color: var(--copper-light); font-size: 1.1rem;">✦</span> <span style="color: #ffffff !important;">${s}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      </main>
      ${footer.render()}
    `;

    navbar.init();
  }
}
