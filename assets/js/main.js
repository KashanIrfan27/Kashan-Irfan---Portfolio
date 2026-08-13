// ---- MOBILE NAV ----
var burger = document.getElementById('burger');
var drawer = document.getElementById('navDrawer');
if (burger && drawer) {
  burger.addEventListener('click', function () {
    burger.classList.toggle('open');
    drawer.classList.toggle('open');
  });
  document.querySelectorAll('.drawer-link').forEach(function (link) {
    link.addEventListener('click', function () {
      burger.classList.remove('open');
      drawer.classList.remove('open');
    });
  });
}

// ---- GALLERY FILTER ----
document.querySelectorAll('.tab').forEach(function (btn) {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.tab').forEach(function (t) { t.classList.remove('active'); });
    btn.classList.add('active');
    var filter = btn.getAttribute('data-filter');
    document.querySelectorAll('.gi').forEach(function (item) {
      item.style.display = (filter === 'all' || item.getAttribute('data-cat') === filter) ? '' : 'none';
    });
  });
});

// ---- LIGHTBOX ----
var lb = document.getElementById('lb');
var lbImg = document.getElementById('lbImg');
var lbCap = document.getElementById('lbCap');
var lbClose = document.getElementById('lbClose');

document.querySelectorAll('.gi').forEach(function (item) {
  item.addEventListener('click', function () {
    var img = item.querySelector('img');
    var title = item.querySelector('.gi-title');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = title ? title.textContent : '';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
function closeLb() {
  lb.classList.remove('open');
  document.body.style.overflow = '';
}
lbClose.addEventListener('click', closeLb);
lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });

// ---- SCROLL REVEAL ----
var obs = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('vis'); });
}, { threshold: 0.08 });
document.querySelectorAll('.rev').forEach(function (el) { obs.observe(el); });

// ---- LOG STRIP: duplicate content for seamless marquee loop ----
var logTrack = document.getElementById('logTrack');
if (logTrack) {
  logTrack.innerHTML += logTrack.innerHTML;
}
