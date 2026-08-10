/* ============================================
   assets/js/pages/AboutPage.js
   ============================================ */

import { Navbar } from '../components/Navbar.js';
import { Footer } from '../components/Footer.js';
import { FIRM_DATA } from '../utils/data.js';

export class AboutPage {
  mount(container) {
    const navbar = new Navbar('about');
    const footer = new Footer('about');
    const founders = FIRM_DATA.people.filter(p => p.role.includes('Founding') || p.role.includes('Managing'));

    container.innerHTML = `
      ${navbar.render()}
      <main class="page-content" style="padding-top: 80px;">
        <section class="page-hero" style="background: var(--navy-deep); padding: 80px 0; border-bottom: 1px solid rgba(184, 131, 42, 0.2);">
          <div class="container">
            <div class="section-tag">Established 2001</div>
            <h1 style="font-family: var(--font-classic); font-size: 3.5rem; color: var(--white); margin-top: 10px;">About AZB &amp; Partners</h1>
            <p style="font-size: 1.1rem; color: rgba(255,255,255,0.7); max-width: 650px; margin-top: 14px; line-height: 1.8;">
              A legacy of excellence, integrity, and unyielding dedication to client success since ${FIRM_DATA.founded}.
            </p>
          </div>
        </section>

        <section class="firm-history section section--cream" id="history">
          <div class="container">
            <div class="section-header">
              <div class="section-tag">History &amp; Milestones</div>
              <h2 class="section-title">Our Journey</h2>
            </div>
            <div class="history-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
              <div class="tilt-3d" style="background: var(--white); padding: 36px 28px; border-left: 3px solid var(--copper); box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
                <span style="font-family: var(--font-classic); font-size: 2.2rem; color: var(--copper); font-weight: 700;">2001</span>
                <h3 style="font-size: 1.1rem; color: var(--navy); margin: 12px 0 8px;">Firm Establishment</h3>
                <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.7;">Founded by Zia Mody, Ajay Bahl, and Bahram N. Vakil with a vision to build India's premier full-service law firm.</p>
              </div>
              <div class="tilt-3d" style="background: var(--white); padding: 36px 28px; border-left: 3px solid var(--copper); box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
                <span style="font-family: var(--font-classic); font-size: 2.2rem; color: var(--copper); font-weight: 700;">2004</span>
                <h3 style="font-size: 1.1rem; color: var(--navy); margin: 12px 0 8px;">Multi-City Expansion</h3>
                <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.7;">Expanded footprint across key economic hubs in Mumbai, New Delhi, Bengaluru, and Pune.</p>
              </div>
              <div class="tilt-3d" style="background: var(--white); padding: 36px 28px; border-left: 3px solid var(--copper); box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
                <span style="font-family: var(--font-classic); font-size: 2.2rem; color: var(--copper); font-weight: 700;">2026</span>
                <h3 style="font-size: 1.1rem; color: var(--navy); margin: 12px 0 8px;">Global Standing</h3>
                <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.7;">Consistently Band 1 ranked with over 500 lawyers and 150 partners advising top Fortune 500 clients.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="leadership-section section section--white" id="leadership">
          <div class="container">
            <div class="section-header center">
              <div class="section-tag">Leadership</div>
              <h2 class="section-title">Founding Partners</h2>
            </div>
            <div class="founders-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
              ${founders.map(f => `
                <div class="tilt-3d" style="background: var(--navy-deep); padding: 36px 28px; border: 1px solid rgba(184,131,42,0.2); text-align: center; border-radius: 4px;">
                  <div style="width: 70px; height: 70px; border-radius: 50%; background: var(--copper); color: var(--white); display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 700; margin: 0 auto 16px;">
                    ${f.initials || f.name.charAt(0)}
                  </div>
                  <h3 style="color: var(--white); font-family: var(--font-serif); font-size: 1.25rem;">${f.name}</h3>
                  <p style="color: var(--copper-light); font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; margin-top: 4px;">${f.role}</p>
                  <p style="color: rgba(255,255,255,0.6); font-size: 13px; margin-top: 14px;">${f.practice || 'Corporate Legal Counsel'}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <section class="culture-section section section--navy" id="probono">
          <div class="container">
            <div class="culture-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center;">
              <div>
                <div class="section-tag" style="color: var(--copper-light);">Ethics &amp; Responsibility</div>
                <h2 class="section-title" style="color: var(--white);">Pro Bono &amp; Social Impact</h2>
                <p style="color: rgba(255,255,255,0.78); font-size: 1rem; line-height: 1.85; margin-top: 14px;">
                  Giving back to society is deeply embedded in our ethos. AZB &amp; Partners actively dedicates significant legal hours each year to pro bono initiatives, advising non-profits, human rights organizations, and environmental causes.
                </p>
              </div>
              <div id="dei" style="background: rgba(255,255,255,0.05); padding: 40px; border-left: 3px solid var(--copper); border: 1px solid rgba(184,131,42,0.25); border-radius: 4px; box-shadow: 0 15px 35px rgba(0,0,0,0.2);">
                <div class="section-tag" style="color: var(--copper-light);">Diversity &amp; Inclusion</div>
                <h3 style="font-family: var(--font-serif); font-size: 1.4rem; color: var(--white); margin-bottom: 12px;">Fostering an Inclusive Practice</h3>
                <p style="color: rgba(255,255,255,0.75); font-size: 0.95rem; line-height: 1.8;">
                  We take immense pride in fostering an equitable environment where women leaders drive major practice groups, representing over 40% of our partnership.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      ${footer.render()}
    `;

    navbar.init();
  }
}
