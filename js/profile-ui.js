
(() => {
  const enteredKey = 'annivProfileEntered';

  const stage = () => document.querySelector('.profile-stage');
  const profiles = () => document.querySelector('.profiles');
  const message = () => document.querySelector('.profile-message');
  const backfillExisting = () => {


  };

  function initSelectOverlay() {
    const cards = document.querySelectorAll('.profile-card');
    cards.forEach((card) => {

      if (card.dataset.overlayInit === '1') return;
      card.dataset.overlayInit = '1';

      const overlay = document.createElement('div');
      overlay.className = 'profile-select-overlay';
      overlay.setAttribute('aria-hidden', 'true');
      overlay.innerHTML = `
        <div class="profile-select-pill">Select</div>
      `;

      card.appendChild(overlay);

      const show = () => overlay.classList.add('show');
      const hide = () => overlay.classList.remove('show');

      card.addEventListener('pointerenter', show);
      card.addEventListener('pointerleave', hide);



      card.addEventListener('click', (e) => {
        overlay.classList.add('pressed');
        window.setTimeout(() => overlay.classList.remove('pressed'), 350);



        if (e && e.target && e.target.id === 'profileMusicToggle') {
          e.preventDefault();
          e.stopPropagation();
        }
      });
    });
  }

  // Music toggle removed — background music now plays automatically,
  // paused only when a video is playing on the page.

  function initOncePerVisit() {
    const already = sessionStorage.getItem(enteredKey);
    if (!already) {
      sessionStorage.setItem(enteredKey, '1');
    }

    backfillExisting();
    initSelectOverlay();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOncePerVisit);
  } else {
    initOncePerVisit();
  }
})();

// Intro sequence is now fully handled by profile.js (revealProfile function).
// The message, title, and profiles all animate in the correct order there.
