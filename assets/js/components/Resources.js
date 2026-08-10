export class Resources {
  constructor(resources = []) {
    this.resources = resources;
  }
  render() {
    return `
      <div class="resources-container reveal">
        <h2>Insights & Resources</h2>
        <div class="resources-grid">
          ${this.resources.map(res => `
            <div class="resource-card">
              <span class="resource-type">${res.type}</span>
              <h3 class="resource-title">${res.title}</h3>
              <p class="resource-date">${res.date}</p>
              <a href="#" class="btn-secondary">Read</a>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
}
