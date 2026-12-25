(() => {
  try {
    const kayit = localStorage.getItem('buyume-rehberi-tema');
    const koyu = kayit === 'koyu';
    document.documentElement.dataset.tema = koyu ? 'koyu' : 'acik';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', koyu ? '#12161b' : '#f7f7f5');
  } catch {
    // Varsayılan açık tema kalır.
  }
})();
