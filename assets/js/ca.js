/* ==========================================================================
   Current Affairs — list renderer
   Each page declares itself with <body data-page="th-explained">, loads its
   data file, and this script draws the list with the desk's own components.
   Pages whose entries should open a web search set data-link="google".
   ========================================================================== */
(function () {
  'use strict';

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  var CHUNK = 120;

  var LINK_MODE = (document.body.getAttribute('data-link') || 'source').toLowerCase();

  function monthName(key) {
    if (!key) return 'Undated';
    var p = key.split('-');
    return MONTHS[parseInt(p[1], 10) - 1] + ' ' + p[0];
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function urlFor(r) {
    if (r.q) {
      return 'https://www.google.com/search?q=' + encodeURIComponent(r.q);
    }
    if (LINK_MODE === 'google') {
      return 'https://www.google.com/search?q=' + encodeURIComponent(r.title);
    }
    return r.url || '#';
  }

  function dayLabel(r) {
    if (r.dateLabel) return r.dateLabel;
    if (!r.date) return '';
    var d = new Date(r.date + 'T00:00:00');
    if (isNaN(d)) return r.date;
    return d.getDate() + ' ' + MONTHS[d.getMonth()].slice(0, 3) + ' ' + d.getFullYear();
  }

  /* Entries are grouped by month when they have dates, by subject when not. */
  function groupKey(r) {
    return r.month || r.subject || '';
  }

  function groupLabel(r) {
    return r.month ? monthName(r.month) : (r.subject || '');
  }

  function itemHTML(r, showSubject) {
    var href = urlFor(r);
    var tags = [];
    if (r.subject && showSubject !== false) {
      tags.push('<span class="tag tag--accent">' + esc(r.subject) + '</span>');
    }
    if (r.section) tags.push('<span class="tag">' + esc(r.section) + '</span>');
    if (r.precision === 'Approximate') tags.push('<span class="tag tag--warning">approx. date</span>');
    if (r.linkNote) tags.push('<span class="tag tag--warning">' + esc(r.linkNote) + '</span>');
    var label = r.linkLabel || (LINK_MODE === 'google' ? 'Google' : 'Source');
    tags.push('<a class="ca-src" href="' + esc(href) + '" target="_blank" rel="noopener">' +
      esc(label) + ' \u2197</a>');

    var when = dayLabel(r);
    var sub = r.month ? monthName(r.month) : (LINK_MODE === 'google' ? '' : '');
    var whenHTML = when
      ? '<div class="ca-when">' + esc(when) +
        (sub ? '<span class="ca-month-name">' + esc(sub) + '</span>' : '') + '</div>'
      : '';

    return '<article class="ca-item' + (whenHTML ? '' : ' ca-item--bare') + '">' +
      whenHTML +
      '<div class="ca-body">' +
      '<h3 class="ca-title"><a href="' + esc(href) + '" target="_blank" rel="noopener">' +
      esc(r.title) + '</a></h3>' +
      (r.summary ? '<p class="ca-summary">' + esc(r.summary) + '</p>' : '') +
      '<div class="ca-tags">' + tags.join('') + '</div>' +
      '</div></article>';
  }

  function init() {
    var key = document.body.getAttribute('data-page');
    if (!key) return;

    var all = (window.CA_DATA && window.CA_DATA[key]) || [];
    var list = document.getElementById('list');
    var q = document.getElementById('q');
    var monthSel = document.getElementById('month');
    var subjSel = document.getElementById('subject');
    var kindSel = document.getElementById('kind');
    var countEl = document.getElementById('count');
    var moreBtn = document.getElementById('more');
    var moreHint = document.getElementById('more-hint');
    if (!list || !all.length) return;

    var months = {}, subjects = {}, kinds = {};
    all.forEach(function (r) {
      if (r.month) months[r.month] = (months[r.month] || 0) + 1;
      if (r.subject) subjects[r.subject] = (subjects[r.subject] || 0) + 1;
      if (r.kind) kinds[r.kind] = (kinds[r.kind] || 0) + 1;
    });

    /* A page that carries more than one feed (news analysis and editorials)
       can offer a second select, #kind, keyed on the entry's kind. */
    var kindLabels = {};
    all.forEach(function (r) {
      if (r.kind && r.kindLabel) kindLabels[r.kind] = r.kindLabel;
    });

    function fill(sel, map, label, sortDesc) {
      var keys = Object.keys(map).sort();
      if (sortDesc) keys.reverse();
      if (keys.length < 2) { sel.remove(); return null; }
      keys.forEach(function (k) {
        var o = document.createElement('option');
        o.value = k;
        o.textContent = (label === 'month' ? monthName(k) : k) + ' (' + map[k] + ')';
        sel.appendChild(o);
      });
      return sel;
    }

    if (monthSel) monthSel = fill(monthSel, months, 'month', true);
    if (subjSel) subjSel = fill(subjSel, subjects, 'subject', false);
    if (kindSel) {
      var kindKeys = Object.keys(kinds);
      if (kindKeys.length < 2) {
        kindSel.remove();
        kindSel = null;
      } else {
        kindKeys.forEach(function (k) {
          var o = document.createElement('option');
          o.value = k;
          o.textContent = (kindLabels[k] || k) + ' (' + kinds[k] + ')';
          kindSel.appendChild(o);
        });
      }
    }

    var showSubject = Object.keys(subjects).length > 1;
    var needle = '';
    var filtered = all;
    var shown = 0;

    function paint(reset) {
      // reset draws the first chunk; every click after that adds the next one
      shown = reset ? Math.min(filtered.length, CHUNK)
                    : Math.min(filtered.length, shown + CHUNK);

      var html = '', lastGroup = null, inGroup = false;
      var groupByMonth = !!filtered.length && !!filtered[0].month;
      var m = monthSel ? monthSel.value : '';
      var s = subjSel ? subjSel.value : '';
      var skipDivider = (groupByMonth && m) || (!groupByMonth && s);

      for (var i = 0; i < shown; i++) {
        var r = filtered[i];
        var g = groupKey(r);
        // Every run of entries is wrapped in a group: the header (when one is
        // shown) spans the full width, and the entries inside it lay out in
        // columns on a wide screen and in one column on a phone.
        var startsGroup = skipDivider ? i === 0 : g !== lastGroup;
        if (startsGroup) {
          if (inGroup) html += '</div></section>';
          inGroup = true;
          lastGroup = g;
          html += '<section class="ca-group">' +
            (skipDivider ? '' : '<h2 class="ca-month">' + esc(groupLabel(r)) + '</h2>') +
            '<div class="ca-group-body">';
        }
        html += itemHTML(r, showSubject);
      }
      if (inGroup) html += '</div></section>';
      list.innerHTML = html || '<p class="ca-summary" style="padding:1.5rem">Nothing matches ' +
        'that filter. Clear the search box or pick another subject.</p>';

      if (moreBtn) {
        var left = filtered.length - shown;
        moreBtn.hidden = left <= 0;
        moreBtn.textContent = left > 0 ? 'Show ' + Math.min(CHUNK, left) + ' more' : '';
        if (moreHint) {
          moreHint.hidden = left <= 0;
          moreHint.textContent = shown.toLocaleString() + ' of ' +
            filtered.length.toLocaleString() + ' shown';
        }
      }
    }

    function apply() {
      var m = monthSel ? monthSel.value : '';
      var s = subjSel ? subjSel.value : '';
      var k = kindSel ? kindSel.value : '';
      filtered = all.filter(function (r) {
        if (m && r.month !== m) return false;
        if (s && r.subject !== s) return false;
        if (k && r.kind !== k) return false;
        if (needle) {
          var hay = (r.title + ' ' + (r.summary || '') + ' ' + (r.subject || '') + ' ' +
            (r.section || '') + ' ' + (r.kindLabel || '')).toLowerCase();
          if (hay.indexOf(needle) === -1) return false;
        }
        return true;
      });
      if (countEl) {
        countEl.innerHTML = '<strong>' + filtered.length + '</strong> of ' + all.length + ' entries';
      }
      paint(true);
    }

    var timer;
    if (q) {
      q.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          needle = q.value.trim().toLowerCase();
          apply();
        }, 140);
      });
    }
    [monthSel, subjSel, kindSel].forEach(function (el) {
      if (el) el.addEventListener('change', apply);
    });
    if (moreBtn) {
      moreBtn.addEventListener('click', function () { paint(false); });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && q && document.activeElement !== q) {
        e.preventDefault();
        q.focus();
      }
    });

    apply();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
