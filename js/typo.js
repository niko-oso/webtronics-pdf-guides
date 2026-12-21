/* Типограф: короткие предлоги, союзы и частицы привязываются неразрывным пробелом
   к следующему слову, тире — к предыдущему. Работает по всем текстовым узлам. */
(function () {
  var SHORT = 'в|во|с|со|к|ко|у|о|об|обо|на|по|за|из|от|до|для|без|под|при|про|над|и|а|но|не|ни|или|что|как|кто|его|её|их|ей|ли|же|бы|то|это|чем|все|уже|так|вы|мы|он|она|они|их';
  var reShort = new RegExp('(^|[\\s\\u00a0(«])(' + SHORT + ')[ \\t\\n\\r]+', 'gi');
  var reDash = /\s+(—|–)/g;
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) { return /SCRIPT|STYLE/.test(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
  });
  var n;
  while ((n = walker.nextNode())) {
    var t = n.nodeValue, prev;
    do { prev = t; t = t.replace(reShort, function (m, a, w) { return a + w + '\u00a0'; }); } while (t !== prev);
    t = t.replace(reDash, '\u00a0$1');
    n.nodeValue = t;
  }
})();
