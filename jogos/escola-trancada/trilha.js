(() => {
  const audio = document.querySelector('#trilha-audio');
  audio.volume = 0.3;
  let starting = false;

  function start() {
    if (starting) return;
    starting = true;
    audio.play().then(() => {
      document.removeEventListener('click', start, true);
    }).catch(() => {
      starting = false;
    });
  }

  document.addEventListener('click', start, true);
})();
