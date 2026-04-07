/* =============================================
   Creator's Orbit — script.js
   ============================================= */

$(function () {

  /* ── LOADER ─────────────────────────────────── */
  setTimeout(function () {
    $('#loader').addClass('hidden');
  }, 2000);

  /* ── PARTICLES CANVAS ──────────────────────── */
  (function () {
    var canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var W, H, particles = [];

    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function Particle() {
      this.reset();
    }
    Particle.prototype.reset = function () {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.a  = Math.random() * 0.6 + 0.1;
    };
    Particle.prototype.update = function () {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    };

    for (var i = 0; i < 90; i++) particles.push(new Particle());

    function draw() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(function (p) {
        p.update();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,45,120,' + p.a + ')';
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  })();

  /* ── STICKY NAVBAR ──────────────────────────── */
  $(window).on('scroll.navbar', function () {
    if ($(this).scrollTop() > 60) {
      $('#mainNav').addClass('scrolled');
    } else {
      $('#mainNav').removeClass('scrolled');
    }
  });

  /* ── SMOOTH SCROLL ──────────────────────────── */
  $(document).on('click', 'a[href^="#"]', function (e) {
    var href = this.getAttribute('href');
    if (!href || href === '#') return;
    var target = $(href);
    if (!target.length) return;
    e.preventDefault();
    var offset = target.offset().top - 70;
    $('html, body').animate({ scrollTop: offset }, 700, 'swing');

    // FIX: correctly close Bootstrap 5 mobile nav using the Collapse API
    var navEl = document.getElementById('navbarNav');
    if (navEl && navEl.classList.contains('show')) {
      var bsCollapse = bootstrap.Collapse.getInstance(navEl);
      if (bsCollapse) {
        bsCollapse.hide();
      } else {
        new bootstrap.Collapse(navEl, { toggle: false }).hide();
      }
    }
  });

  /* ── ACTIVE NAV LINK on scroll ──────────────── */
  var sections = $('section[id]');
  $(window).on('scroll.nav', function () {
    var scrollPos = $(this).scrollTop() + 120;
    sections.each(function () {
      var top = $(this).offset().top;
      var bot = top + $(this).outerHeight();
      var id  = $(this).attr('id');
      if (scrollPos >= top && scrollPos <= bot) {
        $('.navbar-nav .nav-link').removeClass('active');
        $('.navbar-nav .nav-link[href="#' + id + '"]').addClass('active');
      }
    });
  });

  /* ── SCROLL TO TOP ──────────────────────────── */
  var $scrollTopBtn = $('#scrollTop');
  $(window).on('scroll.top', function () {
    if ($(this).scrollTop() > 400) {
      $scrollTopBtn.addClass('visible');
    } else {
      $scrollTopBtn.removeClass('visible');
    }
  });
  $scrollTopBtn.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600, 'swing');
  });

  /* ── AOS INIT ───────────────────────────────── */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 750,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
    });
  }

  /* ── COUNTER ANIMATION ──────────────────────── */
  function animateCounter($el) {
    var target = parseInt($el.data('target'), 10);
    var suffix = $el.data('suffix') || '';
    var duration = 1800;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var ease = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(ease * target);
      $el.text(current + suffix);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // FIX: Trigger counters properly — only once, when hero section is in view
  var countersAnimated = false;
  function checkCounters() {
    if (countersAnimated) return;
    if (!$('#hero').length) return;
    var heroTop    = $('#hero').offset().top;
    var heroBottom = heroTop + $('#hero').outerHeight();
    var viewBottom = $(window).scrollTop() + $(window).height();
    if (viewBottom > heroTop + 200) {
      countersAnimated = true;
      $('[data-target]').each(function () {
        animateCounter($(this));
      });
    }
  }
  $(window).on('scroll.counter', checkCounters);
  // Run once immediately in case page loads already scrolled / hero is visible
  setTimeout(checkCounters, 2200); // After loader hides

  /* ── INFLUENCER CARDS (DYNAMIC) ─────────────── */
  var influencers = [
    {
      name: 'Dr Iqra Kanwal',
      followers: '3.5M',
      category: 'Beauty / Lifestyle',
      initial: 'IK',
      ig: 'https://instagram.com/',
      yt: true,
    },
    {
      name: 'Abdullah JS',
      followers: '152K',
      category: 'Model / Dancer',
      initial: 'AJ',
      ig: 'https://instagram.com/',
      yt: false,
    },
    {
      name: 'Mahnoor Perwaiz',
      followers: '141K',
      category: 'Actress / Model',
      initial: 'MP',
      ig: 'https://instagram.com/',
      yt: false,
    },
    {
      name: 'Anas Faisal',
      followers: '57.1K',
      category: 'Food / Fashion',
      initial: 'AF',
      ig: 'https://instagram.com/',
      yt: true,
    },
    /* ── Add more influencers below this line ──
    {
      name: 'Creator Name',
      followers: '100K',
      category: 'Category',
      initial: 'CN',
      ig: 'https://instagram.com/',
      yt: false,
    },
    */
  ];

  var $grid = $('#influencer-grid');
  influencers.forEach(function (inf, i) {
    var ytIcon = inf.yt ? '<i class="bi bi-youtube"></i>' : '';
    var card = $([
      '<div class="influencer-card glass-card" data-aos="zoom-in" data-aos-delay="' + (i * 100) + '">',
        '<div class="influencer-avatar">',
          '<div class="influencer-avatar-placeholder">' + inf.initial + '</div>',
        '</div>',
        '<div class="influencer-name">' + inf.name + '</div>',
        '<div class="influencer-followers">' + inf.followers + '</div>',
        '<span class="influencer-cat">' + inf.category + '</span>',
        '<div class="influencer-platform-icons">',
          '<i class="bi bi-instagram"></i>',
          ytIcon,
          '<i class="bi bi-tiktok"></i>',
        '</div>',
      '</div>',
    ].join(''));
    $grid.append(card);
  });

  // FIX: Re-init AOS after DOM paint, not immediately
  if (typeof AOS !== 'undefined') {
    setTimeout(function () { AOS.refresh(); }, 100);
  }

  /* ══════════════════════════════════════════════
     CONTACT FORM — FULL VALIDATION
     ══════════════════════════════════════════════ */

  /* ── Validation helpers ── */
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
  }
  function isValidPhone(val) {
    if (!val.trim()) return true; // phone is optional
    return /^[0-9+\-\s()]{7,15}$/.test(val.trim());
  }

  /* Show error on a field */
  function setError($field, msg) {
    $field.addClass('is-invalid').removeClass('is-valid');
    var errId = $field.attr('id') + '-error';
    var $err  = $('#' + errId);
    $err.text(msg).addClass('show');
  }

  /* Show valid state on a field */
  function setValid($field) {
    $field.addClass('is-valid').removeClass('is-invalid');
    var errId = $field.attr('id') + '-error';
    $('#' + errId).text('').removeClass('show');
  }

  /* Clear state on a field */
  function clearState($field) {
    $field.removeClass('is-invalid is-valid');
    var errId = $field.attr('id') + '-error';
    $('#' + errId).text('').removeClass('show');
  }

  /* Validate a single field — returns true if valid */
  function validateField($field) {
    var id  = $field.attr('id');
    var val = $field.val();

    if (id === 'fName') {
      if (!val.trim()) { setError($field, 'Please enter your name.'); return false; }
      if (val.trim().length < 2) { setError($field, 'Name must be at least 2 characters.'); return false; }
    }

    if (id === 'fBrand') {
      if (!val.trim()) { setError($field, 'Please enter your brand or company name.'); return false; }
      if (val.trim().length < 2) { setError($field, 'Brand name must be at least 2 characters.'); return false; }
    }

    if (id === 'fEmail') {
      if (!val.trim()) { setError($field, 'Please enter your email address.'); return false; }
      if (!isValidEmail(val)) { setError($field, 'Please enter a valid email address (e.g. you@brand.com).'); return false; }
    }

    if (id === 'fPhone') {
      if (!isValidPhone(val)) { setError($field, 'Please enter a valid phone number (7–15 digits).'); return false; }
    }

    if (id === 'fService') {
      if (!val) { setError($field, 'Please select a service.'); return false; }
    }

    if (id === 'fMessage') {
      if (!val.trim()) { setError($field, 'Please tell us about your brand and campaign goals.'); return false; }
      if (val.trim().length < 20) { setError($field, 'Message must be at least 20 characters.'); return false; }
    }

    setValid($field);
    return true;
  }

  /* Live validation — validate field on blur, clear on focus */
  $('#contactForm').find('.form-control, .form-select').each(function () {
    var $f = $(this);

    $f.on('focus', function () {
      // Only clear error state on focus, keep valid state
      if ($f.hasClass('is-invalid')) clearState($f);
    });

    $f.on('blur', function () {
      validateField($f);
    });

    // For select, validate immediately on change
    if ($f.is('select')) {
      $f.on('change', function () {
        validateField($f);
      });
    }

    // For text/email/textarea, revalidate on input after first blur (user is correcting)
    $f.on('input', function () {
      if ($f.hasClass('is-invalid')) {
        validateField($f);
      }
    });
  });

  /* ── Form submit ── */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();

    var $form    = $(this);
    var $btn     = $form.find('#submitBtn');
    var allValid = true;

    // Validate all fields on submit
    $form.find('.form-control, .form-select').each(function () {
      if (!validateField($(this))) {
        allValid = false;
      }
    });

    if (!allValid) {
      // Scroll to the first invalid field
      var $firstError = $form.find('.is-invalid').first();
      if ($firstError.length) {
        $('html, body').animate({
          scrollTop: $firstError.offset().top - 120
        }, 400, 'swing', function () {
          $firstError.trigger('focus');
        });
      }
      showToast('❌ Please fix the errors above before submitting.', 'error');
      return;
    }

    // All valid — disable button and show loading state
    $btn.prop('disabled', true).html(
      '<span>Sending…</span> <i class="bi bi-hourglass-split"></i>'
    );

    // Simulate async send (replace this block with your real fetch/AJAX call)
    setTimeout(function () {
      $btn.prop('disabled', false).html(
        '<span>Send Message</span> <i class="bi bi-send-fill"></i>'
      );
      showToast('✅ Message sent! We\'ll get back to you within 24 hours.');

      // Reset form and clear all validation states
      $form[0].reset();
      $form.find('.form-control, .form-select').each(function () {
        clearState($(this));
      });
    }, 1800);
  });

  /* ── TOAST ──────────────────────────────────── */
  function showToast(msg, type) {
    // Remove any existing toast
    $('.toast-custom').remove();
    var extraClass = type === 'error' ? ' toast-error' : '';
    var $t = $('<div class="toast-custom' + extraClass + '">' + msg + '</div>');
    $('body').append($t);
    setTimeout(function () { $t.addClass('show'); }, 10);
    setTimeout(function () {
      $t.removeClass('show');
      setTimeout(function () { $t.remove(); }, 500);
    }, 4000);
  }

  /* ── GLOW CURSOR (desktop only) ─────────────── */
  if (window.innerWidth > 991) {
    // FIX: Set initial position to avoid jump on first mousemove
    var $cursor = $('<div id="glow-cursor"></div>').css({
      position:      'fixed',
      top:           '-100px',   // start off-screen
      left:          '-100px',
      width:         '20px',
      height:        '20px',
      borderRadius:  '50%',
      background:    'radial-gradient(circle, rgba(255,45,120,0.6) 0%, transparent 70%)',
      pointerEvents: 'none',
      zIndex:        9998,
      transform:     'translate(-50%,-50%)',
      transition:    'width 0.2s, height 0.2s, opacity 0.2s',
      mixBlendMode:  'screen',
      opacity:       0,
    });
    $('body').append($cursor);

    var curX = -100, curY = -100, posX = -100, posY = -100;
    var cursorVisible = false;

    $(window).on('mousemove', function (e) {
      curX = e.clientX;
      curY = e.clientY;
      if (!cursorVisible) {
        cursorVisible = true;
        $cursor.css('opacity', 1);
      }
    });

    (function moveCursor() {
      posX += (curX - posX) * 0.12;
      posY += (curY - posY) * 0.12;
      $cursor.css({ left: posX + 'px', top: posY + 'px' });
      requestAnimationFrame(moveCursor);
    })();

    $(document).on('mouseenter', 'a, button, .glass-card', function () {
      $cursor.css({ width: '50px', height: '50px', opacity: 0.4 });
    }).on('mouseleave', 'a, button, .glass-card', function () {
      $cursor.css({ width: '20px', height: '20px', opacity: cursorVisible ? 1 : 0 });
    });
  }

  /* ── TILT EFFECT on pricing cards ───────────── */
  $(document).on('mousemove', '.pricing-card', function (e) {
    var $card = $(this);
    var rect  = this.getBoundingClientRect();
    var x     = e.clientX - rect.left;
    var y     = e.clientY - rect.top;
    var cx    = rect.width  / 2;
    var cy    = rect.height / 2;
    var rotX  = ((y - cy) / cy) * -6;
    var rotY  = ((x - cx) / cx) *  6;
    $card.css({
      transform:  'translateY(-8px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg)',
      transition: 'transform 0.1s ease',
    });
  });
  $(document).on('mouseleave', '.pricing-card', function () {
    $(this).css({
      transform:  '',
      transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1)',
    });
  });

  /* ── TYPED TEXT effect in hero ──────────────── */
  var phrases    = ['Influencer Marketing', 'PR Campaigns', 'Brand Collaborations', 'Content Strategy'];
  var phraseIdx  = 0;
  var charIdx    = 0;
  var $typed     = $('#typed-text');
  var isDeleting = false;
  var typingSpeed = 80;
  var typingTimer = null;

  function type() {
    var current = phrases[phraseIdx];
    if (isDeleting) {
      $typed.text(current.substring(0, charIdx - 1));
      charIdx--;
      typingSpeed = 40;
    } else {
      $typed.text(current.substring(0, charIdx + 1));
      charIdx++;
      typingSpeed = 80;
    }
    if (!isDeleting && charIdx === current.length) {
      typingSpeed = 1600;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx  = (phraseIdx + 1) % phrases.length;
      typingSpeed = 300;
    }
    typingTimer = setTimeout(type, typingSpeed);
  }

  if ($typed.length) {
    // Small delay so it starts after the loader
    setTimeout(type, 2200);
  }

});