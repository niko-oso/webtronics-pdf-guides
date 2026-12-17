/* Бесшовный фон: все страницы — окна в одну общую «ленту» высотой N×1123 px.
   Пятна, лежащие на стыке страниц, продолжаются на соседней без смещения.
   Конфиг задаётся в HTML до подключения: window.BG = { glows: [...], blobs: [...], extra: [...] }
   Координаты — в системе ленты (x от левого края листа, y от верха первой страницы). */
(function () {
  var cfg = window.BG || { glows: [], blobs: [], extra: [] };
  var sheets = document.querySelectorAll('.sheet');
  sheets.forEach(function (sheet, i) {
    var bg = sheet.querySelector('.bg');
    if (!bg) return;
    var h = sheet.getBoundingClientRect().height;
    var html = '<div class="strip" style="top:' + (-i * h) + 'px;height:' + (sheets.length * h) + 'px">';
    (cfg.glows || []).forEach(function (g) {
      html += '<div class="glow glow--' + g.c + '" style="left:' + (g.x - g.r) + 'px;top:' + (g.y - g.r) + 'px;width:' + (g.r * 2) + 'px;height:' + (g.r * 2) + 'px"></div>';
    });
    (cfg.blobs || []).forEach(function (b) {
      html += '<div class="sblob" style="left:' + (b.x - b.w / 2) + 'px;top:' + (b.y - b.h / 2) + 'px;width:' + b.w + 'px;height:' + b.h + 'px;transform:rotate(' + (b.rot || 0) + 'deg)"></div>';
    });
    html += '</div>';
    (cfg.extra || []).forEach(function (e) { if (e.page === i) html += e.html; });
    bg.innerHTML = html;
  });
})();
