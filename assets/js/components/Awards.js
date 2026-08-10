export class Awards {
  constructor(awards = []) {
    this.awards = awards;
  }
  render() {
    return `
      <section class="awards-section reveal">
        <h2>Recognition & Awards</h2>
        <div class="awards-strip">
          ${this.awards.map(award => `
            <div class="award-item">
              <span class="award-icon">🏆</span>
              <p>${award}</p>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }
}
