
(function () {
  var base = (document.currentScript && document.currentScript.src || '').replace(/demo\.js.*$/, '');
  var path = location.href.slice(base.length);
  var isAdmin = path.indexOf('admin/') === 0;
  var isLogin = path.indexOf('admin/login') === 0;
  var KEY = 'jumpstate-demo-admin';
  function loggedIn() { try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function setLogin(v) { try { v ? sessionStorage.setItem(KEY, '1') : sessionStorage.removeItem(KEY); } catch (e) {} }

  if (isAdmin && !isLogin && !loggedIn()) { location.replace(base + 'admin/login/'); return; }
  if (isLogin && loggedIn()) { location.replace(base + 'admin/'); return; }

  var en = document.documentElement.lang === 'en';
  var msg = isAdmin ? 'Demó változat: a mentés és a törlés itt nem működik.'
          : en ? 'Demo version: ordering and newsletter sign-up are not active here.'
               : 'Demó változat: a vásárlás és a hírlevél-feliratkozás itt nem működik.';
  var bar = document.createElement('div');
  bar.className = 'demo-banner';
  bar.textContent = isLogin ? 'DEMÓ - belépés: admin / admin'
          : isAdmin ? 'DEMÓ admin felület - a mentés és a törlés itt nem működik'
          : en ? 'DEMO - preview of www.jumpstate.hu' : 'DEMÓ - a www.jumpstate.hu előnézete';
  document.body.insertBefore(bar, document.body.firstChild);

  function toast(text) {
    var t = document.querySelector('.demo-toast') || document.body.appendChild(document.createElement('div'));
    t.className = 'demo-toast'; t.setAttribute('role', 'status'); t.textContent = text;
    clearTimeout(t._h); t._h = setTimeout(function () { t.remove(); }, 5000);
  }

  document.addEventListener('submit', function (e) {
    e.preventDefault(); e.stopPropagation();
    var f = e.target, action = f.action || '';
    if (isLogin) {
      var u = (f.elements.email.value || '').trim(), p = f.elements.password.value;
      if (u === 'admin' && p === 'admin') { setLogin(true); location.href = base + 'admin/'; }
      else toast('Hibás felhasználónév vagy jelszó. (Demó: admin / admin)');
      return;
    }
    if (/admin\/logout\/?$/.test(action)) { setLogin(false); location.href = base + 'admin/login/'; return; }
    toast(msg);
  }, true);
})();
