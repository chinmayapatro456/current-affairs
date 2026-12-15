/* Current Affairs — list renderer.
   Every page shares this file. The page declares itself with
   <body data-page="th-explained"> and supplies its data global. */
(function () {
  'use strict';

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];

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

  function dayLabel(r) {
    if (r.dateLabel) return r.dateLabel;
    if (!r.date) return 'Undated';
    var d = new Date(r.date + 'T00:00:00');
    if (isNaN(d)) return r.date;
    return d.getDate() + ' ' + MONTHS[d.getMonth()].slice(0, 3) + ' ' + d.getFullYear();
  }

  function entryHTML(r) {
    var tags = [];
    if (r.subject) tags.push('<span class="tag subject">' + esc(r.subject) + '</span>');
    if (r.section) tags.push('<span class="tag">' + esc(r.section) + '</span>');
    if (r.precision === 'Approximate') tags.push('<span class="tag">approx. date</span>');
    if (r.linkNote) tags.push('<span class="tag">' + esc(r.linkNote) + '</span>');
    tags.push('<a class="src" href="' + esc(r.url) + '" target="_blank" rel="noopener">source \u2197</a>');

    return '<article class="entry">' +
      '<div class="when">' + esc(dayLabel(r)) +
      '<span class="yr">' + esc(monthName(r.month)) + '</span></div>' +
      '<div><h2><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' +
      esc(r.title) + '</a></h2>' +
      (r.summary ? '<p>' + esc(r.summary) + '</p>' : '') +
      '<div class="tags">' + tags.join('') + '</div></div></article>';
  }

  function init() {
    var key = document.body.getAttribute('data-page');
    if (!key) return;

    var all = (window.CA_DATA && window.CA_DATA[key]) || [];
    var list = document.getElementById('list');
    var q = document.getElementById('q');
    var monthSel = document.getElementById('month');
    var subjSel = document.getElementById('subject');
    var countEl = document.getElementById('count');
    if (!list) return;

    if (!all.length) return; // the page ships a static empty state

    // ---- build the month and subject menus from the data
    var months = {}, subjects = {};
    all.forEach(function (r) {
      if (r.month) months[r.month] = (months[r.month] || 0) + 1;
      if (r.subject) subjects[r.subject] = (subjects[r.subject] || 0) + 1;
    });

    if (monthSel) {
      Object.keys(months).sort().reverse().forEach(function (m) {
        var o = document.createElement('option');
        o.value = m; o.textContent = monthName(m) + ' (' + months[m] + ')';
        monthSel.appendChild(o);
      });
    }
    if (subjSel) {
      var subjKeys = Object.keys(subjects).sort();
      if (subjKeys.length < 2) {
        subjSel.remove();          // nothing to choose between
        subjSel = null;
      } else {
        subjKeys.forEach(function (s) {
          var o = document.createElement('option');
          o.value = s; o.textContent = s + ' (' + subjects[s] + ')';
          subjSel.appendChild(o);
        });
      }
    }

    var needle = '';
    function render() {
      var m = monthSel ? monthSel.value : '';
      var s = subjSel ? subjSel.value : '';
      var rows = all.filter(function (r) {
        if (m && r.month !== m) return false;
        if (s && r.subject !== s) return false;
        if (needle) {
          var hay = (r.title + ' ' + r.summary + ' ' + r.subject + ' ' + (r.section || '')).toLowerCase();
          if (hay.indexOf(needle) === -1) return false;
        }
        return true;
      });

      var html = '', lastMonth = null;
      rows.forEach(function (r) {
        if (!m && r.month !== lastMonth) {
          lastMonth = r.month;
          html += '<h2 class="month-divider">' + esc(monthName(r.month)) + '</h2>';
        }
        html += entryHTML(r);
      });

      list.innerHTML = html || '<p class="nojs">Nothing matches that filter. Clear the search box or pick another month.</p>';
      if (countEl) {
        countEl.textContent = rows.length + ' of ' + all.length + ' entries';
      }
    }

    var timer;
    if (q) {
      q.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          needle = q.value.trim().toLowerCase();
          render();
        }, 120);
      });
    }
    [monthSel, subjSel].forEach(function (el) {
      if (el) el.addEventListener('change', render);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && q && document.activeElement !== q) {
        e.preventDefault(); q.focus();
      }
    });

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
