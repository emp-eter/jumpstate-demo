(function () {
  "use strict";

  // Mobilmenü
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // YouTube: csak kattintásra töltjük be (gyorsabb oldal, nincs süti lejátszás előtt)
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".lite-yt[data-yt]");
    if (!btn) return;
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(btn.dataset.yt) + "?autoplay=1";
    f.title = btn.dataset.title || "YouTube";
    f.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
    f.allowFullscreen = true;
    var wrap = document.createElement("div");
    wrap.className = "lite-yt";
    wrap.appendChild(f);
    btn.replaceWith(wrap);
  });

  // Kosár: darabszám-választás azonnal ment, a "Frissítés" gomb JS nélkül kell csak
  document.querySelectorAll("select[data-autosubmit]").forEach(function (s) {
    var btn = s.form && s.form.querySelector(".js-hide");
    if (btn) btn.hidden = true;
    s.addEventListener("change", function () { s.form.submit(); });
  });
})();

// Mobilon az alsó "Jegyvásárlás" sáv elrejtése, amíg a főoldali nagy gomb látszik
(function () {
  var cta = document.querySelector('.hero-cta'), bar = document.querySelector('.ticket-bar');
  if (!cta || !bar || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (entries) {
    bar.classList.toggle('is-hidden', entries[0].isIntersecting);
  }).observe(cta);
})();
