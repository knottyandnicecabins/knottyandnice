/* Shared site script: builds the header and footer on every page, and fills in
   the phone number and email so they are not plain text in the page source.
   Edit the menu once in nav() and the header and footer both update. */
(function () {
  // Contact details are kept in pieces so simple scrapers can't read them.
  var PHONE = ['501', '520', '0053'];
  var MAIL = ['knottyandnicebb', 'gmail.com'];   // email split at the @

  var path = location.pathname;
  function cur(name) { return path.indexOf(name) > -1 ? ' aria-current="page"' : ''; }

  function nav(b) {
    return '<nav class="sitenav" aria-label="Main">' +
      '<a href="' + b + 'index.html"' + (/\/(index\.html)?$/.test(path) ? ' aria-current="page"' : '') + '>Home</a>' +
      '<a href="' + b + 'cabins/overcliff.html"' + cur('overcliff') + '>OVERCLIFF</a>' +
      '<a href="' + b + 'cabins/rustic.html"' + cur('rustic') + '>RUSTIC</a>' +
      '<a href="' + b + 'cabins/sunrise.html"' + cur('sunrise') + '>SUNRISE</a>' +
      '<a href="' + b + 'index.html#contact">Contact</a>' +
      '</nav>';
  }

  var h = document.getElementById('site-header');
  if (h) {
    var b = h.getAttribute('data-base') || '';
    h.outerHTML =
      '<header class="nav"><div class="wrap navrow">' +
        '<a class="logolink" href="' + b + 'index.html">' +
          '<picture class="logo-normal">' +
            '<source media="(max-width:560px)" srcset="' + b + 'images/knottyandnice-icon-header.jpg" width="115" height="50">' +
            '<img class="logo" src="' + b + 'images/knottyandnice-logo-header.jpg" alt="Knotty &amp; Nice" width="186" height="50">' +
          '</picture>' +
          '<picture class="logo-hover" aria-hidden="true">' +
            '<source media="(max-width:560px)" srcset="' + b + 'images/knottyandnice-icon-header-02.jpg">' +
            '<img class="logo" src="' + b + 'images/knottyandnice-logo-header-02.jpg" alt="" height="50">' +
          '</picture>' +
        '</a>' +
        '<button class="menubtn" type="button" aria-expanded="false" aria-controls="main-menu"><span class="bars" aria-hidden="true"></span><span>Menu</span></button>' +
        nav(b).replace('<nav class="sitenav"', '<nav id="main-menu" class="sitenav"') +
      '</div></header>';

    // Rollover images: only switch if the -02 files actually exist.
    var hov = document.querySelector('.logo-hover img');
    if (hov) {
      var link = hov.closest('.logolink');
      var ok = function () { link.classList.add('has-hover'); };
      var bad = function () { var p = hov.closest('picture'); if (p) p.remove(); };
      hov.addEventListener('load', ok);
      hov.addEventListener('error', bad);
      if (hov.complete) { if (hov.naturalWidth) ok(); else bad(); }
    }

    // Drop-down menu: when the menu cannot fit on one line next to the logo,
    // header.nav gets the class "is-collapsed" and the menu becomes a button.
    var hd = document.querySelector('header.nav');
    var row = hd.querySelector('.navrow');
    var menu = hd.querySelector('.sitenav');
    var btn = hd.querySelector('.menubtn');
    var logoLink = hd.querySelector('.logolink');
    function setOpen(open) {
      hd.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    function fit() {
      hd.classList.remove('is-collapsed');
      setOpen(false);
      var cs = getComputedStyle(row);
      var avail = row.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var gap = parseFloat(cs.columnGap) || 32;
      if (logoLink.offsetWidth + gap + menu.offsetWidth > avail) hd.classList.add('is-collapsed');
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!hd.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!hd.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setOpen(false); btn.focus(); } });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fit, 60); });
    window.addEventListener('load', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    fit();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var f = document.getElementById('site-footer');
    if (f) {
      var fb = f.getAttribute('data-base') || '';
      var thanks = f.hasAttribute('data-thanks');
      f.outerHTML =
        '<footer><div class="wrap">' +
          (thanks ? '<h2 class="thanks">Thank you.</h2>' : '') +
          '<div class="footrow">' +
            '<div class="footbrand">' +
              '<img class="footicon" src="' + fb + 'images/knottyandnice-icon-header.jpg" alt="" width="115" height="50">' +
              '<span>&copy; Knotty &amp; Nice Cabins. ' + new Date().getFullYear() + '</span>' +
            '</div>' +
            nav(fb) +
          '</div>' +
        '</div></footer>';
    }

    var tel = 'tel:+1' + PHONE.join('');
    var addr = MAIL[0] + '@' + MAIL[1];
    function fill(attr, html) {
      var els = document.querySelectorAll('[' + attr + ']');
      for (var i = 0; i < els.length; i++) els[i].innerHTML = html;
    }
    fill('data-phone', '<a href="' + tel + '">' + PHONE.join('-') + '</a>');
    fill('data-email', '<a href="mailto:' + addr + '">' + addr + '</a>');
    fill('data-call', '<a href="' + tel + '">Call</a>');
    fill('data-mail', '<a href="mailto:' + addr + '">email</a>');
  });
})();
