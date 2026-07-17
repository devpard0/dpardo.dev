(function () {
  const script = document.querySelector<HTMLScriptElement>(
    'script[data-cap-api-endpoint]',
  );
  const endpoint =
    script?.getAttribute('data-cap-api-endpoint') ??
    'https://cap.dpardo.dev/__SITE_KEY__/';

  function init() {
    if (typeof Cap === 'undefined') {
      setTimeout(init, 200);
      return;
    }

    const cap = new Cap({ apiEndpoint: endpoint });

    cap
      .solve()
      .then(({ token }: { token: string }) => {
        document.cookie =
          '_cap_verified=' +
          token +
          '; path=/; max-age=2592000; Secure; SameSite=Lax';
      })
      .catch((err: Error) => {
        console.warn('[Cap]', err.message);
      });
  }

  if (document.readyState === 'complete') {
    init();
  } else {
    window.addEventListener('load', init);
  }
})();
