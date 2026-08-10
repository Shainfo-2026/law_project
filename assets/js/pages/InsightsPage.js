/* ============================================
   assets/js/pages/InsightsPage.js
   ============================================ */

import { Navbar } from '../components/Navbar.js';
import { Footer } from '../components/Footer.js';
import { FIRM_DATA } from '../utils/data.js';

export class InsightsPage {
  mount(container) {
    const navbar = new Navbar('insights');
    const footer = new Footer('insights');

    container.innerHTML = `
      ${navbar.render()}
      <main class="page-content" style="padding-top: 80px;">
        <section class="page-hero" style="background: var(--navy-deep); padding: 80px 0; border-bottom: 1px solid rgba(184, 131, 42, 0.2);">
          <div class="container">
            <div class="section-tag">Thought Leadership</div>
            <h1 style="font-family: var(--font-classic); font-size: 3.5rem; color: var(--white); margin-top: 10px;">Insights &amp; Publications</h1>
            <p style="font-size: 1.1rem; color: rgba(255,255,255,0.7); max-width: 650px; margin-top: 14px; line-height: 1.8;">
              In-depth legal analysis, regulatory updates, and expert commentary on India's evolving legal framework.
            </p>
          </div>
        </section>

        <section class="section section--cream">
          <div class="container">
            <!-- Featured -->
            <div class="tilt-3d" style="background: var(--navy-deep); color: var(--white); padding: 48px; border-radius: 4px; border-left: 4px solid var(--copper); margin-bottom: 48px; box-shadow: 0 20px 50px rgba(0,0,0,0.15);">
              <span style="font-size: 10px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--copper-light); border: 1px solid rgba(184,131,42,0.4); padding: 4px 12px; display: inline-block; margin-bottom: 18px;">Featured Insight</span>
              <h2 style="font-family: var(--font-serif); font-size: 1.8rem; margin-bottom: 14px; color: var(--white);">Implications of the Digital Personal Data Protection Act — What Businesses Must Know</h2>
              <p style="color: rgba(255,255,255,0.72); font-size: 1rem; line-height: 1.8; max-width: 800px; margin-bottom: 24px;">
                An in-depth analysis of India's landmark data protection legislation, its compliance obligations, cross-border transfer restrictions, and penalty framework for businesses operating in India.
              </p>
              <a href="#" class="btn btn-primary">Read Full Report →</a>
            </div>

            <!-- Grid -->
            <div class="insights-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
              ${FIRM_DATA.resources.map(res => `
                <article class="resource-card tilt-3d" style="background: var(--white); padding: 32px; border-radius: 4px; border-bottom: 3px solid var(--copper); box-shadow: 0 10px 30px rgba(0,0,0,0.04);">
                  <div class="rc-type">${res.type}</div>
                  <h3 style="font-family: var(--font-serif); font-size: 1.1rem; color: var(--navy); margin-bottom: 12px; line-height: 1.45;">${res.title}</h3>
                  <p style="font-size: 11px; color: var(--text-light); margin-bottom: 18px;">${res.date}${res.author ? ` &nbsp;·&nbsp; ${res.author}` : ''}</p>
                  <a href="#" class="rc-link">Read Full Brief →</a>
                </article>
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
