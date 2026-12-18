/* ==========================================================================
   Site-wide search — a button in the header opens a palette that searches
   every source page at once. The eleven data files are fetched on the first
   open, not on page load, so the pages themselves stay as light as before.
   ========================================================================== */
(function () {
  'use strict';

  var SOURCES = [
    { key: 'th-editorials', label: 'TH Editorials' },
    { key: 'th-science', label: 'TH Science' },
    { key: 'th-explained', label: 'TH Explained' },
    { key: 'ie-editorials', label: 'IE Editorials' },
    { key: 'ie-explained', label: 'IE Explained' },
    { key: 'ie-essentials', label: 'IE Essentials' },
    { key: 'pib-backgrounders', label: 'PIB Backgrounders' },
    { key: 'vajiram-ca', label: 'Vajiram CA' },
    { key: 'insights-ca', label: 'Insights CA' },
    { key: 'drishti-ca', label: 'Drishti CA' },
    { key: 'key-words', label: 'Key Words' }
  ];

  var LIMIT = 40;
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];

  /* Where the site root is, taken from this script's own URL, so the same
     file works from index.html and from a subdirectory page. */
  var script = document.currentScript;
  if (!script) {
    var tags = document.getElementsByTagName('script');
    for (var i = tags.length - 1; i >= 0; i--) {
      if (/assets\/js\/search\.js/.test(tags[i].src)) { script = tags[i]; break; }
    }
  }
  if (!script) return;

  var ROOT = script.src.replace(/assets\/js\/search\.js.*$/, '');
  var VER = (script.src.match(/[?&]v=([^&]+)/) || [])[1];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function monthName(key) {
    if (!key) return '';
    var p = key.split('-');
    var m = MONTHS[parseInt(p[1], 10) - 1];
    return m ? m + ' ' + p[0] : '';
  }

  function dayLabel(r) {
    if (r.dateLabel) return r.dateLabel;
    if (!r.date) return '';
    var d = new Date(r.date + 'T00:00:00');
    if (isNaN(d)) return r.date;
    return d.getDate() + ' ' + MONTHS[d.getMonth()].slice(0, 3) + ' ' + d.getFullYear();
  }

  /* Same link rule the list pages use: a stored URL wins, then a search
     query, then the title on Google. */
  function urlFor(r) {
    if (r.url) return r.url;
    return 'https://www.google.com/search?q=' + encodeURIComponent(r.q || r.title);
  }

  /* ---------------------------------------------------------------------
     Data — loaded on demand
     --------------------------------------------------------------------- */
  var records = null;
  var loading = null;

  function loadScript(key) {
    return new Promise(function (resolve) {
      if (window.CA_DATA && window.CA_DATA[key]) return resolve();
      var el = document.createElement('script');
      el.src = ROOT + 'data/' + key + '.js' + (VER ? '?v=' + VER : '');
      el.async = true;
      el.onload = resolve;
      el.onerror = resolve; /* a missing file must not freeze the panel */
      document.head.appendChild(el);
    });
  }

  function buildIndex() {
    var out = [];
    SOURCES.forEach(function (s) {
      var rows = (window.CA_DATA && window.CA_DATA[s.key]) || [];
      rows.forEach(function (r) {
        if (!r || !r.title) return;
        var summary = r.summary || '';
        out.push({
          key: s.key,
          label: s.label,
          page: ROOT + s.key + '/',
          title: r.title,
          summary: summary,
          subject: r.subject || '',
          section: r.section || '',
          date: dayLabel(r) || (r.month ? monthName(r.month) : ''),
          month: r.month || (r.date ? String(r.date).slice(0, 7) : ''),
          url: urlFor(r),
          hay: (r.title + ' ' + summary + ' ' + (r.subject || '') + ' ' +
            (r.section || '') + ' ' + (r.q || '')).toLowerCase()
        });
      });
    });
    records = out;
    return out;
  }

  function loadAll() {
    if (loading) return loading;
    loading = Promise.all(SOURCES.map(function (s) {
      return loadScript(s.key);
    })).then(function () {
      return buildIndex();
    });
    return loading;
  }

  /* ---------------------------------------------------------------------
     Search
     --------------------------------------------------------------------- */
  function termsOf(query) {
    return query.toLowerCase().split(/\s+/).filter(Boolean);
  }

  function search(query) {
    var terms = termsOf(query);
    if (!terms.length || !records) return [];
    var phrase = query.toLowerCase().replace(/\s+/g, ' ');
    var hits = [];

    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      var hay = r.hay;
      var ok = true;
      for (var t = 0; t < terms.length; t++) {
        if (hay.indexOf(terms[t]) === -1) { ok = false; break; }
      }
      if (!ok) continue;

      var title = r.title.toLowerCase();
      var subject = r.subject.toLowerCase();
      var section = r.section.toLowerCase();
      var score = 0;
      if (title.indexOf(phrase) !== -1) score += 120;
      if (title.indexOf(terms[0]) === 0) score += 40;
      for (t = 0; t < terms.length; t++) {
        if (title.indexOf(terms[t]) !== -1) score += 12;
        if (subject.indexOf(terms[t]) !== -1) score += 5;
        if (section.indexOf(terms[t]) !== -1) score += 2;
      }
      r.score = score;
      hits.push(r);
    }

    hits.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return String(b.month).localeCompare(String(a.month));
    });
    return hits;
  }

  function highlight(text, terms) {
    var lower = text.toLowerCase();
    var ranges = [];
    terms.forEach(function (term) {
      var from = 0, idx;
      while ((idx = lower.indexOf(term, from)) !== -1) {
        ranges.push([idx, idx + term.length]);
        from = idx + term.length;
      }
    });
    if (!ranges.length) return esc(text);

    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [ranges[0]];
    for (var i = 1; i < ranges.length; i++) {
      var last = merged[merged.length - 1];
      if (ranges[i][0] <= last[1]) last[1] = Math.max(last[1], ranges[i][1]);
      else merged.push(ranges[i]);
    }

    var out = '', pos = 0;
    merged.forEach(function (rg) {
      out += esc(text.slice(pos, rg[0])) + '<mark>' + esc(text.slice(rg[0], rg[1])) + '</mark>';
      pos = rg[1];
    });
    return out + esc(text.slice(pos));
  }

  function snippet(r, terms) {
    var text = r.summary;
    if (!text) return '';
    var lower = text.toLowerCase();
    var at = -1;
    for (var i = 0; i < terms.length && at === -1; i++) at = lower.indexOf(terms[i]);
    if (at === -1) at = 0;
    var start = Math.max(0, at - 60);
    var end = Math.min(text.length, at + 170);
    var piece = (start > 0 ? '\u2026 ' : '') + text.slice(start, end) +
      (end < text.length ? ' \u2026' : '');
    return highlight(piece, terms);
  }

  /* ---------------------------------------------------------------------
     The button, and the panel it opens
     --------------------------------------------------------------------- */
  var ui = null;
  var lastFocus = null;
  var active = -1;
  var hits = [];

  function icon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="11" cy="11" r="7"></circle><path d="m20.5 20.5-4.6-4.6"></path></svg>';
  }

  function addButton() {
    var actions = document.querySelector('.site-nav .nav-actions');
    if (!actions || actions.querySelector('[data-search-open]')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-search';
    btn.setAttribute('data-search-open', '');
    btn.setAttribute('aria-label', 'Search all sources');
    btn.setAttribute('title', 'Search all sources \u2014 Ctrl K');
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.innerHTML = icon();
    actions.insertBefore(btn, actions.firstChild);
  }

  function buildPanel() {
    var wrap = document.createElement('div');
    wrap.className = 'site-search';
    wrap.innerHTML =
      '<div class="site-search-backdrop" data-search-close></div>' +
      '<div class="site-search-panel" role="dialog" aria-modal="true" ' +
        'aria-label="Search all current-affairs sources">' +
        '<div class="site-search-field">' +
          icon() +
          '<label class="sr-only" for="site-search-input">Search all sources</label>' +
          '<input type="search" id="site-search-input" class="site-search-input" ' +
            'placeholder="Search every source \u2014 titles, takeaways, subjects" ' +
            'autocomplete="off" spellcheck="false" aria-controls="site-search-results">' +
          '<button type="button" class="site-search-close" data-search-close ' +
            'aria-label="Close search">Esc</button>' +
        '</div>' +
        '<p class="site-search-status" id="site-search-status" role="status" aria-live="polite"></p>' +
        '<ul class="site-search-results" id="site-search-results" role="listbox" ' +
          'aria-label="Search results"></ul>' +
        '<p class="site-search-foot">' +
          '<span><kbd>\u2191</kbd><kbd>\u2193</kbd> move</span>' +
          '<span><kbd>Enter</kbd> open</span>' +
          '<span><kbd>Esc</kbd> close</span>' +
        '</p>' +
      '</div>';
    document.body.appendChild(wrap);

    ui = {
      wrap: wrap,
      panel: wrap.querySelector('.site-search-panel'),
      input: wrap.querySelector('#site-search-input'),
      status: wrap.querySelector('#site-search-status'),
      results: wrap.querySelector('#site-search-results')
    };

    ui.input.addEventListener('input', render);
    ui.input.addEventListener('keydown', onKey);
    Array.prototype.forEach.call(wrap.querySelectorAll('[data-search-close]'), function (el) {
      el.addEventListener('click', close);
    });
    ui.results.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
    });
  }

  function totalCount() {
    return records ? records.length : 0;
  }

  function countText(n) {
    return n.toLocaleString('en-IN');
  }

  function render() {
    if (!ui) return;
    var query = ui.input.value.trim();
    active = -1;

    if (!records) {
      ui.results.innerHTML = '';
      ui.status.textContent = 'Loading entries\u2026';
      return;
    }
    if (!query) {
      hits = [];
      ui.results.innerHTML = '';
      ui.status.textContent = countText(totalCount()) + ' entries across ' +
        SOURCES.length + ' sources. Start typing.';
      return;
    }

    var terms = termsOf(query);
    hits = search(query);

    if (!hits.length) {
      ui.results.innerHTML = '';
      ui.status.textContent = 'Nothing matches \u201c' + query + '\u201d. Try fewer words.';
      return;
    }

    ui.status.textContent = hits.length === 1
      ? '1 entry matches'
      : countText(hits.length) + ' entries match';

    var html = '';
    var shown = Math.min(hits.length, LIMIT);
    for (var i = 0; i < shown; i++) {
      var r = hits[i];
      var meta = '<span class="sr-source">' + esc(r.label) + '</span>' +
        (r.date ? '<span class="sr-date">' + esc(r.date) + '</span>' : '') +
        (r.subject ? '<span class="sr-subject">' + esc(r.subject) + '</span>' : '');
      var snip = snippet(r, terms);
      html += '<li class="sr-item" role="option" aria-selected="false" data-i="' + i + '">' +
        '<a class="sr-link" href="' + esc(r.url) + '" target="_blank" rel="noopener">' +
        '<span class="sr-meta">' + meta + '</span>' +
        '<span class="sr-title">' + highlight(r.title, terms) + '</span>' +
        (snip ? '<span class="sr-snippet">' + snip + '</span>' : '') +
        '</a></li>';
    }
    if (hits.length > shown) {
      html += '<li class="sr-more" aria-hidden="true">' +
        'Showing the best ' + shown + ' of ' + countText(hits.length) +
        '. Add a word to narrow it down.</li>';
    }
    ui.results.innerHTML = html;
    ui.results.scrollTop = 0;
  }

  function moveActive(delta) {
    var items = ui.results.querySelectorAll('.sr-item');
    if (!items.length) return;
    if (active >= 0 && items[active]) {
      items[active].setAttribute('aria-selected', 'false');
      items[active].classList.remove('is-active');
    }
    active = (active + delta + items.length) % items.length;
    var el = items[active];
    el.setAttribute('aria-selected', 'true');
    el.classList.add('is-active');
    if (el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  }

  function openFirst() {
    var items = ui.results.querySelectorAll('.sr-item');
    var el = active >= 0 ? items[active] : items[0];
    if (!el) return;
    var link = el.querySelector('a');
    if (link) window.open(link.href, '_blank', 'noopener');
    close();
  }

  function onKey(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); moveActive(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveActive(-1); }
    else if (e.key === 'Enter') { e.preventDefault(); openFirst(); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
  }

  function open() {
    if (!ui) buildPanel();
    lastFocus = document.activeElement;
    ui.wrap.classList.add('is-open');
    document.body.classList.add('site-search-open');
    var btn = document.querySelector('[data-search-open]');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    ui.input.focus();
    ui.input.select();

    if (!records) {
      render();
      loadAll().then(function () {
        if (ui.wrap.classList.contains('is-open')) render();
      });
    } else {
      render();
    }
  }

  function close() {
    if (!ui) return;
    ui.wrap.classList.remove('is-open');
    document.body.classList.remove('site-search-open');
    var btn = document.querySelector('[data-search-open]');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function onDocKey(e) {
    var isK = (e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey);
    if (isK) {
      e.preventDefault();
      if (ui && ui.wrap.classList.contains('is-open')) close();
      else open();
      return;
    }
    if (e.key === 'Escape' && ui && ui.wrap.classList.contains('is-open')) {
      e.preventDefault();
      close();
    }
  }

  function init() {
    addButton();
    var btn = document.querySelector('[data-search-open]');
    if (btn) btn.addEventListener('click', open);
    document.addEventListener('keydown', onDocKey);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
