(() => {
  const form = document.getElementById('globalSearchForm');
  const input = document.getElementById('globalSearch');
  const area = document.getElementById('searchArea');
  const heading = document.getElementById('searchHeading');
  const results = document.getElementById('globalResults');
  const count = document.getElementById('globalCount');
  const filters = area.querySelector('.search-categories');
  const more = document.getElementById('moreResults');
  const pageSize = 12;
  let matches = [];
  let shown = pageSize;

  const activities = window.HUB_ACTIVITIES.map(item => ({
    section: 'minnesota_sober_activities',
    kind: item.category,
    name: item.venue,
    summary: item.activity,
    meta: item.city,
    keywords: [item.description, item.region, item.recovery_connection, item.cost].join(' '),
    q: item.venue
  }));
  const data = [...window.PORTAL_SEARCH_DATA, ...activities].map(item => ({
    ...item,
    haystack: [item.name, item.summary, item.meta, item.kind, item.keywords].join(' ').toLowerCase()
  }));

  function resultCard(item) {
    const card = document.createElement('article');
    card.className = 'search-result';
    const details = document.createElement('div');
    const kind = document.createElement('span');
    kind.className = 'result-type';
    kind.textContent = item.kind;
    const title = document.createElement('h3');
    title.textContent = item.name;
    const summary = document.createElement('p');
    summary.textContent = item.summary;
    details.append(kind, title, summary);
    if (item.meta) {
      const meta = document.createElement('div');
      meta.className = 'result-meta';
      meta.textContent = item.meta;
      details.append(meta);
    }
    const link = document.createElement('a');
    link.href = item.section + '.html?q=' + encodeURIComponent(item.q || item.name);
    link.textContent = 'Open →';
    link.setAttribute('aria-label', 'Open ' + item.name);
    card.append(details, link);
    return card;
  }

  function render() {
    const section = filters.querySelector(':checked').value;
    const filtered = matches.filter(item => !section || item.section === section);
    const size = Math.min(shown, filtered.length);
    count.textContent = filtered.length
      ? 'Showing ' + size + ' of ' + filtered.length + ' matches'
      : 'No matches in this section. Try another section or a broader search.';
    results.replaceChildren(...filtered.slice(0, shown).map(resultCard));
    more.hidden = shown >= filtered.length;
  }

  function clearSearch() {
    input.value = '';
    filters.querySelector('input').checked = true;
    area.hidden = true;
    results.replaceChildren();
    count.textContent = '';
    matches = [];
    input.focus();
  }

  function search() {
    const searchText = input.value.trim();
    if (!searchText) {
      clearSearch();
      return;
    }
    const query = searchText.toLowerCase();
    const terms = [...new Set(query.split(/\s+/))];
    matches = data.map(item => {
      const hits = terms.filter(term => item.haystack.includes(term)).length;
      return { item, hits, nameMatch: item.name.toLowerCase().includes(query) };
    }).filter(result => result.hits > 0)
      .sort((a, b) => b.hits - a.hits || Number(b.nameMatch) - Number(a.nameMatch) ||
        a.item.name.localeCompare(b.item.name))
      .map(result => result.item);
    filters.querySelector('input').checked = true;
    shown = pageSize;
    heading.textContent = 'Results for “' + searchText + '”';
    area.hidden = false;
    render();
    heading.focus();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    search();
  });
  input.addEventListener('search', () => {
    if (!input.value.trim()) clearSearch();
  });
  document.querySelectorAll('.quick-links [data-q]').forEach(button => {
    button.addEventListener('click', () => {
      input.value = button.dataset.q;
      search();
    });
  });
  filters.addEventListener('change', () => {
    shown = pageSize;
    render();
  });
  more.addEventListener('click', () => {
    const firstNew = shown;
    shown += pageSize;
    render();
    results.children[firstNew]?.querySelector('a').focus();
  });
  document.getElementById('clearGlobal').addEventListener('click', clearSearch);
})();
