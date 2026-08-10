export class NewsTicker {
  constructor(items = []) {
    this.items = items;
  }
  render() {
    if (!this.items.length) return '';
    const itemsHtml = this.items.map(item => `<span class="ticker-item">${item.date}: ${item.title}</span>`).join(' <span class="ticker-divider">|</span> ');
    return `
      <div class="news-ticker-container">
        <div class="news-ticker" id="newsTicker">
          <div class="ticker-content">
            ${itemsHtml} <span class="ticker-divider">|</span> ${itemsHtml}
          </div>
        </div>
      </div>
    `;
  }
  init() {
    const ticker = document.getElementById('newsTicker');
    if (ticker) {
      ticker.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
      ticker.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
    }
  }
}
