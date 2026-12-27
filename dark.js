(() => {
  const home = document.querySelector('#home');
  const reader = document.querySelector('#reader');
  const sections = [...reader.querySelectorAll('section')];
  const current = () => sections.find(el => el.id === location.hash.slice(1));

  function render(focus) {
    const section = current();
    const title = section?.querySelector('h1').textContent;
    document.title = title ? title + ' | Kheri Hughes' : 'Kheri Hughes | Software Engineer';
    document.querySelector('dialog[open]')?.close();
    home.hidden = !!section;
    reader.hidden = !section;
    for (const item of sections) item.hidden = item !== section;
    for (const link of reader.querySelectorAll('a')) {
      if (link.hash === location.hash) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    if (focus) (section || home).querySelector('h1').focus({preventScroll: true});
    window.scrollTo(0, 0);
  }

  render(false);
  window.addEventListener('hashchange', () => render(true));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !reader.hidden && !document.querySelector('dialog[open]')) {
      location.hash = 'home';
    }
  });
})();
