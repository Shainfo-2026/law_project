export class PracticeGrid {
  constructor(areas = [], cols = 4) {
    this.areas = areas;
    this.cols = cols;
  }
  render() {
    return `
      <div class="practice-grid-container reveal">
        <h2>Practice Areas</h2>
        <div class="practice-grid cols-${this.cols}">
          ${this.areas.map(area => `
            <div class="practice-card">
              <div class="practice-icon">${area.icon}</div>
              <h3 class="practice-title">${area.title}</h3>
              <p class="practice-desc">${area.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
  init() {
    // any hover effects or interactions can be initialized here
  }
}
