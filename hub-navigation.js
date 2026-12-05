(() => {
  const nav = document.querySelector('.portal-links');
  if (!nav) return;

  const button = document.createElement('button');
  button.className = 'portal-menu';
  button.type = 'button';
  button.textContent = 'Site menu';
  nav.id = 'hub-sections';
  button.setAttribute('aria-controls', nav.id);
  nav.before(button);

  const mobile = matchMedia('(max-width: 780px)');
  function setOpen(open) {
    nav.hidden = mobile.matches && !open;
    button.setAttribute('aria-expanded', String(!nav.hidden));
  }
  button.addEventListener('click', () => setOpen(nav.hidden));
  mobile.addEventListener('change', () => setOpen(false));
  nav.closest('.portal-bar').addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
      setOpen(false);
      button.focus();
    }
  });
  setOpen(false);
})();
