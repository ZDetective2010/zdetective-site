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
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 12;
      const rotateX = (0.5 - (y / rect.height)) * 12;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      card.style.boxShadow = `0 28px 90px rgba(0,0,0,0.32), ${-rotateY * 2}px ${rotateX * 2}px 40px rgba(110,168,254,0.18)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
      card.style.boxShadow = '';
    });
  });
});
