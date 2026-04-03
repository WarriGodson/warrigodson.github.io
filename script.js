/* ============================================================
   GODSON WARRI — Portfolio script.js
   Handles: mobile nav, active nav highlighting,
            skill bar animation, smooth scroll offset
   No dependencies — vanilla JS only
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     Mobile nav toggle
  ---------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile nav when any link is tapped
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close mobile nav when clicking outside
  document.addEventListener('click', function (e) {
    if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* ----------------------------------------------------------
     Active nav link on scroll (IntersectionObserver)
  ---------------------------------------------------------- */
  var sections    = document.querySelectorAll('section[id]');
  var navLinkEls  = document.querySelectorAll('.nav-link');

  var sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinkEls.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + entry.target.id) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    {
      root: null,
      rootMargin: '-45% 0px -45% 0px',
      threshold: 0,
    }
  );

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  /* ----------------------------------------------------------
     Skill bar animation (animate width when scrolled into view)
  ---------------------------------------------------------- */
  var skillFills = document.querySelectorAll('.skill-fill');

  var skillObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el    = entry.target;
          var level = el.getAttribute('data-level');
          el.style.width = level + '%';
          skillObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.15 }
  );

  skillFills.forEach(function (fill) {
    skillObserver.observe(fill);
  });

  /* ----------------------------------------------------------
     Smooth scroll with offset for fixed navbar (60px)
  ---------------------------------------------------------- */
  var NAV_HEIGHT = 68; // px — slightly more than nav height

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - NAV_HEIGHT;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ----------------------------------------------------------
     Contact form: basic feedback on submit
  ---------------------------------------------------------- */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      var action = contactForm.getAttribute('action') || '';
      if (action.indexOf('YOUR_FORM_ID') !== -1) {
        e.preventDefault();
        // Form not yet configured — fall back to mailto
        var name     = document.getElementById('name').value;
        var emailVal = document.getElementById('email').value;
        var msg      = document.getElementById('message').value;
        var body     = encodeURIComponent('From: ' + name + ' <' + emailVal + '>\n\n' + msg);
        window.location.href = 'mailto:contact@warrigodson.site?subject=Portfolio+Contact&body=' + body;
      }
    });
  }

})();
