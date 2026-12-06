document.addEventListener('DOMContentLoaded', function () {
  // Theme toggle button
  var lightToggle = document.getElementById('light-toggle');
  if (lightToggle) {
    lightToggle.addEventListener('click', function () {
      window.toggleThemeSetting();
    });
  }

  // Mobile navbar collapse
  var toggler = document.querySelector('.navbar-toggler');
  var navMenu = document.getElementById('navbarNav');
  if (toggler && navMenu) {
    toggler.addEventListener('click', function () {
      var open = navMenu.classList.toggle('show');
      toggler.classList.toggle('collapsed', !open);
      toggler.setAttribute('aria-expanded', String(open));
    });
  }

  // "N more authors": click to reveal the remaining authors with a typing effect
  document.querySelectorAll('.more-authors').forEach(function (el) {
    var shortText = el.textContent;
    var fullText = el.getAttribute('data-authors');
    var expanded = false;
    var timer = null;

    function toggle() {
      var target = expanded ? shortText : fullText;
      expanded = !expanded;
      el.removeAttribute('title');
      window.clearInterval(timer);
      var pos = 0;
      timer = window.setInterval(function () {
        pos += 1;
        el.innerHTML = target.substring(0, pos);
        if (pos >= target.length) window.clearInterval(timer);
      }, 10);
    }

    el.addEventListener('click', toggle);
    el.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    });
  });

  // Click-to-zoom publication previews
  if (window.mediumZoom) {
    var zoomBackground = function () {
      return getComputedStyle(document.documentElement).getPropertyValue('--global-bg-color').trim() + 'ee';
    };
    var zoom = window.mediumZoom('[data-zoomable]', { background: zoomBackground(), margin: 24 });
    zoom.on('open', function () {
      zoom.update({ background: zoomBackground() });
    });
  }

  // Back-to-top button
  var backToTop = document.createElement('button');
  backToTop.id = 'back-to-top';
  backToTop.type = 'button';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
  document.body.appendChild(backToTop);
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function updateBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 300);
  }

  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();
});
