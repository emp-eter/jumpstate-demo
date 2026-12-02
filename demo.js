
(function () {
  var en = document.documentElement.lang === 'en';
  var msg = en ? 'Demo version: ordering and newsletter sign-up are not active here.'
               : 'Demó változat: a vásárlás és a hírlevél-feliratkozás itt nem működik.';
  var bar = document.createElement('div');
  bar.className = 'demo-banner';
  bar.textContent = en ? 'DEMO - preview of www.jumpstate.hu' : 'DEMÓ - a www.jumpstate.hu előnézete';
  document.body.insertBefore(bar, document.body.firstChild);
  document.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = document.querySelector('.demo-toast') || document.body.appendChild(document.createElement('div'));
    t.className = 'demo-toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    clearTimeout(t._h); t._h = setTimeout(function () { t.remove(); }, 5000);
  }, true);
})();
