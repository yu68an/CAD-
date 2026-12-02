/* ============================================================
   文章页：根据正文里的 h2 / h3 自动生成"本篇目录"
   - 小节少于 3 个时不显示目录
   - 页面里没有 JS 也不影响阅读（正文本身就在 HTML 里）
   一般不需要改这个文件。
   ============================================================ */

(function () {
  var article = document.querySelector('.article');
  var toc = document.querySelector('.toc');
  if (!article || !toc) return;

  var heads = Array.prototype.slice.call(article.querySelectorAll('h2, h3'));

  if (heads.length < 3) {
    toc.hidden = true;
    return;
  }

  var ol = document.createElement('ol');

  heads.forEach(function (h, i) {
    if (!h.id) h.id = 'sec-' + (i + 1);

    var li = document.createElement('li');
    if (h.tagName === 'H3') li.className = 'lv3';

    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = (h.textContent || '').trim();
    li.appendChild(a);
    ol.appendChild(li);
  });

  var label = document.createElement('b');
  label.textContent = '本篇目录';

  toc.textContent = '';
  toc.appendChild(label);
  toc.appendChild(ol);
  toc.hidden = false;
})();
