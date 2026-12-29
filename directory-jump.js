/* Shared navigation for full directory lists, including cards behind pagination. */
window.mountDirectoryJump = function ({ label, entries, grid, reveal }) {
  const main = document.querySelector('main');
  const panel = main.querySelector(':scope > .directory-jump');

  // Housing already paginates at the data layer.
  let showCard;
  if (!document.body.classList.contains('photo-page-resources')) {
    const more = document.createElement('button');
    more.className = 'hub-more';
    more.type = 'button';
    more.setAttribute('aria-controls',grid.id);
    grid.after(more);
    const batch = 6;
    let limit = batch;
    function update() {
      const cards = grid.querySelectorAll('[data-jump-id]');
      cards.forEach((card,i) => card.classList.toggle('hub-extra', i >= limit));
      more.hidden = cards.length <= limit;
      more.textContent = 'Show more (' + Math.max(0,cards.length - limit) + ' remaining)';
    }
    const observer = new MutationObserver(() => {
      limit = batch;
      update();
    });
    observer.observe(grid,{childList:true});
    more.onclick = () => {
      const first = grid.querySelector('.hub-extra h3');
      limit += batch;
      update();
      if (first) {
        first.tabIndex = -1;
        first.focus();
      }
    };
    showCard = card => {
      observer.takeRecords();
      limit = Math.max(limit, Array.from(grid.children).indexOf(card) + 1);
      update();
    };
    update();
  }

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
    showCard?.(card);
    const heading = card.querySelector('h3') || card;
    heading.tabIndex = -1;
    card.scrollIntoView({ block: 'start' });
    heading.focus({ preventScroll: true });
  });

  panel.append(fieldLabel, select, button);

};
