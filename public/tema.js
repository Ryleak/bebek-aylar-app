(() => {
  try {
    const kayit = localStorage.getItem('buyume-rehberi-tema');
    const koyu = kayit === 'koyu';
    document.documentElement.dataset.tema = koyu ? 'koyu' : 'acik';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', koyu ? '#151412' : '#fbf8f3');
  } catch {
    // Varsayılan sıcak açık tema kalır.
  }
})();
