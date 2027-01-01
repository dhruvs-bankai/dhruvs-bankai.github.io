/* Dhruv Mehta — Portfolio
   Vanilla JavaScript only. No dependencies. */

(function () {
  'use strict';

  var doc = document;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------ */
  var toggle = doc.querySelector('.nav-toggle');
  var nav = doc.getElementById('primary-nav');

  if (toggle && nav) {
    var closeNav = function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
    };

    var openNav = function () {
      nav.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation menu');
    };

    toggle.addEventListener('click', function () {
      if (toggle.getAttribute('aria-expanded') === 'true') {
        closeNav();
      } else {
        openNav();
      }
    });

    // Close after picking a section
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        closeNav();
      }
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeNav();
        toggle.focus();
      }
    });

    doc.addEventListener('click', function (event) {
      if (nav.classList.contains('open') && !nav.contains(event.target) && !toggle.contains(event.target)) {
        closeNav();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) {
        closeNav();
      }
    });
  }

  /* ------------------------------------------------------------------
     Header shadow after scrolling
     ------------------------------------------------------------------ */
  var header = doc.querySelector('.site-header');

  var onScrollHeader = function () {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  };

  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ------------------------------------------------------------------
     Project cards: expand / collapse details
     ------------------------------------------------------------------ */
  var projectToggles = doc.querySelectorAll('.project-toggle');

  projectToggles.forEach(function (button) {
    button.addEventListener('click', function () {
      var panel = doc.getElementById(button.getAttribute('aria-controls'));
      var card = button.closest('.project');
      var expanded = button.getAttribute('aria-expanded') === 'true';

      button.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (panel) {
        panel.hidden = expanded;
      }
      if (card) {
        card.classList.toggle('open', !expanded);
      }

      var label = button.querySelector('.toggle-label');
      if (label) {
        label.textContent = expanded ? 'Details' : 'Close';
      }
    });
  });

  /* ------------------------------------------------------------------
     Reveal elements on scroll
     ------------------------------------------------------------------ */
  var revealItems = doc.querySelectorAll('[data-reveal]');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) {
      el.classList.add('in-view');
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            // Small stagger for items that enter together
            var siblings = Array.prototype.slice.call(entry.target.parentElement.children).indexOf(entry.target);
            entry.target.style.transitionDelay = Math.min(siblings, 5) * 55 + 'ms';
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     Active navigation link while scrolling
     ------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll('.nav-link'));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute('href');
      return id && id.charAt(0) === '#' ? doc.querySelector(id) : null;
    })
    .filter(Boolean);

  if (sections.length) {
    var setActive = function (id) {
      navLinks.forEach(function (link) {
        var isActive = id !== '' && link.getAttribute('href') === '#' + id;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    var ticking = false;

    var updateActive = function () {
      var probe = window.scrollY + 180;
      var current = '';

      sections.forEach(function (section) {
        var top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) {
          current = section.id;
        }
      });

      // At the very bottom, keep the last section highlighted
      if (window.innerHeight + window.scrollY >= doc.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1].id;
      }

      setActive(current);
    };

    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        updateActive();
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateActive();
  }

  /* ------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------ */
  var year = doc.getElementById('year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
