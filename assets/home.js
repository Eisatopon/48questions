/* 48Questions home: shows the progress of every path; the board shows the first path and links into it. */
(function () {
  var D = JSON.parse(document.getElementById('d').textContent);
  function get(s) { try { return JSON.parse(localStorage.getItem('q48:' + s) || '{}') || {}; } catch (e) { return {}; } }
  Object.keys(D.paths).forEach(function (slug) {
    var P = D.paths[slug], done = get(slug), k = 0, next = 0;
    P.uids.forEach(function (u, i) { if (done[u]) k++; else if (!next) next = i + 1; });
    var st = document.querySelector('.strip[data-slug="' + slug + '"]');
    if (st) st.querySelectorAll('i').forEach(function (b, i) { b.classList.toggle('on', !!done[P.uids[i]]); });
    var tag = document.querySelector('.tag[data-slug="' + slug + '"]');
    if (tag && k) tag.textContent = k === 48 ? '48 / 48 ✓' : k + ' / 48 · next #' + next;
    if (slug === D.first) {
      document.querySelectorAll('.board .cell').forEach(function (c, i) {
        var on = !!done[c.dataset.u]; c.classList.toggle('on', on);
        c.setAttribute('aria-label', 'Problem ' + (i + 1) + (on ? ', solved' : ''));
      });
      document.getElementById('count').textContent = k + ' of 48 solved';
      document.getElementById('bar').style.width = (k / 48 * 100) + '%';
    }
  });
})();
