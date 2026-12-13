/* Shared navigation for full directory lists, including cards behind pagination. */
window.mountDirectoryJump = function ({ label, entries, grid, reveal }) {
  const main = document.querySelector('main');
  const panel = document.createElement('aside');
  panel.className = 'directory-jump';
  panel.setAttribute('aria-label', label);

  const fieldLabel = document.createElement('label');
  const select = document.createElement('select');
  select.id = 'directory-jump-choice';
  fieldLabel.htmlFor = select.id;
  fieldLabel.textContent = label;
  const placeholder = new Option('Choose a listing', '');
  select.add(placeholder);

  const sorted = [...entries].sort((a, b) => a.name.localeCompare(b.name));
  for (const { id, name } of sorted) select.add(new Option(name, id));

  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Go to card';
  button.disabled = true;

  select.addEventListener('change', () => { button.disabled = !select.value; });
  button.addEventListener('click', () => {
    const id = select.value;
    if (!id) return;
    const findCard = () => grid.querySelector('[data-jump-id="' + CSS.escape(id) + '"]');
    let card = findCard();
    if (!card) {
      reveal(id);
      card = findCard();
    }
    if (!card) return;
    const heading = card.querySelector('h3') || card;
    heading.tabIndex = -1;
    card.scrollIntoView({ block: 'start' });
    heading.focus({ preventScroll: true });
  });

  panel.append(fieldLabel, select, button);
  main.prepend(panel);
};
