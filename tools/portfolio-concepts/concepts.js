(() => {
  const select = selector => document.querySelector(selector);
  const picker = select('.picker');
  const theme = select('#theme');
  const nav = select('#navigation');
  const menu = select('#menu');
  const choices = [...document.querySelectorAll('[data-select]')];
  const identity = select('.summary');
  const introduction = identity.textContent;
  const workshop = 'I’m a mechanical engineering junior at Boston University. I build everything from belt-driven robots to rocket hardware.';

  function pressed(button, value) {
    button.setAttribute('aria-pressed', String(value));
  }

  function render() {
    const dark = root.dataset.theme === 'dark';
    const current = root.dataset.design;
    theme.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
    theme.title = 'Switch to ' + (dark ? 'light' : 'dark') + ' mode';
    theme.setAttribute('aria-label', theme.title);
    choices.forEach(button => pressed(button, button.dataset.select === current));
    identity.textContent = current === 'workshop' ? workshop : introduction;
    document.title = 'Aaron Lin — ' + current[0].toUpperCase() + current.slice(1);
    window.dispatchEvent(new Event('designchange'));
  }

  function setNavigation(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.querySelector('path').setAttribute('d', open ? 'M4 4l16 16M4 20 20 4' : 'M2 8h20M2 16h20');
  }

  function switchTo(name) {
    if (viewer.open) viewer.close();
    root.dataset.design = designs.includes(name) ? name : 'flow';
    applyTheme();
    render();
    setNavigation(false);
    picker.open = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  choices.forEach(button => button.addEventListener('click', () => {
    const url = new URL(location.href);
    url.searchParams.set('design', button.dataset.select);
    url.hash = '';
    try { history.pushState(null, '', url); } catch { /* A local file may block history. */ }
    switchTo(button.dataset.select);
    picker.querySelector('summary').focus({ preventScroll: true });
  }));
  window.addEventListener('popstate', () => {
    const name = new URLSearchParams(location.search).get('design') || 'flow';
    if (name !== root.dataset.design) switchTo(name);
  });
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('preview-' + root.dataset.design, root.dataset.theme); } catch {}
    render();
  });
  menu.addEventListener('click', () => setNavigation(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!picker.contains(event.target)) picker.open = false;
    if (!menu.contains(event.target)) setNavigation(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    } else if (nav.classList.contains('open')) {
      setNavigation(false);
      menu.focus();
    }
  });

  const slides = [...document.querySelectorAll('.slides article')];
  let slide = 0;
  document.querySelectorAll('.pager button').forEach((button, i) => {
    button.addEventListener('click', () => {
      slide = (slide + (i ? 1 : -1) + slides.length) % slides.length;
      slides.forEach((element, j) => element.hidden = slide !== j);
    });
  });
  const views = [...document.querySelectorAll('.views button')];
  const images = [...document.querySelectorAll('.drawing-stage img')];
  views.forEach((button, i) => button.addEventListener('click', () => {
    views.forEach((other, j) => {
      pressed(other, i === j);
      images[j].hidden = i !== j;
    });
  }));

  const viewer = select('#viewer');
  select('.drawing-stage').addEventListener('click', () => {
    const current = images.find(image => !image.hidden);
    viewer.querySelector('figure').replaceChildren(current.cloneNode());
    viewer.showModal();
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });

  render();
  root.classList.add('ready');
  picker.hidden = theme.hidden = menu.hidden = false;
})();
