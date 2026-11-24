(() => {
  const videoId = '4Tr0otuiQuU';
  const adagioEnd = 360;
  const button = document.querySelector('#trilha-controle');
  const status = document.querySelector('#trilha-status');
  const host = document.querySelector('#trilha-player');
  let player;
  let ready = false;
  let requested = false;
  let loading = false;
  let playing = false;

  function render() {
    button.textContent = playing ? '⏸ Pausar trilha' : '♫ Ativar trilha';
    button.setAttribute('aria-pressed', String(playing));
  }

  function playAdagio() {
    player.loadVideoById({ videoId, startSeconds: 0, endSeconds: adagioEnd });
  }

  function failed() {
    requested = false;
    playing = false;
    status.textContent = 'O YouTube não conseguiu reproduzir a trilha.';
    render();
  }

  function start() {
    requested = true;
    status.textContent = '';
    if (ready) {
      player.playVideo();
      return;
    }
    if (loading) return;
    loading = true;
    host.hidden = false;
    window.onYouTubeIframeAPIReady = () => {
      player = new YT.Player('trilha-video', {
        width: '100%',
        height: '200',
        playerVars: { playsinline: 1, origin: location.origin, rel: 0, controls: 0 },
        events: {
          onReady: () => {
            ready = true;
            player.setVolume(30);
            if (requested) playAdagio();
            else player.cueVideoById({ videoId, startSeconds: 0, endSeconds: adagioEnd });
          },
          onStateChange: ({ data }) => {
            if (data === YT.PlayerState.PLAYING) {
              requested = true;
              playing = true;
              status.textContent = '';
            } else if (data === YT.PlayerState.ENDED && requested) {
              playAdagio();
              return;
            } else if (data === YT.PlayerState.PAUSED) {
              requested = false;
              playing = false;
            }
            render();
          },
          onAutoplayBlocked: () => {
            requested = false;
            playing = false;
            status.textContent = 'Clique em Ativar trilha para começar.';
            render();
          },
          onError: failed
        }
      });
    };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = () => {
      loading = false;
      script.remove();
      failed();
    };
    document.head.append(script);
  }

  button.addEventListener('click', () => {
    if (playing) {
      requested = false;
      player.pauseVideo();
    } else {
      start();
    }
  });

  document.addEventListener('click', (event) => {
    if (!button.contains(event.target)) start();
  }, { capture: true, once: true });
})();
