/* Проверка вёрстки: на сколько px контент каждого листа выходит за низ (с запасом под подвал) */
(document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
  var out = [];
  document.querySelectorAll('.sheet').forEach(function (s, i) {
    var pad = s.querySelector('.pad'), last = pad.lastElementChild;
    var limit = s.getBoundingClientRect().bottom - (s.querySelector('.foot') ? 46 : 32);
    out.push('p' + (i + 1) + ':' + Math.round(last.getBoundingClientRect().bottom - limit));
  });
  document.body.setAttribute('data-overflow', out.join(' '));
});
