// =====================================================
// TRUHLÁŘSTVÍ BUREŠ — interaktivita
// =====================================================
(function () {
  'use strict';

  // ---------- Otevírací doba: timezone-korektní engine (vzor z stavebniny-u-tety) ----------
  // Žádná knihovna. Počítá se podle reálného českého času, ne podle času návštěvníka.
  var WEEK = [null, [7, 0, 16, 0], [7, 0, 16, 0], [7, 0, 16, 0], [7, 0, 16, 0], [7, 0, 16, 0], null];
  // index 0 = neděle ... 6 = sobota. Po–Pá 7–16, So/Ne zavřeno (jen po telefonické dohodě).
  var HOLIDAYS = [
    { d: '2026-01-01', closed: true },
    { d: '2026-04-06', closed: true },
    { d: '2026-05-01', closed: true },
    { d: '2026-05-08', closed: true },
    { d: '2026-12-24', closed: true },
    { d: '2026-12-25', closed: true },
    { d: '2026-12-26', closed: true }
  ];
  var DAY_ACC = ['v neděli', 'v pondělí', 'v úterý', 've středu', 've čtvrtek', 'v pátek', 'v sobotu'];

  function pragueNow() {
    var parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Prague', year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date()).map(function (x) { return [x.type, x.value]; })
    );
    var iso = parts.year + '-' + parts.month + '-' + parts.day;
    var dow = new Date(iso + 'T12:00:00Z').getUTCDay();
    return { iso: iso, dow: dow, mins: +parts.hour * 60 + +parts.minute };
  }

  function addDays(iso, n) {
    var d = new Date(iso + 'T12:00:00Z');
    d.setUTCDate(d.getUTCDate() + n);
    return { iso: d.toISOString().slice(0, 10), dow: d.getUTCDay() };
  }

  function hoursFor(iso, dow) {
    var h = HOLIDAYS.filter(function (x) { return x.d === iso; })[0];
    if (h) return h.closed ? null : WEEK[dow];
    return WEEK[dow];
  }

  function fmt(h, m) { return h + ':' + String(m).padStart(2, '0'); }

  function renderStatus() {
    var badge = document.getElementById('status-badge');
    var text = document.getElementById('status-text');
    if (!badge || !text) return;

    var now = pragueNow();
    var r = hoursFor(now.iso, now.dow);
    var openNow = r && now.mins >= r[0] * 60 + r[1] && now.mins < r[2] * 60 + r[3];

    badge.classList.remove('is-open', 'is-closed');
    badge.classList.add(openNow ? 'is-open' : 'is-closed');

    if (openNow) {
      var closesIn = r[2] * 60 + r[3] - now.mins;
      text.textContent = closesIn <= 60
        ? 'Otevřeno · zavíráme za ' + closesIn + ' min'
        : 'Otevřeno do ' + fmt(r[2], r[3]);
    } else {
      // najdi nejbližší další otevírací den
      var next = null;
      for (var i = 1; i <= 8 && !next; i++) {
        var d = addDays(now.iso, i);
        var x = hoursFor(d.iso, d.dow);
        if (x) next = { label: i === 1 ? 'zítra' : DAY_ACC[d.dow], from: x[0], fromM: x[1] };
      }
      text.textContent = next
        ? 'Zavřeno · otevíráme ' + next.label + ' od ' + fmt(next.from, next.fromM)
        : 'Zavřeno';
    }
  }

  renderStatus();
  setInterval(renderStatus, 60000);

  // ---------- Navigace: pozadí při scrollu ----------
  var navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function () {
    navbar.classList.toggle('is-scrolled', window.scrollY > 40);
  });

  // ---------- Mobilní menu ----------
  var toggle = document.getElementById('nav-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  toggle.addEventListener('click', function () {
    var open = mobileMenu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Zavřít menu' : 'Otevřít menu');
  });
  mobileMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      mobileMenu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ---------- Galerie: dependency-free (vzor z erikaffe) ----------
  var galleryImages = [
    { src: 'https://images.unsplash.com/photo-1631396326838-de37e5f8bcbc?w=1000&q=75&auto=format&fit=crop', alt: 'Dílna truhlářství s nářadím a rozpracovaným kusem' },
    { src: 'https://images.unsplash.com/photo-1597960194599-22929afc25b1?w=1000&q=75&auto=format&fit=crop', alt: 'Detail práce s dřevem v dílně' },
    { src: 'https://images.unsplash.com/photo-1544691560-fc2053d97726?w=1000&q=75&auto=format&fit=crop', alt: 'Hotový kus nábytku z masivního dřeva' },
    { src: 'https://images.unsplash.com/photo-1497218770144-3fea6dbc33fe?w=1000&q=75&auto=format&fit=crop', alt: 'Dřevěný nábytek v interiéru' },
    { src: 'https://images.unsplash.com/photo-1470342495351-a5f90c5011cd?w=1000&q=75&auto=format&fit=crop', alt: 'Detail truhlářského spoje' },
    { src: 'https://images.unsplash.com/photo-1553051021-9f94520a6cad?w=1000&q=75&auto=format&fit=crop', alt: 'Dřevěný nábytek na míru' }
  ];

  var galleryImg = document.getElementById('gallery-image');
  var galleryCurrent = document.getElementById('gallery-current');
  var galleryViewport = document.getElementById('gallery-viewport');
  var galleryTotalEl = document.getElementById('gallery-total');
  if (galleryTotalEl) galleryTotalEl.textContent = galleryImages.length;

  var index = 0;

  function showImage(i) {
    index = (i + galleryImages.length) % galleryImages.length;
    galleryImg.classList.add('is-fading');
    var next = galleryImages[index];
    var preload = new Image();
    preload.src = next.src;
    preload.onload = preload.onerror = function () {
      galleryImg.src = next.src;
      galleryImg.alt = next.alt;
      galleryImg.classList.remove('is-fading');
      galleryCurrent.textContent = index + 1;
    };
  }

  if (galleryViewport) {
    showImage(0);
    document.getElementById('gallery-prev').addEventListener('click', function () { showImage(index - 1); });
    document.getElementById('gallery-next').addEventListener('click', function () { showImage(index + 1); });

    galleryViewport.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); showImage(index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); showImage(index + 1); }
    });

    var touchX = null;
    galleryViewport.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    galleryViewport.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) showImage(dx > 0 ? index - 1 : index + 1);
      touchX = null;
    }, { passive: true });

    [1, galleryImages.length - 1].forEach(function (offset) {
      var img = new Image();
      img.src = galleryImages[offset].src;
    });
  }

  // ---------- Scroll reveal: JS jen přepíná třídu ----------
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
