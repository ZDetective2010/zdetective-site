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

  const tiltCards = document.querySelectorAll('[data-tilt]');

  tiltCards.forEach((card) => {
    const reset = () => {
      card.style.transform = '';
      card.style.boxShadow = '';
    };

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;

      const rotateY = (px - 0.5) * 16;
      const rotateX = (0.5 - py) * 16;
      const moveX = (px - 0.5) * 18;
      const moveY = (py - 0.5) * 14;

      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${moveX}px, ${moveY}px, 0) scale(1.01)`;
      card.style.boxShadow = `0 28px 90px rgba(0,0,0,0.28), ${-rotateY * 2}px ${rotateX * 2}px 42px rgba(110,168,254,0.18)`;
    });

    card.addEventListener('pointerleave', reset);
    card.addEventListener('pointercancel', reset);
  });
});
