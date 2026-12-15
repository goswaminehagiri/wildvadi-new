(() => {
  const tabs = Array.from(document.querySelectorAll('[data-menu-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-menu-panel]'));
  if (!tabs.length || !panels.length) return;

  const activate = (name) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.menuTab === name;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    panels.forEach((panel) => {
      const active = panel.dataset.menuPanel === name;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  };

  tabs.forEach((tab) => tab.addEventListener('click', () => activate(tab.dataset.menuTab)));
})();
