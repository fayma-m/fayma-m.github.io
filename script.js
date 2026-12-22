/* Progressive enhancements; the HTML remains readable with JavaScript disabled. */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  const navLinks = [...nav.querySelectorAll('a')];
  function closeMenu() {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
  menu.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); }
  });
  // Highlight the section currently nearest the sticky navigation.
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href')));
  let scheduled = false;
  function updateActiveNav() {
    scheduled = false;
    const header = document.querySelector('.site-header').offsetHeight;
    const marker = header + 75;
    let active = sections[0];
    sections.forEach(s => { if (s.getBoundingClientRect().top <= marker) active = s; });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) active = sections.at(-1);
    navLinks.forEach(a => {
      const selected = a.hash === '#' + active.id;
      a.classList.toggle('active', selected);
      if (selected) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  function queueNav() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateActiveNav); }
  }
  window.addEventListener('scroll', queueNav, {passive:true});
  window.addEventListener('resize', queueNav);
  updateActiveNav();

  // Filtering searches the actual journal records in index.html, not books or reports.
  const articles = [...document.querySelectorAll('#publication-list .publication')];
  const search = document.getElementById('publication-search');
  const year = document.getElementById('year-filter');
  const clear = document.getElementById('clear-filters');
  const count = document.getElementById('publication-count');
  const more = document.getElementById('show-more');
  const empty = document.getElementById('no-results');
  const pageSize = 6;
  let expanded = false;
  const years = [...new Set(articles.map(a => a.dataset.year))].sort((a,b) => Number(b)-Number(a));
  years.forEach(y => { const option = document.createElement('option'); option.value = y; option.textContent = y; year.append(option); });
  document.querySelector('.filters').hidden = false;
  function normalize(value) { return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
  function render() {
    const words = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    const filtered = articles.filter(a => (!year.value || a.dataset.year === year.value) && words.every(w => normalize(a.textContent + ' ' + a.dataset.keywords).includes(w)));
    const isFiltering = !!(words.length || year.value);
    const visible = expanded || isFiltering ? filtered : filtered.slice(0, pageSize);
    const shown = new Set(visible);
    articles.forEach(a => { a.hidden = !shown.has(a); });
    count.textContent = `Showing ${visible.length} of ${filtered.length} journal ${filtered.length === 1 ? 'article' : 'articles'}` + (isFiltering ? ` (${articles.length} total)` : '');
    empty.hidden = filtered.length !== 0;
    more.hidden = isFiltering || filtered.length <= pageSize;
    more.textContent = expanded ? 'Show fewer publications' : `Show all ${articles.length} publications`;
    queueNav();
  }
  search.addEventListener('input',render);
  year.addEventListener('change',render);
  clear.addEventListener('click',() => {search.value='';year.value='';expanded=false;render();search.focus();});
  more.addEventListener('click',() => {
    expanded = !expanded;
    render();
    if (!expanded) document.getElementById('publications').scrollIntoView({block:'start'});
  });
  render();
  document.getElementById('copyright-year').textContent = new Date().getFullYear();
})();
