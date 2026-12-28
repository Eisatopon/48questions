/* 48Questions path page: progress in localStorage under q48:<slug> = {uid: 1}. */
(function () {
  var D = JSON.parse(document.getElementById('d').textContent), KEY = 'q48:' + D.slug, done = {};
  try { done = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {} }
  var $ = function (s) { return document.querySelectorAll(s); };
  function update() {
    var k = 0, next = 0;
    D.uids.forEach(function (u, i) { if (done[u]) k++; else if (!next) next = i + 1; });
    $('.cell').forEach(function (c, i) {
      var on = !!done[c.dataset.u]; c.classList.toggle('on', on);
      c.setAttribute('aria-label', 'Problem ' + (i + 1) + (on ? ', solved' : ''));
    });
    $('.prob').forEach(function (li) {
      var on = !!done[li.dataset.u]; li.classList.toggle('done', on);
      li.querySelector('input').checked = on;
    });
    $('.stepcount').forEach(function (s) {
      var a = +s.dataset.step * 12, n = 0;
      for (var i = a; i < a + 12; i++) if (done[D.uids[i]]) n++;
      s.textContent = n ? '· ' + n + ' / 12' + (n === 12 ? ' ✓' : '') : '';
    });
    document.getElementById('count').textContent = k + ' of 48 solved';
    document.getElementById('bar').style.width = (k / 48 * 100) + '%';
    document.getElementById('tcount').textContent = k + '/48';
    var nx = document.getElementById('next');
    if (k === 48) { nx.href = '#p48'; nx.firstChild.nodeValue = 'All 48 solved! '; }
    else if (k) { nx.href = '#p' + next; nx.firstChild.nodeValue = 'Next unsolved: problem ' + next + ' '; }
    else { nx.href = '#p1'; nx.firstChild.nodeValue = 'Start at problem 1 '; }
  }
  document.getElementById('main').addEventListener('change', function (ev) {
    var c = ev.target; if (!c.dataset || !c.dataset.u) return;
    if (c.checked) done[c.dataset.u] = 1; else delete done[c.dataset.u];
    save(); update();
  });
  document.getElementById('reset').addEventListener('click', function () {
    if (!Object.keys(done).length) return;
    if (window.confirm('Clear your progress on this path?')) { done = {}; save(); update(); }
  });
  document.getElementById('random').addEventListener('click', function () {
    var first = D.uids.findIndex(function (u) { return !done[u]; });
    if (first < 0) first = Math.floor(Math.random() * 48);
    var s = Math.floor(first / 12), pool = [];
    for (var i = s * 12; i < s * 12 + 12; i++) if (!done[D.uids[i]]) pool.push(i + 1);
    if (!pool.length) for (var j = 1; j <= 48; j++) pool.push(j);
    var n = pool[Math.floor(Math.random() * pool.length)], el = document.getElementById('p' + n);
    history.replaceState(null, '', '#p' + n); el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  });
  var top = document.getElementById('totop'), board = document.getElementById('board');
  function onScroll() { top.classList.toggle('show', board.getBoundingClientRect().bottom < 0); }
  window.addEventListener('scroll', onScroll, { passive: true });
  update(); onScroll();
})();
