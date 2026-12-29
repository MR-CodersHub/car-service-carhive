(function () {
  function getBasePath() {
    var path = window.location.pathname;
    if (path.indexOf('/public/pages/') !== -1 || path.indexOf('/public/auth/') !== -1 || path.indexOf('/auth/admin/') !== -1 || path.indexOf('/auth/user/') !== -1) {
      return '../../';
    }
    return './';
  }

  function renderNavbar() {
    var basePath = getBasePath();

    if (document.querySelector('.dashboard-layout')) {
      var dashHeader = document.querySelector('.dashboard-header');
      if (dashHeader && !dashHeader.querySelector('.nav-toggles')) {
        var themeSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
        var profileDropdown = dashHeader.querySelector('.profile-dropdown');
        if (profileDropdown) {
          profileDropdown.insertAdjacentHTML('beforebegin',
            '<div class="nav-toggles">' +
            '<button class="toggle-btn" id="themeToggle" title="Toggle theme" aria-label="Toggle theme">' + themeSvg + '</button>' +
            '</div>'
          );
        }
      }
      initNavbarEvents();
      if (window.CarHive && window.CarHive.initTheme) {
        window.CarHive.initTheme();
      }
      return;
    }

    var existingHeader = document.querySelector('header.site-header');
    var existingMobile = document.getElementById('mobileMenu');

    var themeSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';

    var headerHTML =
      '<header class="site-header">' +
      '<div class="nav">' +
      '<a href="' + basePath + 'index.html" class="logo"><img src="' + basePath + 'assets/img/logo.png" alt="Car Hive Logo" class="logo-img"><span class="logo-text-group"><span class="logo-brand-title">CAR HIVE</span></span></a>' +
      '<a href="tel:+13125550148" class="nav-call">CALL: +1 (312) 555-0148</a>' +
      '<nav class="navlinks">' +
      '<a href="' + basePath + 'index.html">Home</a>' +
      '<a href="' + basePath + 'public/pages/about.html">About</a>' +
      '<a href="' + basePath + 'public/pages/services.html">Services</a>' +
      '<a href="' + basePath + 'public/pages/blog.html">Blog</a>' +
      '<a href="' + basePath + 'public/pages/contact.html">Contact</a>' +
      '</nav>' +
      '<div class="navcta">' +
      '<a href="' + basePath + 'public/pages/booking.html" class="btn btn-solid nav-book-btn">Book a Visit</a>' +
      '<div class="nav-toggles">' +
      '<button class="toggle-btn" id="themeToggle" title="Toggle theme" aria-label="Toggle theme">' + themeSvg + '</button>' +
      '</div>' +
      '<div class="profile-dropdown">' +
      '<button class="profile-icon" id="profileToggle" aria-label="Account menu" aria-expanded="false" aria-controls="profileDropdown">' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' +
      '</button>' +
      '<div class="dropdown-menu" id="profileDropdown">' +
      '<a href="' + basePath + 'public/auth/login.html"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg> Login</a>' +
      '<a href="' + basePath + 'public/auth/signup.html"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg> Sign Up</a>' +
      '<div class="dropdown-divider"></div>' +
      '<a href="' + basePath + 'auth/user/user-dashboard.html"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg> My Requests</a>' +
      '<a href="' + basePath + 'auth/admin/admin-dashboard.html"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Admin Dashboard</a>' +
      '</div>' +
      '</div>' +
      '<button class="mobile-toggle" id="mobileToggle" aria-label="Menu" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span><span></span></button>' +
      '</div>' +
      '</div>' +
      '</header>';

    var mobileHTML =
      '<div class="mobile-menu" id="mobileMenu">' +
      '<button class="mobile-close" id="mobileClose" aria-label="Close menu">&times;</button>' +
      '<a href="' + basePath + 'index.html">Home</a>' +
      '<a href="' + basePath + 'public/pages/about.html">About</a>' +
      '<a href="' + basePath + 'public/pages/services.html">Services</a>' +
      '<a href="' + basePath + 'public/pages/blog.html">Blog</a>' +
      '<a href="' + basePath + 'public/pages/contact.html">Contact</a>' +
      '<a href="' + basePath + 'public/pages/booking.html" class="btn btn-solid" style="margin-top:12px;">Book a Visit</a>' +
      '</div>';

    if (existingHeader) {
      existingHeader.outerHTML = headerHTML;
    } else {
      document.body.insertAdjacentHTML('afterbegin', headerHTML);
    }

    if (!document.querySelector('.skip-link')) {
      var targetEl = document.getElementById('main-content') || document.querySelector('main, section');
      if (targetEl) {
        if (!targetEl.id) targetEl.id = 'main-content';
        document.body.insertAdjacentHTML('afterbegin', '<a href="#' + targetEl.id + '" class="skip-link">Skip to main content</a>');
      }
    }

    if (existingMobile) {
      existingMobile.outerHTML = mobileHTML;
    } else {
      var headerEl = document.querySelector('header.site-header');
      if (headerEl) {
        headerEl.insertAdjacentHTML('afterend', mobileHTML);
      }
    }

    initNavbarEvents();
    if (window.CarHive && window.CarHive.initTheme) {
      window.CarHive.initTheme();
    }
  }

  function initNavbarEvents() {
    var profileToggle = document.getElementById('profileToggle');
    var profileDropdown = document.getElementById('profileDropdown');
    if (profileToggle && profileDropdown) {
      profileToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = profileDropdown.classList.toggle('active');
        profileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
      document.addEventListener('click', function (e) {
        if (!profileDropdown.contains(e.target) && !profileToggle.contains(e.target)) {
          profileDropdown.classList.remove('active');
          profileToggle.setAttribute('aria-expanded', 'false');
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          profileDropdown.classList.remove('active');
          profileToggle.setAttribute('aria-expanded', 'false');
          var mobileMenuEl = document.getElementById('mobileMenu');
          if (mobileMenuEl && mobileMenuEl.classList.contains('active')) {
            closeMobile(true);
          }
        }
      });
    }

    var mobileToggle = document.getElementById('mobileToggle');
    var mobileMenu = document.getElementById('mobileMenu');
    var mobileClose = document.getElementById('mobileClose');
    if (mobileToggle && mobileMenu) {
      mobileToggle.addEventListener('click', function () {
        mobileMenu.classList.add('active');
        mobileToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
        if (mobileClose) mobileClose.focus();
      });
      if (mobileClose) {
        mobileClose.addEventListener('click', function () { closeMobile(true); });
      }
      mobileMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { closeMobile(false); });
      });
    }

    function closeMobile(restoreFocus) {
      if (mobileMenu) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
        if (mobileToggle) {
          mobileToggle.setAttribute('aria-expanded', 'false');
          if (restoreFocus) mobileToggle.focus();
        }
      }
    }

    var siteHeader = document.querySelector('header.site-header');
    if (siteHeader) {
      var onScroll = function () {
        siteHeader.classList.toggle('scrolled', window.scrollY > 24);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    if (!currentPage || currentPage === '') currentPage = 'index.html';
    document.querySelectorAll('.navlinks a').forEach(function (link) {
      var href = link.getAttribute('href') || '';
      var linkFile = href.split('/').pop();
      var isMatch = (linkFile === currentPage) ||
        (currentPage.indexOf('blog') !== -1 && linkFile.indexOf('blog') !== -1) ||
        (currentPage.indexOf('service') !== -1 && linkFile.indexOf('services') !== -1);
      if (isMatch) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  window.CarHive = window.CarHive || {}; // Car Hive
  window.CarHive.renderNavbar = renderNavbar;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderNavbar);
  } else {
    renderNavbar();
  }
})();