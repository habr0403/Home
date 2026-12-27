(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const search = $('senior-search'), category = $('senior-category'), population = $('senior-population');
  const cards = [...document.querySelectorAll('.senior-card')];
  const groups = [...document.querySelectorAll('.senior-group')];
  const filters = $('senior-filters');
  const norm = str => str.toLowerCase().replace(/[^\p{L}\p{N}+]+/gu,' ').trim();
  const indexed = cards.map(card => ({
    card,
    category: card.dataset.category,
    population: card.dataset.population,
    older: card.dataset.older === 'true',
    text: norm(card.textContent + ' senior older adult 55+ retirement recovery ' + card.closest('.senior-group').querySelector('h3').textContent)
  }));
  const inclusive = (p, gender) => p === 'All adults' || p === 'Men and women' || p === "Separate men's & women's homes" || p === (gender === 'women' ? 'Women' : 'Men');
  function render() {
    const terms = norm(search.value).split(/\s+/).filter(Boolean);
    const selection = population.value;
    let count = 0;
    for (const row of indexed) {
      const visible = (!category.value || row.category === category.value)
        && (!selection || (selection === 'older' ? row.older : inclusive(row.population,selection)))
        && terms.every(term => row.text.includes(term));
      row.card.hidden = !visible;
      if (visible) count++;
    }
    for (const group of groups) group.hidden = !group.querySelector('.senior-card:not([hidden])');
    $('senior-count').textContent = count + ' of ' + cards.length + ' resources';
    $('senior-empty').hidden = count !== 0;
  }
  filters.hidden = false;
  for (const control of [search,category,population]) control.addEventListener(control === search ? 'input' : 'change',render);
  $('senior-reset').addEventListener('click',() => { search.value=''; category.value=''; population.value=''; render(); search.focus(); });
  for (const link of document.querySelectorAll('[data-path]')) link.addEventListener('click',() => { search.value=''; population.value=''; category.value=link.dataset.path; render(); });
  const initial = new URLSearchParams(location.search).get('q');
  if (initial) { search.value=initial; render(); requestAnimationFrame(() => $('senior-directory').scrollIntoView({block:'start'})); } else render();
  $('senior-print').addEventListener('click',() => window.print());
  $('senior-export').addEventListener('click',() => {
    const csv = value => '"' + (String(value).replace(/^([=+@-])/,"'$1").replace(/"/g,'""')) + '"';
    const rows = [['Program','Resource type','Location','Age','Population','Services','Cost / funding','Eligibility / confirm','Phone','Source website','Directory reviewed']];
    for (const card of cards.filter(c => !c.hidden)) {
      const details=card.querySelectorAll('dd');
      const tags=card.querySelectorAll('.senior-card-top span');
      const links=card.querySelectorAll('.senior-card-actions a');
      rows.push([card.querySelector('h3').textContent,card.closest('.senior-group').querySelector('h3').textContent,card.querySelector('.senior-location').textContent,tags[0].textContent,tags[1].textContent,card.querySelectorAll('p')[1].textContent,details[0].textContent,details[1].textContent,card.querySelector('.senior-call')?.textContent.replace('Call ','')||'',links[links.length-1].href,card.dataset.reviewed || '2026-12-26']);
    }
    const file = new Blob(['\uFEFF'+rows.map(row=>row.map(csv).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
    const url=URL.createObjectURL(file), link=document.createElement('a');
    link.href=url; link.download='Minnesota_55plus_recovery_housing.csv'; document.body.append(link); link.click(); link.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  const checks = [...document.querySelectorAll('.senior-checks input')];
  function progress() {
    const checked=checks.filter(x=>x.checked).length;
    $('senior-progress').textContent=checked+' of '+checks.length+' verified';
    $('senior-progress-bar').value=checked;
  }
  for (const check of checks) check.addEventListener('change',progress);
  $('senior-clear-checks').addEventListener('click',() => { checks.forEach(x=>x.checked=false); progress(); });
  progress();
})();