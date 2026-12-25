/* ClearDesk — cleardesk.co.nz
   Vanilla JS. No libraries. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Rotating announcement bar ---------- */
  var noticeMessages = [
  {
    "market": "NZ",
    "text": "15 January 2027: GST returns and payments are due for taxable periods ending 30 November. Check the filing period that applies to your business.",
    "url": "https://www.ird.govt.nz/index/key-dates"
  },
  {
    "market": "NZ",
    "text": "30 November 2026: Business.govt.nz released a free 12-month Cash Flow Forecaster. SMEs can test monthly cash-in and cash-out, tax settings and what-if scenarios, then download the forecast.",
    "url": "https://www.business.govt.nz/browse-our-resource-library/cash-flow-forecaster"
  },
  {
    "market": "NZ",
    "text": "Christmas 2026 and New Year 2027 payroll: pay at least time-and-a-half for public-holiday hours worked. An alternative holiday usually applies if it is a normal working day. Check which day each employee observes.",
    "url": "https://www.employment.govt.nz/news-and-updates/what-employers-and-employees-need-to-know-this-holiday-season"
  },
  {
    "market": "NZ",
    "text": "22 December 2026: Stats NZ's September-quarter economic snapshot reports fuel prices fell from the June quarter but remained higher than a year earlier. Annual inflation was 3.7%, unemployment was 5.7%, and retail activity rose 2.2% from the previous quarter.",
    "url": "https://www.stats.govt.nz/publications/"
  },
  {
    "market": "NZ",
    "text": "For paydays from 25 December 2026 to 15 January 2027, file employment information within 2 working days after 15 January if filing online, or 10 if filing on paper. Payment dates are unchanged.",
    "url": "https://www.ird.govt.nz/updates/news-folder/2026/end-of-year-closedown-and-payment-dates-over-the-holiday-season"
  },
  {
    "market": "UAE",
    "text": "Corporate Tax Small Business Relief did not end in 2026. The Ministry of Finance extended it to tax periods ending by 31 December 2029. Eligible businesses with revenue of AED 3 million or less may elect for relief, subject to conditions.",
    "url": "https://mof.gov.ae/en/news/ministry-of-finance-announces-extension-of-small-business-relief-for-corporate-tax-purposes-until-31-december-2029/"
  },
  {
    "market": "UAE",
    "text": "31 December 2026: private-sector establishments with 50 or more workers must meet their 2026 Emiratisation target. MoHRE says the second-half requirement is an additional 1% growth in Emiratis employed in skilled jobs.",
    "url": "https://mohre.gov.ae/en/media-center/news/30/10/2026/mohre-calls-on-private-sector-to-fast-track-emiratisation-efforts-achieve-targets-before-end-of"
  },
  {
    "market": "UAE",
    "text": "From 1 January 2027: VAT input-tax recovery for cash-paid supplies is subject to AED 100,000 per-supply and AED 1,000,000 aggregate thresholds over any 12 consecutive months. Cash is not banned; anti-splitting and payment-evidence rules apply.",
    "url": "https://mof.gov.ae/en/news/ministry-of-finance-issues-decision-setting-out-financial-threshold-and-controls-governing-input-tax-recovery-for-cash-payments/"
  },
  {
    "market": "UAE",
    "text": "28 December 2026: the FTA lists a VAT return deadline for affected registrants. Check the tax period assigned to your business and confirm the filing and payment position in EmaraTax.",
    "url": "https://tax.gov.ae/en/announcements.aspx"
  },
  {
    "market": "UAE",
    "text": "21 December 2026: the Ministry of Finance expanded e-invoicing exclusions. They include board-member duties and imports through a VAT-registered goods import agent where customs value is no more than AED 1,000 and customs clearance occurs by 30 June 2027. Other conditions and exclusions apply.",
    "url": "https://mof.gov.ae/en/news/ministry-of-finance-issues-a-decision-to-introduce-amendments-to-the-electronic-invoicing-system-provisions-to-address-specific-business-scenarios/"
  }
];
  var pageMarket = document.body && document.body.getAttribute('data-market');
  var noticePath = window.location.pathname;
  if (/(^|\/)uae(\/|$)/.test(noticePath)) pageMarket = 'uae';
  else if (/(^|\/)nz(\/|$)/.test(noticePath) || noticePath === '/' || noticePath === '/index.html') pageMarket = 'nz';
  if (pageMarket === 'nz' || pageMarket === 'uae') {
    noticeMessages = noticeMessages.filter(function (message) {
      return message.market.toLowerCase() === pageMarket;
    });
  }

  /* Keep the complete NZ service range discoverable across older and newer page headers. */
  if (pageMarket === 'nz') {
    var mobileServices = document.querySelector('.mobile-nav-body h4 + ul');
    var nzServiceLinks = [
      ['/nz/accounting-firms/', 'Support for accounting firms', 'Confidential capacity behind your practice'],
      ['/nz/website-development/', 'Website development', 'Practical, mobile-friendly business websites'],
      ['/nz/social-media-marketing/', 'Social media marketing', 'Useful content and a consistent presence'],
      ['/nz/ai-integration/', 'AI integration advice', 'Safer, practical help for everyday admin']
    ];
    if (mobileServices) {
      nzServiceLinks.forEach(function (service) {
        if (!mobileServices.querySelector('a[href="' + service[0] + '"]')) {
          var item = document.createElement('li');
          item.innerHTML = '<a href="' + service[0] + '">' + service[1] + '</a>';
          mobileServices.appendChild(item);
        }
      });
    }
    var desktopServices = document.querySelector('.site-header .dropdown');
    if (desktopServices) {
      nzServiceLinks.forEach(function (service) {
        if (!desktopServices.querySelector('a[href="' + service[0] + '"]')) {
          var desktopItem = document.createElement('li');
          desktopItem.innerHTML = '<a href="' + service[0] + '"><b>' + service[1] + '</b><span>' + service[2] + '</span></a>';
          desktopServices.appendChild(desktopItem);
        }
      });
    }
  }
  var firstHeader = document.querySelector('.site-header');
  if (firstHeader && !document.querySelector('.announcement-rotator')) {
    var notice = document.createElement('div');
    notice.className = 'announcement-rotator';
    notice.setAttribute('role', 'region');
    notice.setAttribute('aria-label', 'ClearDesk updates');
    notice.innerHTML = '<div class="container announcement-inner">' +
      '<span class="announcement-kicker">Business Updates</span>' +
      '<span class="announcement-copy">' +
        '<span class="announcement-market"></span>' +
        '<a class="announcement-text"></a>' +
      '</span>' +
      '<button class="announcement-next announcement-toggle" type="button" aria-label="Next business update">Next</button>' +
      '<button class="announcement-toggle" type="button" aria-label="Pause rotating updates">Pause</button>' +
      '<small class="announcement-disclaimer">General information; check your circumstances and official guidance.</small>' +
      '</div>';
    firstHeader.parentNode.insertBefore(notice, firstHeader);

    var noticeCopy = notice.querySelector('.announcement-copy');
    var noticeMarket = notice.querySelector('.announcement-market');
    var noticeText = notice.querySelector('.announcement-text');
    var noticeToggle = notice.querySelector('.announcement-toggle:not(.announcement-next)');
    var noticeIndex = 0;
    var noticeTimer;
    var noticePaused = reduced;

    function showNotice(index, immediate) {
      noticeIndex = (index + noticeMessages.length) % noticeMessages.length;
      var message = noticeMessages[noticeIndex];
      var updateMessage = function () {
        noticeMarket.textContent = message.market;
        noticeMarket.className = 'announcement-market market-' + message.market.toLowerCase();
        noticeText.textContent = message.text;
        noticeText.href = message.url;
        noticeText.setAttribute('aria-label', message.market + ': ' + message.text + ' Read official guidance.');
      };
      if (immediate || reduced) {
        updateMessage();
        noticeCopy.classList.add('is-visible');
        return;
      }
      noticeCopy.classList.remove('is-visible');
      window.setTimeout(function () {
        updateMessage();
        noticeCopy.classList.add('is-visible');
      }, 220);
    }

    function startNotices() {
      window.clearInterval(noticeTimer);
      notice.classList.remove('is-running');
      void notice.offsetWidth;
      if (noticePaused || notice.contains(document.activeElement) || notice.matches(':hover')) return;
      notice.classList.add('is-running');
      noticeTimer = window.setInterval(function () {
        showNotice(noticeIndex + 1, false);
      }, 8000);
    }

    showNotice(0, true);
    startNotices();
    function syncNoticeControl() {
      notice.classList.toggle('is-paused', noticePaused);
      noticeToggle.textContent = noticePaused ? 'Resume' : 'Pause';
      noticeToggle.setAttribute('aria-label', noticePaused ? 'Resume rotating updates' : 'Pause rotating updates');
    }
    syncNoticeControl();
    noticeToggle.addEventListener('click', function () {
      noticePaused = !noticePaused;
      syncNoticeControl();
      startNotices();
    });
    notice.querySelector('.announcement-next').addEventListener('click', function () {
      showNotice(noticeIndex + 1, true);
      startNotices();
    });
    notice.addEventListener('focusin', startNotices);
    notice.addEventListener('focusout', function () { window.setTimeout(startNotices, 0); });
    notice.addEventListener('mouseenter', startNotices);
    notice.addEventListener('mouseleave', startNotices);
  }

  /* ---------- Sticky header shadow ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 8) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Desktop dropdowns ---------- */
  var items = document.querySelectorAll('.nav-item');
  Array.prototype.forEach.call(items, function (item) {
    var btn = item.querySelector('.nav-link');
    var dropdown = item.querySelector('.dropdown');
    /* Normal navigation anchors must keep their native click behaviour. */
    if (!btn || !dropdown || btn.tagName.toLowerCase() !== 'button') return;
    var closeTimer;

    var open = function () {
      clearTimeout(closeTimer);
      Array.prototype.forEach.call(items, function (o) {
        if (o !== item) {
          o.classList.remove('open');
          var b = o.querySelector('.nav-link');
          if (b) b.setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    };
    var close = function () {
      item.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    };

    item.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', function () {
      closeTimer = setTimeout(close, 140);
    });
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (item.classList.contains('open')) close(); else open();
    });
    item.addEventListener('focusout', function (e) {
      if (!item.contains(e.relatedTarget)) close();
    });
  });

  /* Mark the current page without changing normal link behaviour. */
  Array.prototype.forEach.call(document.querySelectorAll('.nav-page-link'), function (link) {
    try {
      if (new URL(link.href, window.location.href).pathname === window.location.pathname) {
        link.classList.add('current');
        link.setAttribute('aria-current', 'page');
      }
    } catch (error) {}
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    Array.prototype.forEach.call(items, function (o) {
      o.classList.remove('open');
      var b = o.querySelector('.nav-link');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
    if (drawer && drawer.classList.contains('open')) closeDrawer();
  });

  /* ---------- Mobile drawer ---------- */
  var drawer = document.getElementById('mobileNav');
  var burger = document.getElementById('burger') || document.querySelector('.burger');
  var drawerClose = document.getElementById('mobileNavClose') || document.querySelector('.nav-close');
  var lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('nav-open');
    if (burger) burger.setAttribute('aria-expanded', 'true');
    var first = drawer.querySelector('button, a');
    if (first) first.focus();
    document.addEventListener('keydown', trapFocus);
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('nav-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    document.removeEventListener('keydown', trapFocus);
    if (lastFocus) lastFocus.focus();
  }
  function trapFocus(e) {
    if (e.key !== 'Tab' || !drawer) return;
    var f = drawer.querySelectorAll('a[href], button:not([disabled])');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  if (burger) burger.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawer) {
    Array.prototype.forEach.call(drawer.querySelectorAll('a'), function (a) {
      a.addEventListener('click', closeDrawer);
    });
  }

  /* ---------- Subtle reveal on scroll ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.section .card, .animate-in'), function (el, index) {
    el.classList.add('reveal');
    el.style.transitionDelay = Math.min(index % 4, 3) * 70 + 'ms';
  });
  var revealables = document.querySelectorAll('.reveal');
  if (revealables.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(revealables, function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      Array.prototype.forEach.call(revealables, function (el) { io.observe(el); });
    }
  }

  /* ---------- Mobile quick-reading experience ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.section .prose'), function (prose, index) {
    if (prose.hasAttribute('data-full-text') || prose.textContent.trim().length < 680 || prose.classList.contains('mobile-readable')) return;
    prose.classList.add('mobile-readable', 'is-collapsed');
    if (!prose.id) prose.id = 'mobile-details-' + (index + 1);
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'mobile-read-toggle';
    toggle.textContent = 'Show full details';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', prose.id);
    toggle.addEventListener('click', function () {
      var collapsed = prose.classList.toggle('is-collapsed');
      toggle.textContent = collapsed ? 'Show full details' : 'Show less';
      toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      if (collapsed) prose.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
    prose.appendChild(toggle);
  });

  Array.prototype.forEach.call(document.querySelectorAll('.section .grid.g3, .section .grid.g4'), function (grid) {
    var cards = Array.prototype.filter.call(grid.children, function (child) {
      return child.classList.contains('card');
    });
    if (cards.length < 3) return;
    grid.classList.add('mobile-card-rail');
    var hint = document.createElement('p');
    hint.className = 'mobile-swipe-hint';
    hint.setAttribute('aria-hidden', 'true');
    hint.textContent = 'Swipe to explore  →';
    grid.parentNode.insertBefore(hint, grid);
  });

  Array.prototype.forEach.call(document.querySelectorAll('.site-footer .footer-grid h4 + ul'), function (list, index) {
    var heading = list.previousElementSibling;
    var label = heading.textContent.trim();
    var listId = 'footer-links-' + (index + 1);
    list.id = listId;
    list.classList.add('footer-fold-body');
    heading.textContent = '';
    var footerToggle = document.createElement('button');
    footerToggle.type = 'button';
    footerToggle.className = 'footer-fold-toggle';
    footerToggle.textContent = label;
    footerToggle.setAttribute('aria-expanded', 'false');
    footerToggle.setAttribute('aria-controls', listId);
    footerToggle.addEventListener('click', function () {
      var open = footerToggle.getAttribute('aria-expanded') === 'true';
      footerToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
      list.classList.toggle('open', !open);
    });
    heading.appendChild(footerToggle);
  });

  /* ---------- FAQ accordion ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.faq-q'), function (q) {
    q.addEventListener('click', function () {
      var expanded = q.getAttribute('aria-expanded') === 'true';
      var panel = document.getElementById(q.getAttribute('aria-controls'));
      q.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (panel) panel.classList.toggle('open', !expanded);
    });
  });

  /* ---------- Countdown ---------- */
  window.countdownTo = function (elementId, isoDate) {
    var el = document.getElementById(elementId);
    if (!el) return;
    var target = new Date(isoDate + 'T00:00:00Z').getTime();
    var render = function () {
      var days = Math.ceil((target - Date.now()) / 86400000);
      if (days > 1)      el.textContent = days.toLocaleString('en-NZ') + ' days';
      else if (days === 1) el.textContent = '1 day';
      else if (days === 0) el.textContent = 'today';
      else                 el.textContent = 'passed';
    };
    render();
    setInterval(render, 3600000);
  };

  document.addEventListener('DOMContentLoaded', function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-countdown]'), function (el) {
      if (!el.id) el.id = 'cd-' + Math.random().toString(36).slice(2, 8);
      window.countdownTo(el.id, el.getAttribute('data-countdown'));
    });
  });

  /* ---------- Current year ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Smooth in-page links ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('a[href^="#"]'), function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      t.setAttribute('tabindex', '-1');
      t.focus({ preventScroll: true });
      history.replaceState(null, '', id);
    });
  });

  /* ---------- Client assurance carousel ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-carousel]'), function (carousel) {
    var slides = carousel.querySelectorAll('.assurance-slide');
    var dotsWrap = carousel.querySelector('.assurance-dots');
    var current = 0;
    var timer;
    if (!slides.length) return;

    function show(index) {
      current = (index + slides.length) % slides.length;
      Array.prototype.forEach.call(slides, function (slide, i) {
        slide.classList.toggle('active', i === current);
        slide.setAttribute('aria-hidden', i === current ? 'false' : 'true');
      });
      if (dotsWrap) {
        Array.prototype.forEach.call(dotsWrap.children, function (dot, i) {
          dot.classList.toggle('active', i === current);
          dot.setAttribute('aria-current', i === current ? 'true' : 'false');
        });
      }
      var progress = carousel.querySelector('.assurance-progress span');
      if (progress && !reduced) {
        progress.style.animation = 'none';
        void progress.offsetWidth;
        progress.style.animation = 'assuranceProgress 5s linear forwards';
      }
    }
    function restart() {
      if (reduced) return;
      window.clearInterval(timer);
      timer = window.setInterval(function () { show(current + 1); }, 5000);
    }
    if (dotsWrap) {
      Array.prototype.forEach.call(slides, function (_, i) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Show assurance ' + (i + 1));
        dot.addEventListener('click', function () { show(i); restart(); });
        dotsWrap.appendChild(dot);
      });
    }
    var prev = carousel.querySelector('[data-carousel-prev]');
    var next = carousel.querySelector('[data-carousel-next]');
    if (prev) prev.addEventListener('click', function () { show(current - 1); restart(); });
    if (next) next.addEventListener('click', function () { show(current + 1); restart(); });
    carousel.addEventListener('mouseenter', function () {
      window.clearInterval(timer);
      carousel.classList.add('is-paused');
    });
    carousel.addEventListener('mouseleave', function () {
      carousel.classList.remove('is-paused');
      show(current);
      restart();
    });
    show(0);
    restart();
  });

  /* ---------- BOTIM app launcher ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.getAttribute('data-market') === 'uae') {
      var launcher = document.createElement('a');
      launcher.className = 'quick-botim';
      launcher.href = 'https://botim.me/download/';
      launcher.setAttribute('data-botim', '');
      launcher.setAttribute('data-botim-number', '+642040101914');
      launcher.setAttribute('aria-label', 'Open BOTIM to contact ClearDesk on +64 20 4010 1914');
      launcher.innerHTML = '<span>Open BOTIM</span>';
      document.body.appendChild(launcher);

    }

    var whatsapp = document.createElement('a');
    whatsapp.className = 'quick-whatsapp';
    whatsapp.href = 'https://wa.me/642040101914?text=' + encodeURIComponent('Hello ClearDesk, I would like to discuss your services.');
    whatsapp.setAttribute('aria-label', 'Contact ClearDesk on WhatsApp');
    whatsapp.innerHTML = '<span>WhatsApp</span>';
    document.body.appendChild(whatsapp);

    document.addEventListener('click', function (event) {
      var link = event.target.closest('[data-botim]');
      if (!link) return;
      event.preventDefault();
      var number = link.getAttribute('data-botim-number') || '+642040101914';
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(number).catch(function () {});
      }
      var timer;
      var stopFallback = function () {
        if (document.visibilityState === 'hidden' && timer) window.clearTimeout(timer);
      };
      document.addEventListener('visibilitychange', stopFallback, { once: true });
      window.location.href = 'botim://';
      timer = window.setTimeout(function () {
        if (document.visibilityState === 'visible') window.location.href = 'https://botim.me/download/';
      }, 1200);
    });
  });

  /* ---------- Careers: choose a pathway ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    var careerForm = document.getElementById('careerForm');
    var roleField = document.getElementById('careerRole');
    Array.prototype.forEach.call(document.querySelectorAll('[data-role-choice]'), function (button) {
      button.addEventListener('click', function () {
        if (roleField) roleField.value = button.getAttribute('data-role-choice') || '';
        var apply = document.getElementById('apply');
        if (apply) apply.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        window.setTimeout(function () { if (roleField) roleField.focus(); }, reduced ? 0 : 500);
      });
    });
  });


  /* ---------- Homepage featured-services carousel ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-launch-carousel]'), function (carousel) {
    var slides = carousel.querySelectorAll('[data-launch-slide]');
    var dots = carousel.querySelectorAll('[data-launch-dot]');
    var toggle = carousel.querySelector('[data-launch-toggle]');
    var currentLabel = carousel.querySelector('[data-launch-current]');
    var current = 0;
    var timer;
    var paused = reduced;
    if (slides.length < 2) return;
    function showLaunchSlide(index) {
      current = (index + slides.length) % slides.length;
      Array.prototype.forEach.call(slides, function (slide, i) {
        var active = i === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });
      Array.prototype.forEach.call(dots, function (dot, i) {
        var active = i === current;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
      });
      if (currentLabel) currentLabel.textContent = String(current + 1).padStart(2, '0');
    }
    function syncLaunchToggle() {
      if (!toggle) return;
      toggle.textContent = paused ? 'Play' : 'Pause';
      toggle.setAttribute('aria-label', paused ? 'Play rotating featured services' : 'Pause rotating featured services');
    }
    function startLaunchCarousel() {
      window.clearInterval(timer);
      if (paused || reduced || carousel.matches(':hover') || carousel.contains(document.activeElement)) return;
      timer = window.setInterval(function () { showLaunchSlide(current + 1); }, 2000);
    }
    Array.prototype.forEach.call(dots, function (dot, i) {
      dot.addEventListener('click', function () { showLaunchSlide(i); startLaunchCarousel(); });
    });
    if (toggle) toggle.addEventListener('click', function () { paused = !paused; syncLaunchToggle(); startLaunchCarousel(); });
    carousel.addEventListener('mouseenter', startLaunchCarousel);
    carousel.addEventListener('mouseleave', startLaunchCarousel);
    carousel.addEventListener('focusin', startLaunchCarousel);
    carousel.addEventListener('focusout', function () { window.setTimeout(startLaunchCarousel, 0); });
    showLaunchSlide(0); syncLaunchToggle(); startLaunchCarousel();
  });

})();
/* Launch Desk: no client data is submitted, stored or added to URLs. */
(function () {
  'use strict';
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-startup-carousel]').forEach(function (carousel) {
    const slides = Array.from(carousel.querySelectorAll('[data-startup-slide]'));
    const pause = carousel.querySelector('[data-startup-pause]');
    let current = 0, paused = motion.matches, timer;
    function render() {
      slides.forEach((slide, i) => { slide.hidden = i !== current; });
      carousel.querySelector('[data-startup-position]').textContent = '0' + (current + 1) + ' / 03';
      pause.textContent = paused ? 'Resume' : 'Pause';
      pause.setAttribute('aria-label', paused ? 'Resume startup carousel' : 'Pause startup carousel');
    }
    function schedule() {
      clearInterval(timer);
      if (!paused && !document.hidden && !carousel.matches(':hover') && !carousel.contains(document.activeElement)) {
        timer = setInterval(() => { current = (current + 1) % slides.length; render(); }, 8000);
      }
    }
    function move(step) { current = (current + step + slides.length) % slides.length; paused = true; render(); schedule(); }
    carousel.querySelector('[data-startup-prev]').addEventListener('click', () => move(-1));
    carousel.querySelector('[data-startup-next]').addEventListener('click', () => move(1));
    pause.addEventListener('click', () => { paused = !paused; render(); schedule(); });
    carousel.addEventListener('mouseenter', schedule);
    carousel.addEventListener('mouseleave', schedule);
    carousel.addEventListener('focusin', schedule);
    carousel.addEventListener('focusout', () => setTimeout(schedule, 0));
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', () => { if (motion.matches) paused = true; render(); schedule(); });
    render(); schedule();
  });
})();
