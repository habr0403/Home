// Keep the portal for switching pages. Build local links from sections and live tabs.
(() => {
  const find = selector => document.querySelector(selector);
  const bar = find('.portal-bar');
  const desktop = matchMedia('(min-width: 1150px) and (min-height: 500px)');
  const page = Object.keys({
    home:1, resources:1, benefits:1, meetings:1, activities:1, employment:1, next:1, senior:1
  }).find(name => document.body.classList.contains('photo-page-' + name));
  const sections = {
    home: [['globalSearchForm','Search the hub'], ['dashboard-heading','Explore resources'],
      ['home-scenes-heading','Across Minnesota'], ['verify-heading','Verify information']],
    resources: [['category-heading','Choose a category'], ['directory','Find resources'],
      ['guided-start','Where to start'], ['tools','Housing directory PDF'], ['tracker','My tracker']],
    benefits: [['benefit-search','Search by need'], ['matcher','Benefit matcher'],
      ['programs','Browse programs'], ['documents','Document checklist'], ['roadmap','Application roadmap'], ['faq','Common questions']],
    meetings: [['approaches','Meeting types','.intro-section'], ['directory','Find a meeting'],
      ['pathways','Compare pathways'], ['first-meeting','First meeting guide'], ['sources','Official sources']],
    activities: [['activity-search','Search & filters','.search-panel'], ['explore','Explore by experience'],
      ['recovery','Recovery community'], ['directory','All activities']],
    employment: [['stats','Directory totals']],
    next: [['tool-deck-heading','Choose a tool']],
    senior: [['senior-start','Choose a starting point'], ['senior-directory','Resource directory'], ['senior-funding','Paying for housing & care'], ['senior-planning','Plan the transition'], ['senior-checklist','Placement checklist']]
  };
  if (!bar || !page) return;
  const old = find('.directory-jump');
  const rail = document.createElement('aside');
  rail.className = 'section-rail';
  rail.setAttribute('aria-label','Page navigation and controls');
  rail.innerHTML = '<button type="button" class="rail-toggle" aria-controls="rail-body" aria-expanded="false">On this page <span aria-hidden="true">+</span></button><div id="rail-body"><div class="rail-title">On this page</div><nav aria-label="On this page"></nav></div>';
  bar.after(rail);
  const body = rail.querySelector('#rail-body');
  const nav = rail.querySelector('nav');
  const toggle = rail.querySelector('button');
  const rows = [];
  function add(id, label, target, control) {
    if (!target) return;
    const link = document.createElement('a');
    link.href = '#' + id;
    link.textContent = label;
    nav.append(link);
    rows.push({link, target, control});
    return link;
  }
  const start = find('body > header') || find('main');
  if (!start.id) start.id = 'overview';
  add(start.id,'Overview',start);
  add('current-sources','Current official sources',find('#current-sources'));
  for (const [id,label,selector] of sections[page]) {
    const target = find(selector || '#' + id);
    if (selector && target) target.id = id;
    const link = add(id,label,target);
    if (id === 'tracker' && find('#trackerCount')) link.append(find('#trackerCount'));
    if (id === 'tools') {
      for (const tab of document.querySelectorAll('.tool-tabs [role=tab]'))
        add(tab.id,tab.textContent,find('.tool-tabs'),tab);
    }
  }
  for (const tab of document.querySelectorAll('#tabs [data-section]'))
    add('jobs-' + tab.dataset.section,tab.textContent,find('#tabs'),tab);
  for (const tab of document.querySelectorAll('#nav a'))
    add(tab.hash.slice(1),tab.textContent,find('#content'),tab);
  if (old) {
    const extra = document.createElement('div');
    extra.className = 'rail-actions';
    extra.append(...old.querySelectorAll('nav button, nav [download], :scope > label, :scope > select, :scope > button'));
    body.append(extra);
    old.remove();
  }
  document.body.classList.add('has-sections');
  function expand(open) {
    toggle.setAttribute('aria-expanded',String(open));
    toggle.firstElementChild.textContent = open ? '−' : '+';
    body.hidden = !desktop.matches && !open;
  }
  expand(false);
  desktop.addEventListener('change', () => expand(false));
  toggle.onclick = () => expand(body.hidden);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !desktop.matches && !body.hidden) {
      expand(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', e => {
    if (!rail.contains(e.target) || e.target.closest('a, .rail-actions button')) expand(false);
  });
  rail.addEventListener('focusout', e => {
    if (e.relatedTarget && !rail.contains(e.relatedTarget)) expand(false);
  });
  const height = () => bar.offsetHeight + toggle.offsetHeight;
  function measure() {
    document.documentElement.style.setProperty('--portal-height',bar.offsetHeight+'px');
    document.documentElement.style.setProperty('--section-offset',(height()+14)+'px');
  }
  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(bar);
  observer.observe(toggle);
  const selected = row => !row.control || row.control.matches('[aria-selected=true],[aria-pressed=true],[aria-current=page]');
  let current;
  function highlight() {
    let active = rows[0];
    let nearest = -Infinity;
    const bottom = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    for (const row of rows) {
      const y = row.target.getBoundingClientRect().top;
      if (selected(row) && (y <= height()+48 || bottom) && y >= nearest) {
        active = row;
        nearest = y;
      }
    }
    if (current === active) return;
    current?.link.removeAttribute('aria-current');
    active.link.setAttribute('aria-current','location');
    current = active;
  }
  function go(row,focus) {
    if (row.control && page !== 'next' && !selected(row)) row.control.click();
    expand(false);
    const target = row.target;
    if (row === rows[0]) window.scrollTo(0,0);
    else target.scrollIntoView({block:'start'});
    if (focus) {
      target.tabIndex = -1;
      target.focus({preventScroll:true});
    }
    highlight();
  }
  function route() {
    const row = rows.find(r => r.link.hash === location.hash);
    if (row) go(row,false);
  }
  nav.addEventListener('click', e => {
    const row = rows.find(r => r.link.contains(e.target));
    if (!row || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (location.hash !== row.link.hash) {
      if (page === 'next' && row.control) {
        location.hash = row.link.hash;
        return;
      }
      history.pushState(null,'',row.link.hash);
    }
    go(row,true);
  });
  window.addEventListener('hashchange',route);
  window.addEventListener('scroll',highlight,{passive:true});
  document.addEventListener('click', () => requestAnimationFrame(highlight));
  highlight();
  if (location.hash) route();
})();
