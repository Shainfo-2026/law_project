/* ============================================
   assets/js/main.js  —  Entry point
   Loaded by index.html as type="module"
   ============================================ */

import { DisclaimerModal } from './components/DisclaimerModal.js';
import { HomePage }        from './pages/HomePage.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Show disclaimer (skipped if already accepted this session)
  new DisclaimerModal().init();

  // 2. Mount home page into #app
  const app = document.getElementById('app');
  if (app) new HomePage().mount(app);
});
