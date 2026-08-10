export class ContactForm {
  constructor(offices = []) {
    this.offices = offices;
  }
  render() {
    return `
      <section class="contact-section reveal">
        <div class="contact-container">
          <div class="contact-info">
            <h2>Get in Touch</h2>
            <p>Reach out to us at any of our offices across India.</p>
            <div class="offices-list">
              ${this.offices.map(office => `
                <div class="office-item">
                  <h4>${office.city}</h4>
                  <p>${office.address}, ${office.zip}</p>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="contact-form-wrapper">
            <form id="contactForm">
              <div class="form-group">
                <input type="text" id="name" required placeholder="Full Name">
              </div>
              <div class="form-group">
                <input type="email" id="email" required placeholder="Email Address">
              </div>
              <div class="form-group">
                <textarea id="message" required placeholder="Your Message" rows="5"></textarea>
              </div>
              <button type="submit" class="btn-primary">Send Message</button>
              <div id="formSuccess" class="form-success" style="display: none;">Message sent successfully!</div>
            </form>
          </div>
        </div>
      </section>
    `;
  }
  init() {
    const form = document.getElementById('contactForm');
    const successMsg = document.getElementById('formSuccess');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        successMsg.style.display = 'block';
        form.reset();
        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 3000);
      });
    }
  }
}
