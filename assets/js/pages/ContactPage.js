/* ============================================
   assets/js/pages/ContactPage.js
   With Office Building Photos & Interactive Maps
   ============================================ */

import { Navbar } from '../components/Navbar.js';
import { Footer } from '../components/Footer.js';
import { ContactForm } from '../components/ContactForm.js';
import { FIRM_DATA, IMAGES } from '../utils/data.js';

export class ContactPage {
  mount(container) {
    const navbar = new Navbar('contact');
    const footer = new Footer('contact');

    const officesHTML = FIRM_DATA.offices.map(o => `
      <div class="office-card tilt-3d" style="background: var(--white); border-radius: 4px; overflow: hidden; border-top: 3px solid var(--copper); box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
        ${o.img ? `
          <div style="width: 100%; height: 160px; overflow: hidden; position: relative;">
            <img src="${o.img}" alt="${o.city} Office" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease;" class="office-img" />
          </div>
        ` : ''}
        <div style="padding: 24px;">
          <h3 style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--navy); margin-bottom: 8px;">${o.city} Office</h3>
          <p style="font-size: 0.92rem; color: var(--text-muted); line-height: 1.7; margin-bottom: 14px;">${o.address}<br/>${o.zip}</p>
          <a href="https://maps.google.com/?q=AZB+Partners+${o.city}" target="_blank" rel="noopener" style="font-size: 11.5px; font-weight: 600; color: var(--copper); letter-spacing: 0.08em; text-transform: uppercase;">View Directions &amp; Map →</a>
        </div>
      </div>
    `).join('');

    container.innerHTML = `
      ${navbar.render()}
      <main class="page-content" style="padding-top: 80px;">
        <section class="page-hero" style="background: var(--navy-deep); padding: 80px 0; border-bottom: 1px solid rgba(184, 131, 42, 0.2); position: relative; overflow: hidden;">
          <img src="${IMAGES.mumbaiSkyline}" alt="Hero" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.15;" />
          <div class="container" style="position: relative; z-index: 2;">
            <div class="section-tag">Global &amp; Pan-India Presence</div>
            <h1 style="font-family: var(--font-classic); font-size: 3.5rem; color: var(--white); margin-top: 10px;">Contact Us</h1>
            <p style="font-size: 1.1rem; color: rgba(255,255,255,0.7); max-width: 650px; margin-top: 14px; line-height: 1.8;">
              Our offices in Mumbai, New Delhi, Bengaluru, and Pune are positioned to handle legal requirements across India.
            </p>
          </div>
        </section>

        <section class="section section--cream">
          <div class="container">
            <div class="section-header">
              <div class="section-tag">Locations</div>
              <h2 class="section-title">Our Offices Across India</h2>
            </div>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 60px;">
              ${officesHTML}
            </div>

            <!-- Form Component -->
            ${new ContactForm(FIRM_DATA.offices).render()}
          </div>
        </section>
      </main>
      ${footer.render()}
    `;

    navbar.init();
    new ContactForm().init();
  }
}
