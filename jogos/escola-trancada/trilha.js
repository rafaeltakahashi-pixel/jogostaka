(() => {
  const audio = document.querySelector('#trilha-audio');
  const button = document.querySelector('#trilha-controle');
  const status = document.querySelector('#trilha-status');
  audio.volume = 0.3;

  function play() {
    status.textContent = '';
    audio.play().catch((error) => {
      if (error.name === 'AbortError') return;
      status.textContent = error.name === 'NotAllowedError'
        ? 'Clique em Ativar trilha para começar.'
        : 'Não foi possível carregar a trilha.';
    });
  }

  audio.addEventListener('playing', () => {
    button.textContent = '⏸ Pausar trilha';
    button.setAttribute('aria-pressed', 'true');
  });

  audio.addEventListener('pause', () => {
    button.textContent = '♫ Ativar trilha';
    button.setAttribute('aria-pressed', 'false');
  });

  button.addEventListener('click', () => {
    if (audio.paused) play();
    else audio.pause();
  });

  document.addEventListener('click', (event) => {
    if (!button.contains(event.target)) play();
  }, { capture: true, once: true });
})();
