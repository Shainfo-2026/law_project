/* ============================================
   assets/js/components/DisclaimerModal.js
   Bar Council of India compliant disclaimer
   ============================================ */

export class DisclaimerModal {
  render() {
    return `
      <div class="disclaimer-overlay" id="disclaimerOverlay" role="dialog" aria-modal="true" aria-labelledby="disclaimerTitle">
        <div class="disclaimer-box">

          <div class="modal-logo">
            <span class="modal-logo-text">AZB</span>
            <span class="modal-logo-sub">&amp; Partners</span>
          </div>

          <div class="modal-divider"></div>

          <h2 class="modal-title" id="disclaimerTitle">Disclaimer &amp; Confirmation</h2>

          <p class="modal-text">
            As per the rules of the Bar Council of India, lawyers and law firms are not permitted
            to solicit work or advertise in any manner. By agreeing to proceed, you acknowledge
            that you are seeking information of your own accord and that there has been no
            solicitation, advertisement, or inducement of any sort by AZB &amp; Partners or its members.
          </p>
          <p class="modal-text">
            The content of this website is for informational purposes only and should not be
            treated as legal advice. AZB &amp; Partners expressly disclaims all liability for
            consequences arising from actions taken on the basis of this information.
          </p>

          <div class="modal-rule"></div>

          <button class="modal-btn" id="disclaimerAgreeBtn">I Agree &amp; Proceed</button>
          <span class="modal-footnote">
            By proceeding, you confirm you have read and understood the above disclaimer.
          </span>

        </div>
      </div>
    `;
  }

  init() {
    // Already accepted this session
    if (sessionStorage.getItem('azb_disclaimer_v2')) return;

    // Inject modal
    document.body.insertAdjacentHTML('afterbegin', this.render());
    document.body.style.overflow = 'hidden';

    const overlay = document.getElementById('disclaimerOverlay');
    const btn     = document.getElementById('disclaimerAgreeBtn');

    btn.addEventListener('click', () => {
      sessionStorage.setItem('azb_disclaimer_v2', 'true');

      // Fade out
      overlay.classList.add('fade-out');
      overlay.addEventListener('animationend', () => {
        overlay.remove();
        document.body.style.overflow = '';
      }, { once: true });
    });
  }
}
