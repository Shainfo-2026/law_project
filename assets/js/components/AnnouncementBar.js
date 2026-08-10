export class AnnouncementBar {
  constructor(message = 'Welcome to AZB & Partners. Read our latest Insights.') {
    this.message = message;
  }
  render() {
    return `
      <div class="announcement-bar" id="announcementBar">
        <p>${this.message}</p>
        <button id="closeAnnouncement" aria-label="Close Announcement">&times;</button>
      </div>
    `;
  }
  init() {
    const bar = document.getElementById('announcementBar');
    const closeBtn = document.getElementById('closeAnnouncement');
    if (sessionStorage.getItem('azb_announcement_hidden')) {
      bar.style.display = 'none';
    } else {
      closeBtn.addEventListener('click', () => {
        bar.style.display = 'none';
        sessionStorage.setItem('azb_announcement_hidden', 'true');
      });
    }
  }
}
