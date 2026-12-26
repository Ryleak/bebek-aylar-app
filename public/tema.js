(() => {
  try {
    const kayit = localStorage.getItem('buyume-rehberi-tema');
    const koyu = kayit === 'koyu';
    document.documentElement.dataset.tema = koyu ? 'koyu' : 'acik';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', koyu ? '#11151a' : '#f6f5f0');
  } catch {
    // Varsayılan açık tema kalır.
  }
})();
