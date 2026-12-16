// Keep all five sections readable when scripting is unavailable.
(() => {
  const options = document.querySelector('.nx-options');
  const tabs = Array.from(options.querySelectorAll('button'));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  function select(index) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
  }
  options.setAttribute('role', 'tablist');
  options.setAttribute('aria-label', '現場がスムーズに進む5つの条件');
  tabs.forEach((tab, index) => {
    tab.id = 'tab-' + panels[index].id;
    tab.setAttribute('role', 'tab');
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', event => {
      const keys = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      select(keys[event.key]);
      tabs[keys[event.key]].focus();
    });
  });
  select(Math.max(0, panels.findIndex(panel => '#' + panel.id === location.hash)));
  options.hidden = false;
  const dialog = document.querySelector('.nx-dialog');
  if (typeof dialog.showModal !== 'function') return;
  const area = dialog.querySelector('div');
  for (const link of document.querySelectorAll('.nx-zoom')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = link.querySelector('img').cloneNode();
      image.loading = 'eager';
      area.replaceChildren(image);
      dialog.showModal();
      area.scrollTo(0, 0);
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
})();
