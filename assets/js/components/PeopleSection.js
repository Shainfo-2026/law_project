export class PeopleSection {
  constructor(data) {
    this.data = data;
  }
  render() {
    return `
      <section class="people-section reveal">
        <div class="people-content">
          <div class="people-text">
            <h2>Our People</h2>
            <p>Our team comprises some of the finest legal minds in the country, dedicated to providing unparalleled legal services.</p>
            <a href="#" class="btn-primary">Meet the Team</a>
          </div>
          <div class="people-image">
            <img src="file:///C:/Users/sripr/.gemini/antigravity/brain/b841d534-881f-4458-80c2-410249ea0aea/lawyer_team_1786336845149.jpg" alt="Our Team">
          </div>
        </div>
      </section>
    `;
  }
}
