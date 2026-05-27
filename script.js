/* ==========================================================================
   A COMMON MEASURE — Shared scripts (runs on all three pages)
   ========================================================================== */

// ---- STICKY NAV BORDER ----
const nav = document.getElementById('site-nav');
if (nav) {
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });
}

// ---- MENU OVERLAY ----
const overlay  = document.getElementById('menu-overlay');
const openBtn  = document.getElementById('menu-open');
const closeBtn = document.getElementById('menu-close');

function openMenu() {
  overlay.classList.add('open');
  openBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  closeBtn.focus();
}

function closeMenu() {
  overlay.classList.remove('open');
  openBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  openBtn.focus();
}

if (openBtn)  openBtn.addEventListener('click', openMenu);
if (closeBtn) closeBtn.addEventListener('click', closeMenu);

window.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && overlay && overlay.classList.contains('open')) {
    closeMenu();
  }
});

// ---- ACCORDION (homepage only) ----
var accordion = document.getElementById('accordion');
if (accordion) {
  var rows = Array.from(accordion.querySelectorAll('.acc-row'));

  function openRow(row) {
    var body  = row.querySelector('.acc-body');
    var inner = row.querySelector('.acc-inner');
    var btn   = row.querySelector('.acc-trigger');
    row.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    body.style.maxHeight = inner.scrollHeight + 'px';
  }

  function closeRow(row) {
    var body = row.querySelector('.acc-body');
    var btn  = row.querySelector('.acc-trigger');
    row.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    body.style.maxHeight = '0';
  }

  // Default: first row open
  openRow(rows[0]);

  rows.forEach(function (row) {
    row.querySelector('.acc-trigger').addEventListener('click', function () {
      var isOpen = row.classList.contains('open');
      rows.forEach(closeRow);
      if (!isOpen) openRow(row);
    });
  });
}
