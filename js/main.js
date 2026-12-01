/* ==========================================================================
   Studio CASA02 — Shared Editorial Interactions & Motion Controller
   ========================================================================== */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     1. Mobile Editorial Drawer (Global Header)
     -------------------------------------------------------------------------- */
  function initMobileDrawer() {
    var openBtn = document.getElementById('mobileMenuOpen');
    var closeBtn = document.getElementById('mobileMenuClose');
    var drawer = document.getElementById('mobileDrawer');

    if (!openBtn || !drawer || drawer.getAttribute('data-drawer-bound') === 'true') {
      return;
    }

    drawer.setAttribute('data-drawer-bound', 'true');

    function setDrawer(open) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && closeBtn) {
        closeBtn.focus();
      } else if (!open) {
        openBtn.focus();
      }
    }

    openBtn.addEventListener('click', function () {
      setDrawer(true);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setDrawer(false);
      });
    }

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawer(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawer(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. Editorial Scroll Reveal (IntersectionObserver)
     -------------------------------------------------------------------------- */
  function initRevealObserver() {
    var items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     3. Subtle Scroll Parallax on Framed Architectural Plates
     -------------------------------------------------------------------------- */
  function initScrollParallaxPlates() {
    var plates = document.querySelectorAll('[data-parallax-plate]');
    if (!plates.length || prefersReducedMotion) return;

    var rafPending = false;

    function updatePlates() {
      rafPending = false;
      var vh = window.innerHeight || 800;

      plates.forEach(function (frame) {
        var img = frame.querySelector('.media-frame__img');
        if (!img) return;
        var rect = frame.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;

        var center = rect.top + rect.height * 0.5;
        var normalized = (center - vh * 0.5) / (vh * 0.5);
        var clamped = Math.max(-1, Math.min(1, normalized));
        var offsetY = clamped * -14;
        img.style.transform = 'translate3d(0, ' + offsetY.toFixed(2) + 'px, 0) scale(1.06)';
      });
    }

    function requestUpdate() {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updatePlates);
      }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    requestUpdate();
  }

  /* --------------------------------------------------------------------------
     4. Portfolio Category Filtering (projetos.html)
     -------------------------------------------------------------------------- */
  function initPortfolioFilters() {
    var filterButtons = document.querySelectorAll('[data-filter]');
    var items = document.querySelectorAll('.portfolio-item');
    var statusEl = document.getElementById('filterStatus');

    if (!filterButtons.length || !items.length) return;

    function applyFilter(category) {
      var visibleCount = 0;

      items.forEach(function (item) {
        var categories = (item.getAttribute('data-category') || '').split(' ');
        var match = category === 'todos' || categories.indexOf(category) !== -1;
        item.classList.toggle('is-hidden', !match);
        if (match) visibleCount += 1;
      });

      filterButtons.forEach(function (btn) {
        var active = btn.getAttribute('data-filter') === category;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (statusEl) {
        statusEl.textContent = visibleCount === 1
          ? '1 estudo selecionado'
          : visibleCount + ' estudos exibidos';
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter') || 'todos');
      });
    });

    // Respect optional URL hash/query filter if linked externally
    var params = new URLSearchParams(window.location.search);
    var initial = params.get('categoria');
    if (initial) {
      applyFilter(initial);
    }
  }

  /* --------------------------------------------------------------------------
     5. Editorial Contact Form (contato.html)
     -------------------------------------------------------------------------- */
  function initContactForm() {
    var form = document.getElementById('contactForm');
    var feedback = document.getElementById('formFeedback');
    var whatsappPreview = document.getElementById('whatsappCompiledLink');

    if (!form || !feedback) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var nome = (document.getElementById('nome') || {}).value || '';
      var telefone = (document.getElementById('telefone') || {}).value || '';
      var tipo = (document.getElementById('tipoProjeto') || {}).value || '';
      var mensagem = (document.getElementById('mensagem') || {}).value || '';

      nome = nome.trim();
      telefone = telefone.trim();
      mensagem = mensagem.trim();

      if (!nome || !telefone || !tipo || !mensagem) {
        feedback.hidden = false;
        feedback.textContent = 'Por favor, preencha seu nome, telefone/WhatsApp, tipo de projeto e descrição para continuar.';
        return;
      }

      var compiledText =
        'Olá, Studio CASA02! Meu nome é ' + nome +
        ' (' + telefone + '). Tenho interesse em um projeto: ' + tipo +
        '. Detalhes: ' + mensagem;

      if (whatsappPreview) {
        whatsappPreview.href = 'https://wa.me/?text=' + encodeURIComponent(compiledText);
        whatsappPreview.hidden = false;
      }

      feedback.hidden = false;
      feedback.textContent = 'Solicitação registrada para ' + nome + ' (' + tipo + '). Você pode concluir o envio diretamente pelo WhatsApp abaixo ou aguardar o retorno da equipe.';
      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */
  initMobileDrawer();
  initRevealObserver();
  initScrollParallaxPlates();
  initPortfolioFilters();
  initContactForm();
})();
