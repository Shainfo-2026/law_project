/* ============================================
   assets/js/pages/PeoplePage.js
   With Lawyer Portrait Photos, Qualifications & Bar Council Admissions
   ============================================ */

import { Navbar } from '../components/Navbar.js';
import { Footer } from '../components/Footer.js';
import { FIRM_DATA, IMAGES } from '../utils/data.js';

export class PeoplePage {
  mount(container) {
    const navbar = new Navbar('people');
    const footer = new Footer('people');

    container.innerHTML = `
      ${navbar.render()}
      <main class="page-content" style="padding-top: 80px;">
        <section class="page-hero" style="background: var(--navy-deep); padding: 80px 0; border-bottom: 1px solid rgba(184, 131, 42, 0.2); position: relative; overflow: hidden;">
          <img src="${IMAGES.office}" alt="Hero" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.15;" />
          <div class="container" style="position: relative; z-index: 2;">
            <div class="section-tag">Advocates &amp; Legal Counsel</div>
            <h1 style="font-family: var(--font-classic); font-size: 3.5rem; color: var(--white); margin-top: 10px;">Our People</h1>
            <p style="font-size: 1.1rem; color: rgba(255,255,255,0.7); max-width: 650px; margin-top: 14px; line-height: 1.8;">
              Over 500 advocates and 150 partners registered with Bar Councils across India, combining global legal education with deep local courtroom experience.
            </p>
          </div>
        </section>

        <section class="section section--cream">
          <div class="container">
            <!-- Directory Controls -->
            <div style="display: flex; gap: 20px; align-items: center; justify-content: space-between; margin-bottom: 40px; flex-wrap: wrap;">
              <input type="text" id="peopleSearch" placeholder="Search lawyer by name, practice area, or Bar admission..." style="padding: 14px 20px; border: 1px solid var(--cream-dark); background: var(--white); width: 360px; font-size: 13.5px; outline: none; border-radius: 2px;">
              <div class="filter-tabs" style="display: flex; gap: 10px;">
                <button class="filter-btn active" data-filter="all" style="padding: 10px 20px; background: var(--copper); color: var(--white); border: none; cursor: pointer; font-size: 11.5px; font-weight: 600; text-transform: uppercase;">All Advocates</button>
                <button class="filter-btn" data-filter="partner" style="padding: 10px 20px; background: var(--white); color: var(--navy); border: 1px solid var(--cream-dark); cursor: pointer; font-size: 11.5px; font-weight: 600; text-transform: uppercase;">Partners</button>
                <button class="filter-btn" data-filter="associate" style="padding: 10px 20px; background: var(--white); color: var(--navy); border: 1px solid var(--cream-dark); cursor: pointer; font-size: 11.5px; font-weight: 600; text-transform: uppercase;">Associates</button>
              </div>
            </div>

            <!-- Grid -->
            <div class="people-grid" id="peopleGrid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
              ${FIRM_DATA.people.map(p => `
                <div class="person-card tilt-3d" data-type="${p.type}" style="background: var(--white); border-radius: 4px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.04); border-top: 3px solid var(--copper); display: flex; flex-direction: column;">
                  <div style="width: 100%; height: 210px; overflow: hidden; position: relative;">
                    <img src="${p.img || IMAGES.team}" alt="${p.name}" style="width: 100%; height: 100%; object-fit: cover; object-position: top center; transition: transform 0.6s ease;" class="person-img" />
                    <div style="position: absolute; bottom: 10px; right: 10px; width: 36px; height: 36px; border-radius: 50%; background: var(--navy-deep); color: var(--copper-light); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; border: 1px solid var(--copper);">
                      ${p.initials || p.name.charAt(0)}
                    </div>
                  </div>
                  <div style="padding: 24px; flex: 1; display: flex; flex-direction: column;">
                    <h3 style="font-family: var(--font-serif); font-size: 1.2rem; color: var(--navy); margin-bottom: 4px;">${p.name}</h3>
                    <p style="font-size: 10.5px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--copper); margin-bottom: 8px;">${p.role}</p>
                    <p style="font-size: 0.88rem; color: var(--navy); font-weight: 600; margin-bottom: 8px;">${p.practice || 'Corporate Counsel'}</p>
                    ${p.edu ? `<p style="font-size: 0.8rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 6px;">🎓 ${p.edu}</p>` : ''}
                    ${p.bar ? `<p style="font-size: 0.78rem; color: var(--text-light); line-height: 1.5; margin-top: auto;">⚖️ ${p.bar}</p>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      </main>
      ${footer.render()}
    `;

    navbar.init();
    this.initFilters();
  }

  initFilters() {
    const search = document.getElementById('peopleSearch');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.person-card');

    const filterPeople = () => {
      const searchTerm = search.value.toLowerCase();
      const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;

      cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        const type = card.dataset.type;
        const matchesSearch = text.includes(searchTerm);
        const matchesFilter = activeFilter === 'all' || type === activeFilter;

        card.style.display = (matchesSearch && matchesFilter) ? 'block' : 'none';
      });
    };

    search.addEventListener('input', filterPeople);
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('active');
          b.style.background = 'var(--white)';
          b.style.color = 'var(--navy)';
        });
        btn.classList.add('active');
        btn.style.background = 'var(--copper)';
        btn.style.color = 'var(--white)';
        filterPeople();
      });
    });
  }
}
