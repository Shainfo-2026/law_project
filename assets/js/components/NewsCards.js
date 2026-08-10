export class NewsCards {
  constructor(news = []) {
    this.news = news;
  }
  render() {
    return `
      <div class="news-cards-container reveal">
        <h2>Latest News</h2>
        <div class="news-grid">
          ${this.news.map((item, index) => `
            <div class="news-card ${index === 0 ? 'featured' : ''}">
              <div class="news-date">${item.date}</div>
              <h3 class="news-title">${item.title}</h3>
              <a href="#" class="read-more">Read More &rarr;</a>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
}
