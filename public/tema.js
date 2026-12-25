(() => {
  try {
    const kayit = localStorage.getItem('buyume-rehberi-tema');
    const koyu =
      kayit === 'koyu' ||
      (kayit !== 'acik' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.tema = koyu ? 'koyu' : 'acik';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', koyu ? '#0f1419' : '#faf8f5');
  } catch {
    // Depolama erişimi kısıtlıysa varsayılan açık tema kalır.
  }
})();
