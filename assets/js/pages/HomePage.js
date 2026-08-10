/* ============================================
   assets/js/pages/HomePage.js
   Complete home page — with visual media & 3D tilt
   ============================================ */

import { FIRM_DATA, IMAGES } from '../utils/data.js';
import { Navbar }            from '../components/Navbar.js';
import { Hero }              from '../components/Hero.js';
import { Footer }            from '../components/Footer.js';
import { init3DScrollReveal, initCounters, initTicker, init3DTilt, initMultiLayerParallax } from '../utils/animations.js';

/* ─────────────────────── helpers ─────────────────────── */
function newsSection(news) {
  const featured = news[0] || {};
  const rest = news.slice(1, 3);

  const restCards = rest.map(n => `
    <article class="news-card tilt-3d reveal">
      ${n.img ? `
        <div class="news-card-img-wrap">
          <img src="${n.img}" alt="${n.title}" class="news-card-img" loading="lazy" />
          <div class="news-card-img-overlay"></div>
        </div>
      ` : ''}
      <div class="news-card-body">
        <div class="news-tag">${n.tag || 'News'}</div>
        <h3>${n.title}</h3>
        <p>${n.excerpt || ''}</p>
        <a href="#" class="news-read-link">Read More →</a>
        <span class="news-date">${n.date}</span>
      </div>
    </article>
  `).join('');

  return `
    <section class="news-section" id="news">
      <div class="container">
        <div class="section-header">
          <div class="section-tag">Latest Transactions &amp; News</div>
          <h2 class="section-title">In The News</h2>
        </div>
        <div class="news-grid">
          <article class="news-card news-card--featured tilt-3d reveal">
            ${featured.img ? `
              <div class="news-card-img-wrap">
                <img src="${featured.img}" alt="${featured.title}" class="news-card-img" loading="lazy" />
                <div class="news-card-img-overlay"></div>
              </div>
            ` : ''}
            <div class="news-card-body">
              <div class="news-tag">${featured.tag || 'M&amp;A'}</div>
              <h3>${featured.title}</h3>
              <p>${featured.excerpt || 'AZB &amp; Partners has acted as counsel on some of India\'s most significant transactions across sectors.'}</p>
              <a href="#" class="news-read-link">Read More →</a>
              <span class="news-date">${featured.date}</span>
            </div>
          </article>
          ${restCards}
        </div>
      </div>
    </section>
  `;
}

function spotlightSection() {
  return `
    <section class="spotlight-section" id="spotlight">
      <img src="${IMAGES.office}" alt="Background" class="spotlight-bg-img" />
      <div class="container">
        <div class="section-header">
          <div class="section-tag">Spotlight</div>
        </div>
        <div class="spotlight-grid">
          <div class="spotlight-left tilt-3d reveal">
            <div class="spotlight-icon">
              <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="35" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
                <circle cx="40" cy="40" r="20" stroke="currentColor" stroke-width="2" fill="none"/>
                <path d="M40 10 L40 70 M10 40 L70 40" stroke="currentColor" stroke-width="1" opacity="0.3"/>
                <path d="M25 25 Q40 15 55 25 Q65 40 55 55 Q40 65 25 55 Q15 40 25 25Z" stroke="currentColor" stroke-width="1" fill="none" opacity="0.4"/>
              </svg>
            </div>
            <h2>Law Intro: Cut to the Chase by AZB &amp; Partners</h2>
            <p>A new podcast series of biting queries and practice examinations on key legal and commercial developments, featuring lawyers, industry experts and professionals.</p>
            <a href="#" class="btn btn-ghost btn-sm">Listen Now &nbsp;🎙️</a>
          </div>
          <div class="spotlight-right tilt-3d reveal" data-delay="100">
            <h2>A new podcast series on key legal and commercial developments, featuring lawyers, industry experts and professionals.</h2>
            <div class="spotlight-quote">
              <blockquote>"The law is the cornerstone of a just society. We are its steadfast guardians."</blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function practiceSection(areas) {
  const cards = areas.map((a, i) => `
    <div class="practice-card tilt-3d reveal" data-delay="${(i % 4) * 70}">
      ${a.img ? `
        <div class="practice-card-img-wrap">
          <img src="${a.img}" alt="${a.title}" class="practice-card-img" loading="lazy" />
          <div class="practice-card-img-overlay"></div>
        </div>
      ` : ''}
      <div class="practice-card-body">
        <span class="pc-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="pc-icon">${a.icon}</span>
        <h3 class="pc-title">${a.title}</h3>
        <p class="pc-desc">${a.desc}</p>
        <span class="pc-link">Explore Area →</span>
      </div>
    </div>
  `).join('');

  return `
    <section class="practice-section" id="practice">
      <div class="container">
        <div class="section-header center">
          <div class="section-tag">What We Do</div>
          <h2 class="section-title">Practice Areas</h2>
          <p class="section-subtitle">Comprehensive legal expertise across every major sector of law and commerce</p>
        </div>
        <div class="practice-grid">${cards}</div>
      </div>
    </section>
  `;
}

function resourcesSection(resources) {
  const [main, ...rest] = resources;

  const restCards = rest.map((r, i) => `
    <article class="resource-card tilt-3d reveal" data-delay="${(i + 1) * 70}">
      ${r.img ? `
        <div class="resource-card-img-wrap">
          <img src="${r.img}" alt="${r.title}" class="resource-card-img" loading="lazy" />
        </div>
      ` : ''}
      <div class="resource-card-body">
        <div class="rc-type">${r.type}</div>
        <h3 class="rc-title">${r.title}</h3>
        <p class="rc-meta">${r.date}${r.author ? ` &nbsp;·&nbsp; ${r.author}` : ''}</p>
        <a href="#" class="rc-link">Read →</a>
      </div>
    </article>
  `).join('');

  return `
    <section class="resources-section" id="resources">
      <div class="container">
        <div class="section-header center">
          <div class="section-tag">Knowledge &amp; Research</div>
          <h2 class="section-title">Latest Insights</h2>
        </div>
        <div class="resources-grid">
          <article class="resource-card resource-card--dark tilt-3d reveal">
            ${main.img ? `
              <div class="resource-card-img-wrap">
                <img src="${main.img}" alt="${main.title}" class="resource-card-img" loading="lazy" />
              </div>
            ` : ''}
            <div class="resource-card-body">
              <div class="rc-type">${main.type}</div>
              <h3 class="rc-title">${main.title}</h3>
              <p class="rc-excerpt">${main.excerpt || 'An in-depth analysis of the key legal and regulatory considerations arising from this landmark matter.'}</p>
              <p class="rc-meta">${main.date}</p>
              <a href="#" class="rc-link">Read Article →</a>
            </div>
          </article>
          ${restCards}
        </div>
      </div>
    </section>
  `;
}

function peopleSection() {
  return `
    <section class="people-section" id="people">
      <div class="container">
        <div class="people-layout">
          <div class="people-img-wrap tilt-3d reveal">
            <img src="${IMAGES.team}" alt="The People of AZB &amp; Partners" class="people-img" loading="lazy" />
            <div class="people-img-caption">
              <em>The People of AZB</em>
              <small>Our lawyers. Our greatest strength.</small>
            </div>
          </div>
          <div class="people-content reveal" data-delay="120">
            <div class="section-tag">Our People</div>
            <h2 class="section-title">The Strength Behind Every Matter</h2>
            <blockquote class="people-quote">
              "The true heart of our firm has always been about client service, intellectual challenge, and ethical practice."
            </blockquote>
            <p class="people-attr">— Bahram N. Vakil, Founding Partner</p>
            <div class="people-nums">
              <div class="people-num-item">
                <span class="pni-value stat-num">500+</span>
                <span class="pni-label">Lawyers</span>
              </div>
              <div class="people-num-item">
                <span class="pni-value stat-num">150+</span>
                <span class="pni-label">Partners</span>
              </div>
              <div class="people-num-item">
                <span class="pni-value stat-num">4</span>
                <span class="pni-label">Offices</span>
              </div>
            </div>
            <a href="pages/people.html" class="btn btn-primary">Meet Our People</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function aboutSection() {
  return `
    <section class="about-section" id="about">
      <div class="container">
        <div class="about-layout">
          <div class="about-img-wrap tilt-3d reveal">
            <img src="${IMAGES.floral}" alt="AZB &amp; Partners emblem" class="about-img" loading="lazy" />
          </div>
          <div class="about-body reveal" data-delay="100">
            <div class="section-tag">About Us</div>
            <h2 class="section-title">About AZB &amp; Partners</h2>
            <p>Founded in 2001, the firm's clear and singular purpose is to provide reliable, practical and full-service advice across sectors. Our process, strength is an in-depth understanding of legal, regulatory and commercial environments, in India and elsewhere.</p>
            <div class="about-pillars">
              <a href="pages/about.html" class="pillar-link"><span class="pillar-arrow">▶</span> Purpose</a>
              <a href="pages/about.html#history" class="pillar-link"><span class="pillar-arrow">▶</span> History</a>
              <a href="pages/about.html#awards" class="pillar-link"><span class="pillar-arrow">▶</span> Awards &amp; Rankings</a>
              <a href="pages/about.html#probono" class="pillar-link"><span class="pillar-arrow">▶</span> Pro Bono</a>
              <a href="pages/about.html#dei" class="pillar-link"><span class="pillar-arrow">▶</span> Diversity &amp; Inclusion</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function awardsSection(awards) {
  const cards = awards.map(a => `
    <div class="award-card tilt-3d reveal">
      <div class="award-icon">${a.icon}</div>
      <div class="award-name">${a.name}</div>
      <div class="award-rank">${a.rank}</div>
    </div>
  `).join('');

  return `
    <section class="awards-section" id="awards">
      <div class="container">
        <div class="section-header center">
          <div class="section-tag">Recognition</div>
          <h2 class="section-title">Awards &amp; Rankings</h2>
        </div>
        <div class="awards-row">${cards}</div>
      </div>
    </section>
  `;
}

function contactSection(offices) {
  const officeCards = offices.map(o => `
    <div class="office-card">
      <div class="office-city">${o.city}</div>
      <p class="office-addr">${o.address}<br/>${o.zip}</p>
    </div>
  `).join('');

  return `
    <section class="contact-section" id="contact">
      <div class="container">
        <div class="contact-layout">
          <div class="contact-intro reveal">
            <div class="section-tag">Get In Touch</div>
            <h2 class="section-title">Contact Us</h2>
            <p>We would be pleased to discuss how AZB &amp; Partners can assist with your legal requirements.</p>
            <div class="offices-grid">${officeCards}</div>
          </div>
          <div class="contact-form-wrap tilt-3d reveal" data-delay="100">
            <form id="contactForm" autocomplete="off">
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label" for="cf-name">Full Name</label>
                  <input class="form-input" type="text" id="cf-name" name="name" placeholder="Your Name" required />
                </div>
                <div class="form-group">
                  <label class="form-label" for="cf-email">Email Address</label>
                  <input class="form-input" type="email" id="cf-email" name="email" placeholder="you@company.com" required />
                </div>
                <div class="form-group">
                  <label class="form-label" for="cf-company">Company</label>
                  <input class="form-input" type="text" id="cf-company" name="company" placeholder="Company Name" />
                </div>
                <div class="form-group">
                  <label class="form-label" for="cf-practice">Practice Area</label>
                  <select class="form-select" id="cf-practice" name="practice">
                    <option value="">Select Area</option>
                    <option>Mergers &amp; Acquisitions</option>
                    <option>Banking &amp; Finance</option>
                    <option>Private Equity</option>
                    <option>Dispute Resolution</option>
                    <option>Tax</option>
                    <option>Technology &amp; Media</option>
                    <option>Other</option>
                  </select>
                </div>
                <div class="form-group full">
                  <label class="form-label" for="cf-message">Message</label>
                  <textarea class="form-textarea" id="cf-message" name="message" placeholder="How can we assist you?" rows="4"></textarea>
                </div>
              </div>
              <button type="submit" class="form-submit">Send Message</button>
            </form>
            <div class="form-success" id="formSuccess">
              <div class="form-success-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. Our team will be in touch within 24 hours.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function ticker(newsItems) {
  const items = [...newsItems, ...newsItems].map(n => `<span>${n.title}</span>`).join('');
  return `
    <div class="ticker-section">
      <div class="ticker-inner">
        <div class="ticker-label">In the News</div>
        <div class="ticker-track">
          <div class="ticker-content" id="ticker">${items}</div>
        </div>
      </div>
    </div>
  `;
}

/* ─────────────────────── Page ─────────────────────── */
export class HomePage {
  mount(container) {
    const navbar = new Navbar('home');
    const hero   = new Hero({
      eyebrow:  'Est. 2001 &middot; India\'s Premier Law Firm',
      title:    'Reliable.<br><em>Practical.</em><br>Full-Service.',
      subtitle: 'AZB &amp; Partners offers unmatched legal expertise across India — providing clarity, strength, and an in-depth understanding of legal, regulatory and commercial environments.',
      stats:    FIRM_DATA.stats,
      cta: [
        { label: 'Explore Practice Areas', href: 'pages/practice-areas.html', style: 'btn-primary' },
        { label: 'Meet Our People',        href: 'pages/people.html',         style: 'btn-outline'  },
      ],
    });

    container.innerHTML = `
      <div class="ann-bar" id="annBar">
        <span>AZB &amp; Partners acts for Tos Pharmaceuticals on its proposed acquisition of Divi's Laboratories — enterprise value of approximately ₹31.5 billion. <a href="#news">Read More</a></span>
        <button class="ann-close" id="annClose" aria-label="Close announcement">×</button>
      </div>
      ${navbar.render()}
      <main>
        ${hero.render()}
        ${ticker(FIRM_DATA.news)}
        ${newsSection(FIRM_DATA.news)}
        ${spotlightSection()}
        ${practiceSection(FIRM_DATA.practiceAreas)}
        ${resourcesSection(FIRM_DATA.resources)}
        ${peopleSection()}
        ${aboutSection()}
        ${awardsSection(FIRM_DATA.awards)}
        ${contactSection(FIRM_DATA.offices)}
      </main>
      ${new Footer().render()}
    `;

    /* ── Init ── */
    navbar.init();
    hero.init();

    // Announcement close
    document.getElementById('annClose')?.addEventListener('click', () => {
      document.getElementById('annBar').style.display = 'none';
    });

    // Contact form
    const form    = document.getElementById('contactForm');
    const success = document.getElementById('formSuccess');
    form?.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('.form-submit');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        form.style.display = 'none';
        success.style.display = 'block';
      }, 1400);
    });

    // Init 3D Animations & Parallax
    init3DScrollReveal();
    initCounters();
    initTicker('#ticker');
    init3DTilt('.tilt-3d');
    initMultiLayerParallax();
  }
}
