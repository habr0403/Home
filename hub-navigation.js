(() => {
  const dropdown = document.querySelector('.portal-dropdown');
  if (!dropdown) return;

  const summary = dropdown.querySelector('summary');

  document.addEventListener('click', event => {
    if (dropdown.open && !dropdown.contains(event.target)) {
      dropdown.open = false;
    }
  });

  dropdown.addEventListener('keydown', event => {
    if (event.key === 'Escape' && dropdown.open) {
      event.preventDefault();
      dropdown.open = false;
      summary.focus();
    }
  });

  dropdown.addEventListener('focusout', event => {
    if (event.relatedTarget && !dropdown.contains(event.relatedTarget)) {
      dropdown.open = false;
    }
  });
})();
