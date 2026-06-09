/* ============================================================
   LA NUEVA COLOMBIA — main.js
   ============================================================ */
(function () {
  'use strict';

  // ── Copyright year ───────────────────────────────────────────
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── HERO BACKGROUND CAROUSEL ─────────────────────────────────
  (function initHeroBgCarousel() {
    const bgs = Array.from(document.querySelectorAll('.hero__bg'));
    if (bgs.length < 2) return;
    let current = 0;
    setInterval(() => {
      bgs[current].classList.remove('active');
      current = (current + 1) % bgs.length;
      bgs[current].classList.add('active');
    }, 8000);
  })();

  // ── MANIFIESTO CAROUSEL ──────────────────────────────────────
  (function initManifiestoCarousel() {
    const slides = Array.from(document.querySelectorAll('.manifiesto-slide'));
    const dots   = Array.from(document.querySelectorAll('.mc-dot'));
    const prev   = document.getElementById('mc-prev');
    const next   = document.getElementById('mc-next');
    if (!slides.length) return;

    let current = 0;
    let timer = null;

    function goTo(idx) {
      slides[current].classList.remove('active');
      dots[current].classList.remove('active');
      current = (idx + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current].classList.add('active');
    }

    function startAuto() {
      clearInterval(timer);
      timer = setInterval(() => goTo(current + 1), 12000);
    }

    if (prev) prev.addEventListener('click', () => { goTo(current - 1); startAuto(); });
    if (next) next.addEventListener('click', () => { goTo(current + 1); startAuto(); });
    dots.forEach(dot => dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.idx, 10)); startAuto();
    }));

    // Touch swipe
    let tx0 = 0;
    const wrap = document.getElementById('manifiesto-carousel');
    if (wrap) {
      wrap.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
      wrap.addEventListener('touchend', e => {
        const dx = tx0 - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 40) { goTo(dx > 0 ? current + 1 : current - 1); startAuto(); }
      });
    }

    startAuto();
  })();

  // ── HEADER scroll effect ─────────────────────────────────────
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── MOBILE NAV ───────────────────────────────────────────────
  const toggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const bars = toggle ? toggle.querySelectorAll('.nav-toggle-bar') : [];

  function openNav() {
    mobileNav.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (bars[0]) bars[0].style.transform = 'rotate(45deg) translate(5px,5px)';
    if (bars[1]) bars[1].style.opacity = '0';
    if (bars[2]) bars[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
  }
  function closeNav() {
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
  }
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => mobileNav.classList.contains('open') ? closeNav() : openNav());
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });
  }

  // ── GALLERY SLIDER ───────────────────────────────────────────
  const gallerySlider = document.getElementById('gallery-slider');
  if (gallerySlider) {
    const slides = gallerySlider.querySelectorAll('.gallery-slide');
    const dots = document.querySelectorAll('.gallery-dot');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');
    let current = 0;
    let autoTimer = null;

    function goTo(index) {
      slides[current].classList.remove('active');
      dots[current].classList.remove('active');
      dots[current].setAttribute('aria-selected', 'false');
      current = (index + slides.length) % slides.length;
      gallerySlider.style.transform = `translateX(-${current * 100}%)`;
      slides[current].classList.add('active');
      dots[current].classList.add('active');
      dots[current].setAttribute('aria-selected', 'true');
    }
    function startAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => goTo(current + 1), 5500);
    }
    if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); startAuto(); }));
    let touchStartX = 0;
    gallerySlider.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    gallerySlider.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); startAuto(); }
    });
    startAuto();
  }

  // ── SCROLL REVEAL ────────────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => obs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // ── ANIMATED COUNTERS ────────────────────────────────────────
  const counters = document.querySelectorAll('.counter-num[data-target]');
  if (counters.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); obs.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(c => obs.observe(c));
  }
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 2200;
    const start = performance.now();
    function update(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target).toLocaleString('es-CO') + suffix;
      if (p < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // ── SMOOTH SCROLL ────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
    });
  });

  // ── JOIN FORM ─────────────────────────────────────────────────
  const joinForm = document.getElementById('join-form');
  const formSuccess = document.getElementById('form-success');
  if (joinForm) {
    joinForm.addEventListener('submit', e => {
      e.preventDefault();
      const nombre = document.getElementById('f-nombre');
      if (!nombre.value.trim()) {
        nombre.focus(); nombre.style.borderColor = 'hsl(0,80%,55%)';
        setTimeout(() => { nombre.style.borderColor = ''; }, 2500);
        return;
      }
      const submitBtn = document.getElementById('f-submit');
      submitBtn.textContent = 'Enviando…'; submitBtn.disabled = true;
      setTimeout(() => { joinForm.style.display = 'none'; formSuccess.style.display = 'block'; }, 1200);
    });
  }

  // ── VIDEO EMBED ───────────────────────────────────────────────
  const MANIFIESTO_VIDEO_URL = '';
  const videoRoot = document.getElementById('video-embed-root');
  if (videoRoot && MANIFIESTO_VIDEO_URL) {
    const ytMatch = MANIFIESTO_VIDEO_URL.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([^&?\/]+)/);
    if (ytMatch) {
      videoRoot.innerHTML = `<iframe src="https://www.youtube.com/embed/${ytMatch[1]}?rel=0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:none;"
        title="El Despertar — La Nueva Colombia"></iframe>`;
    }
  }

  // ── ACTIVE NAV on scroll ──────────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.site-nav a[href^="#"]');
  if (sections.length && navLinks.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('active'));
          const a = document.querySelector(`.site-nav a[href="#${e.target.id}"]`);
          if (a) a.classList.add('active');
        }
      });
    }, { threshold: 0.4 });
    sections.forEach(s => obs.observe(s));
  }

  // ══════════════════════════════════════════════════════════════
  //  PILARES — Two-Level Carousel System
  // ══════════════════════════════════════════════════════════════
  (function initPilaresSystem() {

    // ── Data ────────────────────────────────────────────────────
    const CHAPTERS = [
      {
        icon: '🌱', level: 'Nivel 01 · El Ser', title: 'Los Cimientos',
        desc: 'Antes de transformar el mundo, debemos transformarnos a nosotros mismos. Todo cambio duradero nace de una mente libre, un corazón despierto y valores que guían cada decisión desde adentro hacia afuera.',
        color: 'hsl(152,52%,42%)', colorDim: 'hsla(152,52%,42%,.13)', count: '3 pilares',
        pillars: [
          { num:'01', icon:'✨', title:'Despertar Interior',
            desc:'No podemos cambiar lo que no vemos. El primer paso es reconocer que gran parte de lo que pensamos y tememos no nació en nosotros — fue implantado por años de mensajes de miedo y división. Este pilar nos invita a desinstalar esos programas heredados y a reconectar con quien realmente somos: seres capaces, creativos y bondadosos que merecen una realidad mejor.' },
          { num:'02', icon:'❤️', title:'Consciencia del Corazón',
            desc:'Hay una inteligencia más profunda que el análisis mental: la del corazón. Es la brújula que distingue con claridad lo que está bien de lo que está mal, más allá de cualquier ideología. Al conectarnos con la fuente de bondad que lo creó todo, recuperamos la capacidad de actuar desde el amor genuino y la certeza de que existe un propósito mayor guiando la existencia.' },
          { num:'03', icon:'📚', title:'Educación en Valores',
            desc:'Una nación es exactamente lo que enseña a sus hijos. Cuando las nuevas generaciones aprenden desde pequeños a ser honestos, a respetar la vida y a servir al bien común, la transformación social se vuelve inevitable. Este pilar integra la inteligencia emocional, la ética práctica y el pensamiento crítico en cada escuela de Colombia — no como materia adicional, sino como el cimiento de todo aprendizaje.' }
        ]
      },
      {
        icon: '⚡', level: 'Nivel 02 · El Hacer', title: 'La Acción',
        desc: 'El cambio interior se convierte en fuerza real cuando se expresa en gestos cotidianos, en decisiones conscientes, en el cuidado de la tierra y en la generosidad de compartir lo que cultivamos juntos.',
        color: 'hsl(45,98%,51%)', colorDim: 'hsla(45,98%,51%,.10)', count: '4 pilares',
        pillars: [
          { num:'04', icon:'🤝', title:'Unidad en Acción',
            desc:'La división es la herramienta más poderosa de quienes no quieren que Colombia avance. Este pilar convierte la unidad en actos cotidianos conscientes: cómo hablamos, cómo elegimos nuestros líderes y cómo construimos comunidad desde la bondad activa y la acción civil pacífica.' },
          { num:'05', icon:'📜', title:'Propósito Colectivo',
            desc:'Un país sin norte claro navega a la deriva. La Carta de Propósito es el documento vivo, co-creado por los colombianos, que responde: ¿Quiénes somos como nación? ¿Hacia dónde vamos? ¿Cuáles son los principios irrenunciables que guiarán cada decisión pública y privada? No es una constitución política — es una declaración de identidad y destino compartido.' },
          { num:'06', icon:'🌿', title:'Entorno Sostenible',
            desc:'Colombia es uno de los países más biodiversos del planeta. Cuidar esa tierra no es un lujo — es una obligación sagrada y una decisión estratégica. Este pilar promueve estilos de vida y políticas que tratan la naturaleza como la fuente de vida que es, no como un recurso a explotar. Cada río protegido, cada especie preservada es una inversión en el futuro de todos.' },
          { num:'07', icon:'🌱', title:'Sembrar y Compartir',
            desc:'Los cambios profundos no se decretan — se cultivan con paciencia y se comparten con generosidad. Este pilar enseña a actuar desde la visión larga: a celebrar cada pequeña semilla de transformación, a confiar en el proceso aunque los frutos no sean inmediatos, y a entender que la abundancia genuina no se acumula — se multiplica en la familia, el barrio y la nación.' }
        ]
      },
      {
        icon: '🏛️', level: 'Nivel 03 · Lo que Sostiene', title: 'Las Estructuras',
        desc: 'Sin sistemas sólidos que garanticen dignidad, justicia y visión de futuro, cada generación vuelve a empezar desde cero. Las estructuras son el legado que le dejamos a quienes vienen.',
        color: 'hsl(220,62%,62%)', colorDim: 'hsla(220,62%,62%,.12)', count: '4 pilares',
        pillars: [
          { num:'08', icon:'🏗️', title:'Infraestructura para la Paz',
            desc:'La paz verdadera no es solo ausencia de guerra — es presencia de dignidad. Esto significa garantizar que cada colombiano tenga acceso real a educación de calidad, salud, vivienda y oportunidades económicas. Cuando las condiciones básicas de vida están cubiertas, las condiciones que producen la violencia desaparecen. La seguridad más duradera se construye con justicia social, no con fuerza.' },
          { num:'09', icon:'🔍', title:'Cero Corrupción',
            desc:'La corrupción no es solo un delito económico — es una traición al bien común que destruye la confianza en las instituciones y roba el futuro de los más vulnerables. Este pilar propone transparencia radical: rendición de cuentas en tiempo real, veeduría ciudadana activa y tecnología que haga que cada peso público sea rastreable. Cuando la corrupción cuesta más de lo que rinde, deja de existir.' },
          { num:'10', icon:'🤖', title:'Colombia, Laboratorio del Futuro',
            desc:'La inteligencia artificial y la biotecnología están rediseñando el mundo a una velocidad sin precedentes. Colombia tiene una oportunidad histórica: ser el modelo donde la tecnología se adopta con valores humanos, donde los datos de los ciudadanos son soberanos y donde la educación prepara a las personas para decidir el propósito en un mundo donde las máquinas producen. El siguiente nivel de evolución humana no es tecnológico — es consciencial.' },
          { num:'11', icon:'🌎', title:'Economía Regenerativa y Soberana',
            desc:'Colombia posee lo que el mundo va a necesitar desesperadamente: el 10 % del agua dulce del planeta, la mayor biodiversidad por kilómetro cuadrado, energías limpias en abundancia y una población joven y creativa. El modelo económico del futuro no extrae estos recursos — los administra inteligentemente y distribuye sus beneficios entre quienes los custodian. De exportar materia prima a liderar la bioeconomía global.' }
        ]
      }
    ];

    // ── DOM ──────────────────────────────────────────────────────
    const wrap      = document.getElementById('pilares-carousel');
    const track     = document.getElementById('pilares-track');
    const prevBtn   = document.getElementById('pilares-prev');
    const nextBtn   = document.getElementById('pilares-next');
    const dotsWrap  = document.getElementById('pilares-dots');
    const subPanel  = document.getElementById('pilares-sub-panel');
    const subTrack  = document.getElementById('sub-track');
    const subPrev   = document.getElementById('sub-prev');
    const subNext   = document.getElementById('sub-next');
    const subDots   = document.getElementById('sub-dots');
    const subCount  = document.getElementById('sub-counter');
    const subLabel  = document.getElementById('sub-panel-chapter-label');
    const subClose  = document.getElementById('sub-panel-close');
    if (!wrap || !track) return;

    // ── Build chapter cards ──────────────────────────────────────
    CHAPTERS.forEach((ch, i) => {
      const card = document.createElement('article');
      card.className = 'chapter-card';
      card.dataset.index = i;
      card.innerHTML = `
        <div class="chapter-accent-bar" style="background:${ch.color}"></div>
        <div class="chapter-top">
          <span class="chapter-icon">${ch.icon}</span>
          <span class="chapter-level" style="color:${ch.color}">${ch.level}</span>
        </div>
        <h3 class="chapter-title">${ch.title}</h3>
        <p class="chapter-desc">${ch.desc}</p>
        <div class="chapter-card-footer">
          <span class="chapter-count" style="color:${ch.color};opacity:.7">${ch.count}</span>
          <button class="btn-ver-mas" data-index="${i}"
            style="--btn-color:${ch.color};--btn-color-dim:${ch.colorDim}"
            aria-expanded="false">Ver pilares ↓</button>
        </div>`;
      track.appendChild(card);
    });

    const cards = Array.from(track.querySelectorAll('.chapter-card'));
    let currentCh = 0, openCh = -1, lockedMain = false;

    // ── Main dots ───────────────────────────────────────────────
    CHAPTERS.forEach((ch, i) => {
      const d = document.createElement('button');
      d.className = 'pilares-dot';
      d.setAttribute('aria-label', `Capítulo ${i + 1}`);
      d.style.setProperty('--dot-color', ch.color);
      d.addEventListener('click', () => goToChapter(i));
      dotsWrap.appendChild(d);
    });
    const mainDots = Array.from(dotsWrap.querySelectorAll('.pilares-dot'));

    // ── Position helpers ────────────────────────────────────────
    const POS = ['is-center','is-adj-r','is-adj-l','is-hidden'];
    function posClass(idx, center) {
      let d = idx - center;
      if (d > 1) d -= 3; if (d < -1) d += 3;
      if (d === 0) return 'is-center';
      if (d === 1) return 'is-adj-r';
      if (d === -1) return 'is-adj-l';
      return 'is-hidden';
    }

    function updateMain(animate) {
      if (!animate) { cards.forEach(c => c.style.transition = 'none'); track.offsetHeight; }
      cards.forEach((card, i) => {
        POS.forEach(cls => card.classList.remove(cls));
        card.classList.add(posClass(i, currentCh));
      });
      if (!animate) requestAnimationFrame(() => cards.forEach(c => c.style.transition = ''));
      mainDots.forEach((d, i) => d.classList.toggle('active', i === currentCh));
      refreshVerMasButtons();
    }

    function goToChapter(idx, animate = true) {
      if (lockedMain && animate) return;
      const prev = currentCh;
      currentCh = ((idx % 3) + 3) % 3;
      if (currentCh !== prev && openCh !== -1) closeSubPanel();
      updateMain(animate);
      if (animate) { lockedMain = true; setTimeout(() => { lockedMain = false; }, 560); }
    }

    // ── Sub-carousel ────────────────────────────────────────────
    let subCurrent = 0, lockedSub = false, activePillars = [];

    function buildSubPanel(chIdx) {
      const ch = CHAPTERS[chIdx];
      activePillars = ch.pillars;
      subLabel.textContent = ch.title;
      subPanel.style.setProperty('--sub-color', ch.color);
      subPanel.style.setProperty('--sub-color-dim', ch.colorDim);

      subTrack.innerHTML = '';
      subDots.innerHTML = '';

      activePillars.forEach((p, i) => {
        const card = document.createElement('div');
        card.className = 'sub-card' + (i === 0 ? ' sub-active' : '');
        card.innerHTML = `
          <div class="sub-card-head">
            <span class="sub-card-icon">${p.icon}</span>
            <div>
              <p class="sub-card-num">${p.num}</p>
              <h4 class="sub-card-title">${p.title}</h4>
            </div>
          </div>
          <p class="sub-card-desc">${p.desc}</p>`;
        subTrack.appendChild(card);

        const dot = document.createElement('button');
        dot.className = 'sub-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Pilar ${p.num}`);
        dot.addEventListener('click', () => goToSub(i));
        subDots.appendChild(dot);
      });

      subCurrent = 0;
      updateSubCounter();
    }

    function updateSubCounter() {
      if (subCount) subCount.textContent = `${subCurrent + 1} de ${activePillars.length}`;
    }

    function goToSub(idx, animate = true) {
      if (lockedSub && animate) return;
      const subCards = subTrack.querySelectorAll('.sub-card');
      const subDotEls = subDots.querySelectorAll('.sub-dot');
      subCards[subCurrent].classList.remove('sub-active');
      subDotEls[subCurrent].classList.remove('active');
      subCurrent = ((idx % activePillars.length) + activePillars.length) % activePillars.length;
      subCards[subCurrent].classList.add('sub-active');
      subDotEls[subCurrent].classList.add('active');
      updateSubCounter();
      if (animate) { lockedSub = true; setTimeout(() => { lockedSub = false; }, 400); }
    }

    function openSubPanel(chIdx) {
      buildSubPanel(chIdx);
      openCh = chIdx;
      subPanel.classList.add('open');
      subPanel.setAttribute('aria-hidden', 'false');
      document.body.dataset.modals = (parseInt(document.body.dataset.modals || '0') + 1).toString();
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        const firstFocusable = subPanel.querySelector('button');
        if (firstFocusable) firstFocusable.focus();
      }, 80);
      refreshVerMasButtons();
    }

    function closeSubPanel() {
      openCh = -1;
      subPanel.classList.remove('open');
      subPanel.setAttribute('aria-hidden', 'true');
      const count = Math.max(0, parseInt(document.body.dataset.modals || '1') - 1);
      document.body.dataset.modals = count.toString();
      if (count === 0) document.body.style.overflow = '';
      refreshVerMasButtons();
    }

    function refreshVerMasButtons() {
      cards.forEach((card, i) => {
        const btn = card.querySelector('.btn-ver-mas');
        if (!btn) return;
        const open = i === openCh;
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.textContent = open ? 'Ocultar ↑' : 'Ver pilares ↓';
      });
    }

    // ── Events ───────────────────────────────────────────────────
    track.addEventListener('click', e => {
      const btn = e.target.closest('.btn-ver-mas');
      if (!btn) return;
      const idx = parseInt(btn.dataset.index, 10);
      if (idx === openCh) { closeSubPanel(); return; }
      if (idx !== currentCh) goToChapter(idx);
      openSubPanel(idx);
    });

    cards.forEach((card, i) => {
      card.addEventListener('click', e => {
        if (e.target.closest('.btn-ver-mas')) return;
        if (i !== currentCh) goToChapter(i);
      });
    });

    // Backdrop click closes modal
    const backdrop = document.getElementById('sub-panel-backdrop');
    if (backdrop) backdrop.addEventListener('click', closeSubPanel);

    // Escape key closes modal
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && openCh !== -1) closeSubPanel();
    });

    if (subClose) subClose.addEventListener('click', closeSubPanel);
    if (subPrev) subPrev.addEventListener('click', () => goToSub(subCurrent - 1));
    if (subNext) subNext.addEventListener('click', () => goToSub(subCurrent + 1));

    if (prevBtn) prevBtn.addEventListener('click', () => goToChapter(currentCh - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToChapter(currentCh + 1));

    wrap.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')  { e.preventDefault(); goToChapter(currentCh - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); goToChapter(currentCh + 1); }
    });

    // Swipe main
    let tx0 = 0;
    track.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const dx = tx0 - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 40) goToChapter(dx > 0 ? currentCh + 1 : currentCh - 1);
    });
    // Swipe sub
    let stx0 = 0;
    if (subTrack) {
      subTrack.addEventListener('touchstart', e => { stx0 = e.touches[0].clientX; }, { passive: true });
      subTrack.addEventListener('touchend', e => {
        const dx = stx0 - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 40) goToSub(dx > 0 ? subCurrent + 1 : subCurrent - 1);
      });
    }

    // Init
    goToChapter(0, false);
  })();

})();
