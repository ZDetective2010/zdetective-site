document.addEventListener('DOMContentLoaded', () => {
  const followBtn = document.querySelector('.login-btn');
  const messageBtn = document.querySelector('.sign-btn');

  if (followBtn) {
    followBtn.addEventListener('click', () => {
      window.open('https://www.instagram.com/zu_na_ed_26', '_blank', 'noopener,noreferrer');
    });
  }

  if (messageBtn) {
    messageBtn.addEventListener('click', () => {
      window.open('https://www.instagram.com/direct/t/17849730368985923/', '_blank', 'noopener,noreferrer');
    });
  }
});
