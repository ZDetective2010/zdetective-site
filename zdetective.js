document.addEventListener("DOMContentLoaded", () => {
  const followBtn = document.querySelector(".login-btn");
  const messageBtn = document.querySelector(".sign-btn");

  if (followBtn) {
    followBtn.addEventListener("click", () => {
      window.open(
        "https://www.instagram.com/zu_na_ed_26",
        "_blank",
        "noopener,noreferrer",
      );
    });
  }

  if (messageBtn) {
    messageBtn.addEventListener("click", () => {
      window.open(
        "https://www.instagram.com/direct/t/17849730368985923/",
        "_blank",
        "noopener,noreferrer",
      );
    });
  }

  const magneticCards = document.querySelectorAll("[data-magnetic]");

  magneticCards.forEach((card) => {
    const reset = () => {
      card.style.transform = "";
      card.style.boxShadow = "";
      card.style.filter = "";
      card.style.setProperty("--pointer-x", "50%");
      card.style.setProperty("--pointer-y", "50%");
    };

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;

      const offsetX = px - 0.5;
      const offsetY = py - 0.5;
      const rotateY = offsetX * 90;
      const rotateX = (0.5 - py) * 90;
      const moveX = offsetX * 160;
      const moveY = offsetY * 150;

      card.style.transform = `perspective(1800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${moveX}px, ${moveY}px, 0) scale(1.06)`;
      card.style.boxShadow = `0 50px 180px rgba(0,0,0,0.48), ${-rotateY * 3.8}px ${rotateX * 3.8}px 110px rgba(110,168,254,0.5), ${offsetX * 35}px ${offsetY * 35}px 65px rgba(128,240,210,0.24)`;
      card.style.filter = "saturate(1.35) brightness(1.16)";
      card.style.setProperty("--pointer-x", `${(px * 100).toFixed(2)}%`);
      card.style.setProperty("--pointer-y", `${(py * 100).toFixed(2)}%`);
    });

    card.addEventListener("pointerleave", reset);
    card.addEventListener("pointercancel", reset);
  });

  const magneticButtons = document.querySelectorAll(
    ".btn, .nav-cta, .login-btn, .sign-btn, button[data-magnetic], a[data-magnetic]",
  );

  magneticButtons.forEach((button) => {
    const reset = () => {
      button.style.transform = "";
      button.style.boxShadow = "";
      button.style.filter = "";
      button.style.setProperty("--pointer-x", "50%");
      button.style.setProperty("--pointer-y", "50%");
    };

    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;
      const offsetX = px - 0.5;
      const offsetY = py - 0.5;
      const moveX = offsetX * 28;
      const moveY = offsetY * 28;
      const rotateY = offsetX * 18;
      const rotateX = (0.5 - py) * 18;

      button.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${moveX}px, ${moveY}px, 0) scale(1.08)`;
      button.style.boxShadow = `0 26px 48px rgba(0, 86, 255, 0.34), ${-rotateY * 3.6}px ${rotateX * 3.6}px 34px rgba(110, 168, 254, 0.38), ${offsetX * 24}px ${offsetY * 24}px 36px rgba(128, 240, 210, 0.22)`;
      button.style.filter = "saturate(1.35) brightness(1.12)";
      button.style.setProperty("--pointer-x", `${(px * 100).toFixed(2)}%`);
      button.style.setProperty("--pointer-y", `${(py * 100).toFixed(2)}%`);
    });

    button.addEventListener("pointerleave", reset);
    button.addEventListener("pointercancel", reset);
  });

  const particleLayer = document.querySelector(".cursor-particles");

  if (particleLayer) {
    document.addEventListener("pointermove", (event) => {
      const particle = document.createElement("span");
      particle.className = "cursor-particle";
      particle.style.left = `${event.clientX}px`;
      particle.style.top = `${event.clientY}px`;
      particle.style.width = `${Math.random() * 10 + 6}px`;
      particle.style.height = particle.style.width;
      particleLayer.appendChild(particle);

      setTimeout(() => particle.remove(), 800);
    });
  }

  const secretTrigger = document.querySelector(".logo");
  if (secretTrigger) {
    let clickCount = 0;
    let clickResetTimer = null;
    let normalClickTimer = null;

    secretTrigger.addEventListener("click", (event) => {
      event.preventDefault();
      clickCount += 1;

      clearTimeout(clickResetTimer);
      clickResetTimer = setTimeout(() => {
        clickCount = 0;
      }, 900);

      if (clickCount === 1) {
        normalClickTimer = setTimeout(() => {
          if (clickCount === 1) {
            window.location.href = secretTrigger.href;
            clickCount = 0;
          }
        }, 900);
      }

      if (clickCount >= 5) {
        clearTimeout(normalClickTimer);
        clickCount = 0;
        window.location.href = "vault.html";
      }
    });
  }

  const snakeArena = document.getElementById("snake-arena");
  const snakeBoard = document.getElementById("snake-board");
  const snakeApple = document.getElementById("snake-apple");
  const snakeScore = document.getElementById("snake-score");
  const snakeReset = document.getElementById("snake-reset");

  if (snakeArena && snakeBoard && snakeApple && snakeScore && snakeReset) {
    const getGrid = () => {
      const isFullscreen = snakeArena.classList.contains("is-fullscreen");
      const cols = isFullscreen
        ? Math.max(24, Math.floor(window.innerWidth / 22))
        : 22;
      const rows = isFullscreen
        ? Math.max(18, Math.floor(window.innerHeight / 22))
        : 18;
      return { cols, rows };
    };

    let score = 0;
    let snake = [];
    let direction = { x: 1, y: 0 };
    let queuedDirection = { x: 1, y: 0 };
    let apple = { x: 14, y: 9 };
    let tickTimer = null;

    const renderSnake = () => {
      const grid = getGrid();
      const cellWidth = snakeArena.clientWidth / grid.cols;
      const cellHeight = snakeArena.clientHeight / grid.rows;

      snakeBoard.innerHTML = "";
      snake.forEach((segment, index) => {
        const piece = document.createElement("span");
        piece.className = `snake-segment ${index === 0 ? "head" : ""}`;
        piece.style.left = `${segment.x * cellWidth + 2}px`;
        piece.style.top = `${segment.y * cellHeight + 2}px`;
        piece.style.width = `${cellWidth - 4}px`;
        piece.style.height = `${cellHeight - 4}px`;
        snakeBoard.appendChild(piece);
      });

      snakeApple.style.left = `${apple.x * cellWidth + 4}px`;
      snakeApple.style.top = `${apple.y * cellHeight + 4}px`;
    };

    const placeApple = () => {
      const grid = getGrid();
      const available = [];

      for (let y = 0; y < grid.rows; y += 1) {
        for (let x = 0; x < grid.cols; x += 1) {
          const occupied = snake.some(
            (segment) => segment.x === x && segment.y === y,
          );

          if (!occupied) {
            available.push({ x, y });
          }
        }
      }

      if (!available.length) {
        apple = { x: -10, y: -10 };
        return;
      }

      apple = available[Math.floor(Math.random() * available.length)];
      renderSnake();
    };

    const stopGame = () => {
      if (tickTimer) {
        clearInterval(tickTimer);
        tickTimer = null;
      }
    };

    const startGame = () => {
      stopGame();
      const grid = getGrid();
      snakeArena.classList.add("is-fullscreen");
      score = 0;
      snakeScore.textContent = "0";
      snake = [
        { x: 3, y: Math.floor(grid.rows / 2) },
        { x: 2, y: Math.floor(grid.rows / 2) },
        { x: 1, y: Math.floor(grid.rows / 2) },
      ];
      direction = { x: 1, y: 0 };
      queuedDirection = { x: 1, y: 0 };
      placeApple();
      renderSnake();
      snakeReset.textContent = "Restart run";

      tickTimer = setInterval(() => {
        const gridNow = getGrid();
        direction = queuedDirection;
        const head = {
          x: snake[0].x + direction.x,
          y: snake[0].y + direction.y,
        };

        if (head.x < 0) head.x = gridNow.cols - 1;
        if (head.x >= gridNow.cols) head.x = 0;
        if (head.y < 0) head.y = gridNow.rows - 1;
        if (head.y >= gridNow.rows) head.y = 0;

        const collided = snake.some(
          (segment, index) =>
            index < snake.length - 1 &&
            segment.x === head.x &&
            segment.y === head.y,
        );

        if (collided) {
          stopGame();
          snakeReset.textContent = "Play again";
          return;
        }

        snake.unshift(head);

        if (head.x === apple.x && head.y === apple.y) {
          score += 1;
          snakeScore.textContent = String(score);
          placeApple();
        } else {
          snake.pop();
        }

        renderSnake();
      }, 120);
    };

    const handleKeyInput = (event) => {
      const keyMap = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
        w: { x: 0, y: -1 },
        s: { x: 0, y: 1 },
        a: { x: -1, y: 0 },
        d: { x: 1, y: 0 },
      };

      const nextDirection = keyMap[event.key];
      if (!nextDirection) return;

      if (
        nextDirection.x === -direction.x &&
        nextDirection.y === -direction.y
      ) {
        return;
      }

      queuedDirection = nextDirection;
    };

    snakeReset.addEventListener("click", startGame);
    document.addEventListener("keydown", handleKeyInput);
    window.addEventListener("resize", renderSnake);
    startGame();
  }
});
