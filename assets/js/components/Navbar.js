/* ============================================
   assets/js/components/Navbar.js
   Premium animated navbar with Interactive Custom Color Picker
   ============================================ */

export class Navbar {
  constructor(activePage = 'home') {
    this.activePage = activePage;
    this.base = activePage === 'home' ? '.' : '..';
  }

  /* ── Data ── */
  _links() {
    const b = this.base;
    return [
      {
        key:   'home',
        label: 'Home',
        href:  `${b}/index.html`,
      },
      {
        key:   'about',
        label: 'About',
        href:  `${b}/pages/about.html`,
      },
      {
        key:   'practice',
        label: 'Practice Areas',
        href:  `${b}/pages/practice-areas.html`,
      },
      {
        key:   'people',
        label: 'People',
        href:  `${b}/pages/people.html`,
      },
      {
        key:   'insights',
        label: 'Insights',
        href:  `${b}/pages/insights.html`,
      },
    ];
  }

  /* ── Render dropdown ── */
  _renderDropdown(items) {
    const html = items.map(item => {
      if (item.divider) return `<div class="dropdown-divider"></div>`;
      return `<a href="${item.href}" class="dropdown-item">${item.label}</a>`;
    }).join('');
    return `<div class="nav-dropdown">${html}</div>`;
  }

  /* ── Render nav items ── */
  _renderLinks() {
    return this._links().map(link => {
      const isActive  = this.activePage === link.key;
      const hasDropdown = link.dropdown && link.dropdown.length;
      const arrow     = hasDropdown ? `<span class="nav-arrow"></span>` : '';

      return `
        <li class="nav-item">
          <a href="${link.href}"
             class="nav-link ${isActive ? 'active' : ''}"
             ${hasDropdown ? 'aria-haspopup="true"' : ''}
          >
            ${link.label}${arrow}
          </a>
          ${hasDropdown ? this._renderDropdown(link.dropdown) : ''}
        </li>
      `;
    }).join('');
  }

  /* ── Render ── */
  render() {
    const b = this.base;
    return `
      <!-- Scroll progress indicator -->
      <div class="scroll-progress" id="scrollProgress"></div>

      <!-- Mobile overlay -->
      <div class="nav-mobile-overlay" id="navOverlay"></div>

      <!-- Floating Theme Selector Widget & Custom Color Trigger -->
      <div class="theme-switcher-bar" id="themeSwitcher" title="Change Color Palette">
        <span class="theme-label">Theme:</span>
        <button class="theme-dot theme-emerald active" data-theme="emerald" title="Royal Emerald & Gold"></button>
        <button class="theme-dot theme-sapphire" data-theme="sapphire" title="Sapphire & Gold"></button>
        <button class="theme-dot theme-burgundy" data-theme="burgundy" title="Imperial Burgundy Wine"></button>
        <button class="theme-dot theme-navy" data-theme="navy" title="Classic Midnight Navy"></button>
        <button class="btn-custom-color" id="btnOpenColorPicker">🎨 Custom Color</button>
      </div>

      <!-- Live Custom Color Picker Panel -->
      <div class="color-picker-panel" id="colorPickerPanel">
        <div class="cpp-header">
          <span class="cpp-title">Custom Palette</span>
          <button class="cpp-close" id="btnCloseColorPicker">×</button>
        </div>
        <div class="cpp-row">
          <span class="cpp-label">Accent / Gold Color</span>
          <input type="color" class="cpp-input" id="cpAccent" value="#c59b27" />
        </div>
        <div class="cpp-row">
          <span class="cpp-label">Dark Primary Color</span>
          <input type="color" class="cpp-input" id="cpPrimary" value="#061713" />
        </div>
        <div class="cpp-row">
          <span class="cpp-label">Light Section Color</span>
          <input type="color" class="cpp-input" id="cpLight" value="#f5f2ea" />
        </div>
        <div class="cpp-actions">
          <button class="cpp-btn cpp-btn-reset" id="btnResetColor">Reset Defaults</button>
        </div>
      </div>

      <nav class="navbar" id="navbar" role="navigation" aria-label="Main navigation">
        <div class="nav-container">

          <!-- Logo -->
          <a href="${b}/index.html" class="nav-logo" aria-label="AZB & Partners — Home">
            <div class="logo-emblem" aria-hidden="true">
              <span class="logo-emblem-text">AZB</span>
            </div>
            <div class="logo-wordmark">
              <span class="logo-mark">AZB</span>
              <span class="logo-suffix">&amp; Partners</span>
            </div>
          </a>

          <!-- Links -->
          <ul class="nav-links" id="navLinks" role="list">
            ${this._renderLinks()}

            <!-- Mobile-only CTA -->
            <li class="nav-item nav-item-mobile-only" id="navCtaMobile">
              <a href="${b}/pages/contact.html" class="nav-cta-mobile">
                Contact Us
              </a>
            </li>
          </ul>

          <!-- Desktop CTA -->
          <a href="${b}/pages/contact.html"
             class="nav-cta nav-cta-desktop"
             aria-label="Contact AZB & Partners">
            Contact Us
          </a>

          <!-- Hamburger -->
          <button class="hamburger" id="hamburger"
                  aria-label="Toggle navigation menu"
                  aria-expanded="false"
                  aria-controls="navLinks">
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </nav>
    `;
  }

  /* ── Init ── */
  init() {
    const navbar    = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('navLinks');
    const overlay   = document.getElementById('navOverlay');
    const progress  = document.getElementById('scrollProgress');

    if (!navbar) return;

    /* ── Theme & Custom Color Picker Logic ── */
    this._initThemeSwitcher();
    this._initColorPickerPanel();

    /* ── Scroll: navbar + progress bar ── */
    const onScroll = () => {
      // Scrolled class
      navbar.classList.toggle('scrolled', window.scrollY > 60);

      // Progress bar
      if (progress) {
        const doc     = document.documentElement;
        const scrolled = doc.scrollTop || document.body.scrollTop;
        const height   = doc.scrollHeight - doc.clientHeight;
        const pct      = height > 0 ? (scrolled / height) * 100 : 0;
        progress.style.width = `${pct}%`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ── Mobile: open/close drawer ── */
    const openMenu = () => {
      navLinks.classList.add('open');
      hamburger.classList.add('open');
      hamburger.setAttribute('aria-expanded', 'true');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    hamburger.addEventListener('click', () => {
      navLinks.classList.contains('open') ? closeMenu() : openMenu();
    });

    overlay.addEventListener('click', closeMenu);

    // Close on link click (mobile)
    navLinks.querySelectorAll('a:not(.dropdown-item)').forEach(a => {
      a.addEventListener('click', () => {
        if (window.innerWidth <= 900) closeMenu();
      });
    });

    // Close on ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  _initThemeSwitcher() {
    const savedTheme = localStorage.getItem('azb_theme') || 'emerald';
    document.documentElement.setAttribute('data-theme', savedTheme);

    const dots = document.querySelectorAll('.theme-dot');
    dots.forEach(dot => {
      if (dot.dataset.theme === savedTheme) {
        dots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
      }

      dot.addEventListener('click', () => {
        const theme = dot.dataset.theme;
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('azb_theme', theme);

        dots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');

        // Clear custom override if preset picked
        document.documentElement.style.removeProperty('--copper');
        document.documentElement.style.removeProperty('--copper-light');
        document.documentElement.style.removeProperty('--navy-deep');
        document.documentElement.style.removeProperty('--navy');
        document.documentElement.style.removeProperty('--cream');
      });
    });
  }

  _initColorPickerPanel() {
    const panel = document.getElementById('colorPickerPanel');
    const openBtn = document.getElementById('btnOpenColorPicker');
    const closeBtn = document.getElementById('btnCloseColorPicker');
    const resetBtn = document.getElementById('btnResetColor');

    const cpAccent = document.getElementById('cpAccent');
    const cpPrimary = document.getElementById('cpPrimary');
    const cpLight = document.getElementById('cpLight');

    if (!panel || !openBtn) return;

    openBtn.addEventListener('click', () => {
      panel.classList.toggle('open');
    });

    closeBtn?.addEventListener('click', () => {
      panel.classList.remove('open');
    });

    // Accent Gold color change
    cpAccent?.addEventListener('input', (e) => {
      const val = e.target.value;
      document.documentElement.style.setProperty('--copper', val);
      document.documentElement.style.setProperty('--copper-light', val);
    });

    // Dark Primary color change
    cpPrimary?.addEventListener('input', (e) => {
      const val = e.target.value;
      document.documentElement.style.setProperty('--navy-deep', val);
      document.documentElement.style.setProperty('--navy', val);
    });

    // Light Section color change
    cpLight?.addEventListener('input', (e) => {
      const val = e.target.value;
      document.documentElement.style.setProperty('--cream', val);
      document.documentElement.style.setProperty('--parchment', val);
    });

    // Reset Defaults
    resetBtn?.addEventListener('click', () => {
      document.documentElement.style.removeProperty('--copper');
      document.documentElement.style.removeProperty('--copper-light');
      document.documentElement.style.removeProperty('--navy-deep');
      document.documentElement.style.removeProperty('--navy');
      document.documentElement.style.removeProperty('--cream');
      document.documentElement.style.removeProperty('--parchment');
      if (cpAccent) cpAccent.value = '#c59b27';
      if (cpPrimary) cpPrimary.value = '#061713';
      if (cpLight) cpLight.value = '#f5f2ea';
    });
  }
}
