/* ============================================
   assets/js/components/Footer.js
   Full premium footer with dynamic page relative path support
   ============================================ */

export class Footer {
  constructor(activePage = 'home') {
    this.activePage = activePage;
    this.base = activePage === 'home' ? '.' : '..';
  }

  render() {
    const year = new Date().getFullYear();
    const b = this.base;

    return `
      <footer class="footer">
        <div class="footer-main">
          <div class="container">
            <div class="footer-grid">

              <!-- Brand -->
              <div class="footer-brand">
                <a href="${b}/index.html" class="footer-logo" style="text-decoration:none">
                  <span class="footer-logo-mark">AZB</span>
                  <span class="footer-logo-suffix">&amp; Partners</span>
                </a>
                <p class="footer-tagline">Reliable. Practical.<br>Full-Service.</p>
                <p class="footer-est">Est. 2001 &middot; India</p>
              </div>

              <!-- Firm -->
              <div class="footer-col">
                <h5>The Firm</h5>
                <ul>
                  <li><a href="${b}/pages/about.html">About Us</a></li>
                  <li><a href="${b}/pages/about.html#history">Our History</a></li>
                  <li><a href="${b}/pages/about.html#awards">Awards</a></li>
                  <li><a href="${b}/pages/about.html#probono">Pro Bono</a></li>
                  <li><a href="${b}/pages/about.html#dei">Diversity &amp; Inclusion</a></li>
                </ul>
              </div>

              <!-- Practice -->
              <div class="footer-col">
                <h5>Practice Areas</h5>
                <ul>
                  <li><a href="${b}/pages/practice-areas.html">M&amp;A</a></li>
                  <li><a href="${b}/pages/practice-areas.html">Banking &amp; Finance</a></li>
                  <li><a href="${b}/pages/practice-areas.html">Private Equity</a></li>
                  <li><a href="${b}/pages/practice-areas.html">Dispute Resolution</a></li>
                  <li><a href="${b}/pages/practice-areas.html">Tax</a></li>
                </ul>
              </div>

              <!-- Knowledge -->
              <div class="footer-col">
                <h5>Knowledge</h5>
                <ul>
                  <li><a href="${b}/pages/insights.html">Client Alerts</a></li>
                  <li><a href="${b}/pages/insights.html">Articles</a></li>
                  <li><a href="${b}/pages/insights.html">Publications</a></li>
                  <li><a href="${b}/pages/insights.html">Podcasts</a></li>
                  <li><a href="${b}/pages/insights.html">Newsletter</a></li>
                </ul>
              </div>

              <!-- Offices -->
              <div class="footer-col">
                <h5>Offices</h5>
                <ul>
                  <li><a href="${b}/pages/contact.html">Mumbai</a></li>
                  <li><a href="${b}/pages/contact.html">New Delhi</a></li>
                  <li><a href="${b}/pages/contact.html">Bengaluru</a></li>
                  <li><a href="${b}/pages/contact.html">Pune</a></li>
                </ul>
              </div>

            </div>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="footer-bottom">
          <div class="container">
            <div class="footer-bottom-inner">
              <p class="footer-copy">&copy; ${year} AZB &amp; Partners. All rights reserved.</p>
              <nav class="footer-legal" aria-label="Legal links">
                <a href="${b}/pages/about.html">Privacy Policy</a>
                <a href="${b}/pages/about.html">Terms of Use</a>
                <a href="${b}/pages/about.html">Disclaimer</a>
              </nav>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
}
