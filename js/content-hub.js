/* ============================================================
   LA NUEVA COLOMBIA — Content Hub Data & Engine
   Motor del Hub de Contenido tipo YouTube
   ============================================================ */

// ─── DATOS DE VIDEOS ──────────────────────────────────────────
// Agrega nuevos videos aquí sin tocar el HTML.
// videoType: "youtube" | "local" | "vimeo"
// videoSrc: URL de YouTube, ruta de archivo MP4, o URL de Vimeo
const VIDEOS = [
  {
    id: 'v001',
    title: 'El Despertar — Introducción al Movimiento',
    category: 'manifiestos',
    duration: '4:12',
    thumbnail: 'assets/gallery-04.jpg',
    videoType: 'youtube',
    videoSrc: '', // Insertar URL de YouTube cuando esté listo
    description: `
      <p><strong>El momento ha llegado.</strong> Esta introducción es el punto de partida del movimiento La Nueva Colombia — un llamado profundo al despertar de la consciencia ciudadana.</p>

      <blockquote>
        "Ha llegado finalmente el momento histórico para que la humanidad decida salir de este estado impuesto de esclavitud mental y adicción a las energías negativas."
      </blockquote>

      <p>En este video exploramos el origen del caos que vemos hoy: no como una condición permanente, sino como un <strong>programa mental</strong> que ha sido implantado generación tras generación para mantenernos en modo supervivencia, desconfianza y división.</p>

      <h4>¿Qué aprenderás en este video?</h4>
      <p>Comprenderás por qué el desorden social no es tu culpa, pero sí es tu responsabilidad transformarlo desde adentro. Descubrirás las <strong>tres claves del despertar interior</strong> que transforman la frecuencia de tu energía y, con ella, la de tu entorno.</p>

      <img src="assets/gallery-04.jpg" alt="Colombia como faro de luz para la humanidad" class="context-image" />
      <p class="context-image-caption">Colombia — tierra llamada a ser faro de luz para toda la humanidad.</p>

      <p>La mente es un recipiente de pensamientos. Es en el <em>corazón</em> donde reside la consciencia para decidir cuándo algo está bien o está mal. Y una vez hemos decidido, tomamos acción con toda la fuerza de nuestro ser.</p>

      <blockquote>
        "Si estás escuchando esto es porque sabes que el momento ha llegado. Sabes que no hay marcha atrás."
      </blockquote>
    `,
    downloads: [
      { label: 'Manifiesto Completo', type: 'PDF', icon: '📄', url: 'assets/docs/manifiesto-lnc.pdf' },
      { label: 'Imagen para compartir', type: 'IMG', icon: '🖼️', url: 'assets/share/despertar-share.jpg' }
    ],
    shareMessage: '🇨🇴 El Despertar — La Nueva Colombia. Tu despertar es inevitable. Mira este video: {url}'
  },
  {
    id: 'v002',
    title: 'Meditación de la Mañana — Limpieza Mental y Activación',
    category: 'meditaciones',
    duration: '14:30',
    thumbnail: 'assets/gallery-03.jpg',
    videoType: 'youtube',
    videoSrc: '',
    description: `
      <p>Comienza tu día desde el centro de tu ser. Esta meditación de 14 minutos está diseñada para <strong>limpiar los residuos emocionales</strong> de la jornada anterior y activar la frecuencia de paz, claridad y propósito.</p>

      <blockquote>
        "La mente es un recipiente de pensamientos. Cada mañana tienes el poder de elegir con qué la llenas."
      </blockquote>

      <h4>¿Cómo practicarla?</h4>
      <p>Busca un espacio tranquilo. Siéntate con la columna erguida. Pon los pies en el suelo si estás en una silla. Cierra los ojos y sigue la voz guía. <strong>Dura 14 minutos</strong> — el tiempo perfecto para antes de revisar el celular o las noticias.</p>

      <img src="assets/gallery-03.jpg" alt="Círculo de meditación colectiva en Colombia" class="context-image" />
      <p class="context-image-caption">Colombianos en práctica colectiva de meditación consciente.</p>

      <p>Comparte esta meditación en tu grupo familiar de WhatsApp. <em>Una familia que medita junta, crea un campo de paz que se expande al barrio, a la ciudad, al país.</em></p>
    `,
    downloads: [
      { label: 'Guía de Meditación PDF', type: 'PDF', icon: '📄', url: 'assets/docs/meditacion-manana.pdf' },
      { label: 'Audio para WhatsApp (.mp3)', type: 'AUDIO', icon: '🎵', url: 'assets/share/meditacion-manana.mp3' }
    ],
    shareMessage: '🧘 Meditación de la Mañana — La Nueva Colombia. Para comenzar el día desde el corazón. {url}'
  },
  {
    id: 'v003',
    title: 'Las Afirmaciones del Ser — Yo Soy',
    category: 'meditaciones',
    duration: '8:45',
    thumbnail: 'assets/gallery-04.jpg',
    videoType: 'youtube',
    videoSrc: '',
    description: `
      <p>Las <strong>Afirmaciones del Ser</strong> son declaraciones de poder que reprograman la mente desde el nivel más profundo de identidad. No son simples palabras positivas — son decretos de realidad desde el corazón.</p>

      <blockquote>
        "Yo Soy quien rompe con todos los velos oscuros.<br/>
        Yo Soy quien desmantela el engaño.<br/>
        Yo Soy quien decide cambiar la frecuencia de mis pensamientos."
      </blockquote>

      <p>En la tradición esotérica universal, "Yo Soy" es el nombre más sagrado de la consciencia. Al declarar "Yo Soy + [cualidad positiva]", activas esa cualidad en tu campo energético y en tu realidad manifiesta.</p>

      <h4>Práctica diaria recomendada</h4>
      <p>Declara estas afirmaciones en voz alta cada mañana, con la mano en el corazón. Hazlo durante 21 días consecutivos y observa los cambios en tu estado emocional y en tus circunstancias.</p>
    `,
    downloads: [
      { label: 'Tarjetas de Afirmaciones (PDF)', type: 'PDF', icon: '📄', url: 'assets/docs/afirmaciones-yo-soy.pdf' },
      { label: 'Imagen para WhatsApp', type: 'IMG', icon: '🖼️', url: 'assets/share/yo-soy-share.jpg' }
    ],
    shareMessage: '✨ Las Afirmaciones del Ser — "Yo Soy quien cambia la frecuencia de mis pensamientos." La Nueva Colombia: {url}'
  },
  {
    id: 'v004',
    title: 'Colombia, Faro de Luz — El Propósito de esta Tierra',
    category: 'manifiestos',
    duration: '6:22',
    thumbnail: 'assets/gallery-02.jpg',
    videoType: 'youtube',
    videoSrc: '',
    description: `
      <p>Colombia no es un país cualquiera. Su geografía, su biodiversidad, su posición en el mundo y el espíritu de su gente guardan un propósito mayor que el que hemos sido programados para ver.</p>

      <blockquote>
        "Algo profundamente sabio nos murmura entre sueños y visiones que esta tierra bendita nació para ser el faro de luz para toda la humanidad."
      </blockquote>

      <img src="assets/gallery-02.jpg" alt="Los Andes colombianos al amanecer — luz divina sobre los valles" class="context-image" />
      <p class="context-image-caption">Los Andes colombianos — testigos de un amanecer que es también interior.</p>

      <p>En este video exploramos la visión espiritual del propósito de Colombia: un territorio diseñado para la abundancia, la creatividad y la paz — que ha sido temporalmente secuestrado por narrativas de división y miedo.</p>
      <p><strong>El despertar comienza cuando reconocemos la belleza de lo que somos y lo que tenemos.</strong></p>
    `,
    downloads: [
      { label: 'El Propósito de Colombia (PDF)', type: 'PDF', icon: '📄', url: 'assets/docs/proposito-colombia.pdf' }
    ],
    shareMessage: '🌟 Colombia, tierra de luz y propósito. La Nueva Colombia: {url}'
  },
  {
    id: 'v005',
    title: 'Propuesta 01 — Educación Emocional para la Nueva Generación',
    category: 'propuestas',
    duration: '11:08',
    thumbnail: 'assets/gallery-01.jpg',
    videoType: 'youtube',
    videoSrc: '',
    description: `
      <p>La transformación más profunda y duradera de una sociedad ocurre a través de sus niños. <strong>Esta propuesta busca integrar la educación emocional y el pensamiento consciente desde la infancia</strong>, sembrando una nueva generación libre de los programas de miedo y división.</p>

      <h4>Qué proponemos</h4>
      <p>Implementar en todas las instituciones educativas del país un programa de 30 minutos semanales de:</p>
      <p>• <strong>Inteligencia emocional</strong> — reconocer y gestionar emociones<br/>
      • <strong>Meditación y atención plena</strong> — herramientas de concentración y paz<br/>
      • <strong>Pensamiento crítico</strong> — cuestionar narrativas, buscar la verdad<br/>
      • <strong>Valores universales</strong> — solidaridad, verdad, servicio</p>

      <blockquote>
        "La mente de un niño es el terreno más fértil. Lo que sembremos hoy crecerá como la Colombia del mañana."
      </blockquote>
    `,
    downloads: [
      { label: 'Propuesta Educación Emocional (PDF)', type: 'PDF', icon: '📄', url: 'assets/docs/propuesta-educacion.pdf' },
      { label: 'Imagen de difusión', type: 'IMG', icon: '🖼️', url: 'assets/share/propuesta-educacion-share.jpg' }
    ],
    shareMessage: '🎓 Propuesta: Educación Emocional para los niños de Colombia. La Nueva Colombia: {url}'
  },
  {
    id: 'v006',
    title: 'Testimonio — Cómo la meditación cambió mi perspectiva',
    category: 'testimonios',
    duration: '7:15',
    thumbnail: 'assets/gallery-03.jpg',
    videoType: 'youtube',
    videoSrc: '',
    description: `
      <p>María Fernanda, colombiana de Pereira, comparte su experiencia de 6 meses practicando las meditaciones del movimiento y cómo esto ha transformado no solo su vida personal sino también sus relaciones familiares y su participación en la comunidad.</p>

      <blockquote>
        "Antes veía las noticias y me llenaba de rabia e impotencia. Hoy entiendo que esa energía no me pertenece. Tengo el poder de elegir dónde pongo mi atención."
        <cite>— María Fernanda R., Pereira</cite>
      </blockquote>

      <p>Si tienes un testimonio que quieras compartir con el movimiento, <strong>envíalo a través del formulario de contacto</strong>. Tu historia puede despertar a otra persona.</p>
    `,
    downloads: [],
    shareMessage: '💛 Un testimonio que inspira — La Nueva Colombia: {url}'
  },
  {
    id: 'v007',
    title: 'Apoya el Movimiento — Cómo contribuir con tu donación',
    category: 'donaciones',
    duration: '3:48',
    thumbnail: 'assets/gallery-04.jpg',
    videoType: 'youtube',
    videoSrc: '',
    description: `
      <p>La Nueva Colombia es un movimiento ciudadano independiente. No recibe financiación de partidos políticos ni de gobiernos. <strong>Tu donación, sea cual sea su monto, alimenta la luz.</strong></p>

      <h4>¿A qué van destinados los recursos?</h4>
      <p>• Producción de videos y contenido de meditaciones<br/>
      • Distribución gratuita de materiales en zonas rurales<br/>
      • Capacitación de líderes comunitarios en todas las regiones<br/>
      • Mantenimiento y desarrollo de esta plataforma</p>

      <blockquote>
        "El universo responde con abundancia a quien da desde la libertad y no desde el miedo."
      </blockquote>

      <p>Métodos de donación disponibles: <strong>Nequi · Daviplata · Transferencia bancaria · PayPal</strong><br/>
      Descarga el PDF con los datos completos de donación.</p>
    `,
    downloads: [
      { label: 'Datos de Donación (PDF)', type: 'PDF', icon: '📄', url: 'assets/docs/datos-donacion.pdf' }
    ],
    shareMessage: '💛 Apoya La Nueva Colombia — un movimiento ciudadano de luz: {url}'
  },
  {
    id: 'v008',
    title: 'Proyecto 01 — Círculos de Meditación en los 32 Departamentos',
    category: 'proyectos',
    duration: '9:30',
    thumbnail: 'assets/gallery-03.jpg',
    videoType: 'youtube',
    videoSrc: '',
    description: `
      <p>El primer proyecto concreto de La Nueva Colombia: <strong>crear un círculo de meditación activo en cada uno de los 32 departamentos del país</strong> antes del 31 de diciembre de 2025.</p>

      <h4>Estado actual del proyecto</h4>
      <p>✅ Activos: Antioquia, Valle del Cauca, Bogotá D.C., Santander<br/>
      🔄 En formación: Atlántico, Bolívar, Nariño, Cauca<br/>
      🔴 Pendientes: 24 departamentos</p>

      <img src="assets/gallery-01.jpg" alt="Ciudadanos colombianos en plaza unida" class="context-image" />
      <p class="context-image-caption">Ciudadanos de Bogotá en el primer encuentro del movimiento.</p>

      <h4>¿Cómo unirme a un círculo?</h4>
      <p>Regístrate en el formulario principal del sitio indicando tu departamento. Te conectaremos con el coordinador de tu región o, si no hay círculo aún, te guiaremos para <strong>crear el tuyo</strong>.</p>

      <blockquote>
        "Una sola persona que medita eleva su propia frecuencia. Un círculo de diez transforma un barrio. Treinta y dos círculos pueden transformar una nación."
      </blockquote>
    `,
    downloads: [
      { label: 'Guía para crear un Círculo (PDF)', type: 'PDF', icon: '📄', url: 'assets/docs/guia-circulos.pdf' }
    ],
    shareMessage: '🌿 Proyecto: Círculos de Meditación en Colombia — La Nueva Colombia: {url}'
  },
  {
    id: 'v009',
    title: 'Para compartir — Imagen: "Tu Despertar es Inevitable"',
    category: 'compartir',
    duration: '0:45',
    thumbnail: 'assets/gallery-04.jpg',
    videoType: 'youtube',
    videoSrc: '',
    description: `
      <p>Material listo para compartir en WhatsApp, Instagram Stories y Facebook. Este corto de 45 segundos fue diseñado específicamente para <strong>viralización en redes sociales</strong>.</p>

      <p>Contiene la frase central del movimiento con fondo visual cinematográfico de Colombia. Ideal para historias de Instagram o estados de WhatsApp.</p>

      <blockquote>
        "Hoy un destello de verdad penetra el muro de división. Tu despertar es inevitable."
      </blockquote>

      <h4>Instrucciones para compartir</h4>
      <p>1. Descarga el video con el botón de abajo<br/>
      2. Ábrelo desde tu galería<br/>
      3. Compártelo directamente a tu estado de WhatsApp o historia de Instagram<br/>
      4. Añade tu reflexión personal si deseas</p>
    `,
    downloads: [
      { label: 'Video para WhatsApp (.mp4)', type: 'VIDEO', icon: '🎬', url: 'assets/share/despertar-short.mp4' },
      { label: 'Imagen estática 9:16', type: 'IMG', icon: '🖼️', url: 'assets/share/despertar-share.jpg' }
    ],
    shareMessage: '🇨🇴 ¡Tu despertar es inevitable! La Nueva Colombia: {url}'
  }
];

// ─── ENGINE ───────────────────────────────────────────────────
(function () {
  'use strict';

  const grid = document.getElementById('hub-grid');
  const tabs = document.querySelectorAll('.hub-tab');
  const modal = document.getElementById('video-modal');
  const modalClose = document.getElementById('modal-close');
  const modalPlayer = document.getElementById('modal-player');
  const modalPlaceholder = document.getElementById('modal-player-placeholder');
  const modalTitle = document.getElementById('modal-video-title');
  const modalCatBadge = document.getElementById('modal-cat-badge');
  const modalMeta = document.getElementById('modal-meta');
  const modalDescBody = document.getElementById('modal-desc-body');
  const descToggle = document.getElementById('desc-toggle');
  const downloadsList = document.getElementById('downloads-list');
  const modalDownloads = document.getElementById('modal-downloads');
  const relatedList = document.getElementById('related-list');

  let currentVideoId = null;
  let currentCat = 'todos';

  // ── Category labels ──
  const CAT_LABELS = {
    manifiestos:  'Manifiestos',
    meditaciones: 'Meditaciones',
    propuestas:   'Propuestas',
    testimonios:  'Testimonios',
    noticias:     'Noticias',
    compartir:    'Para Compartir',
    donaciones:   'Donaciones',
    proyectos:    'Proyectos'
  };

  // ── Special cards for Donaciones & Proyectos ──
  const SPECIAL_CARDS = {
    donaciones: `
      <div class="hub-special-card hub-special-card--gold">
        <div class="hub-special-card__icon">💛</div>
        <div class="hub-special-card__body">
          <p class="hub-special-card__eyebrow">Movimiento Independiente</p>
          <h3 class="hub-special-card__title">Alimenta la Luz</h3>
          <p class="hub-special-card__desc">La Nueva Colombia no recibe financiación de partidos ni gobiernos. Cada donación, sea cual sea su monto, produce meditaciones, contenido y materiales que llegan gratis a comunidades rurales y urbanas de todo el país.</p>
          <div class="hub-donation-methods">
            <div class="donation-method">
              <span class="donation-method__icon">📱</span>
              <div>
                <p class="donation-method__name">Nequi / Daviplata</p>
                <p class="donation-method__value">+57 300 000 0000</p>
              </div>
            </div>
            <div class="donation-method">
              <span class="donation-method__icon">🏦</span>
              <div>
                <p class="donation-method__name">Transferencia Bancaria</p>
                <p class="donation-method__value">Datos disponibles en PDF</p>
              </div>
            </div>
            <div class="donation-method">
              <span class="donation-method__icon">🌐</span>
              <div>
                <p class="donation-method__name">PayPal Internacional</p>
                <p class="donation-method__value">Próximamente disponible</p>
              </div>
            </div>
          </div>
          <blockquote class="hub-special-card__quote">"El universo responde con abundancia a quien da desde la libertad y no desde el miedo."</blockquote>
          <a href="assets/docs/datos-donacion.pdf" download class="btn btn--primary btn--sm" style="margin-top:1.25rem; display:inline-flex;">
            📄 Descargar datos de donación
          </a>
        </div>
      </div>`,
    proyectos: `
      <div class="hub-special-card hub-special-card--emerald">
        <div class="hub-special-card__icon">🌿</div>
        <div class="hub-special-card__body">
          <p class="hub-special-card__eyebrow">Iniciativas Concretas</p>
          <h3 class="hub-special-card__title">Proyectos en Marcha</h3>
          <p class="hub-special-card__desc">Transformar Colombia no es solo una idea — es un trabajo que ya está comenzando. Aquí puedes ver el estado real de cada proyecto, unirte al que más resuene con tu propósito, o proponer uno nuevo.</p>
          <div class="hub-projects-list">
            <div class="hub-project-item">
              <div class="hub-project-item__head">
                <span class="hub-project-item__name">Círculos de Meditación — 32 Departamentos</span>
                <span class="hub-project-item__pct">25%</span>
              </div>
              <div class="hub-project-item__bar"><div class="hub-project-item__fill" style="width:25%; background:hsl(152,52%,42%)"></div></div>
              <p class="hub-project-item__status">✅ Activos: Antioquia, Valle, Bogotá, Santander &nbsp;·&nbsp; 🔄 En formación: 4 más</p>
            </div>
            <div class="hub-project-item">
              <div class="hub-project-item__head">
                <span class="hub-project-item__name">Educación Emocional en Escuelas Públicas</span>
                <span class="hub-project-item__pct">10%</span>
              </div>
              <div class="hub-project-item__bar"><div class="hub-project-item__fill" style="width:10%; background:hsl(220,62%,62%)"></div></div>
              <p class="hub-project-item__status">🔄 Diseño del programa piloto en curso</p>
            </div>
            <div class="hub-project-item">
              <div class="hub-project-item__head">
                <span class="hub-project-item__name">Biblioteca Digital de Meditaciones Guiadas</span>
                <span class="hub-project-item__pct">40%</span>
              </div>
              <div class="hub-project-item__bar"><div class="hub-project-item__fill" style="width:40%; background:hsl(45,98%,51%)"></div></div>
              <p class="hub-project-item__status">✅ 6 meditaciones grabadas &nbsp;·&nbsp; 🔄 9 en producción</p>
            </div>
            <div class="hub-project-item">
              <div class="hub-project-item__head">
                <span class="hub-project-item__name">Red Nacional de Líderes Comunitarios</span>
                <span class="hub-project-item__pct">5%</span>
              </div>
              <div class="hub-project-item__bar"><div class="hub-project-item__fill" style="width:5%; background:hsl(280,55%,60%)"></div></div>
              <p class="hub-project-item__status">🔴 Fase de planeación — ¡Inscríbete como líder!</p>
            </div>
          </div>
          <a href="#unete" class="btn btn--primary btn--sm" style="margin-top:1.5rem; display:inline-flex;">
            Quiero unirme a un proyecto →
          </a>
        </div>
      </div>`
  };

  // ── Render grid ──
  function renderGrid(cat) {
    const filtered = cat === 'todos' ? VIDEOS : VIDEOS.filter(v => v.category === cat);
    grid.innerHTML = '';

    // Inject special card for donaciones / proyectos
    if (SPECIAL_CARDS[cat]) {
      const wrapper = document.createElement('div');
      wrapper.className = 'hub-special-card-wrap';
      wrapper.innerHTML = SPECIAL_CARDS[cat];
      grid.appendChild(wrapper);
    }

    if (!filtered.length && !SPECIAL_CARDS[cat]) {
      grid.innerHTML = '<p class="hub-empty">Contenido en camino… pronto encontrarás recursos en esta categoría. ✨</p>';
      return;
    }

    filtered.forEach((v, i) => {
      const card = document.createElement('article');
      card.className = 'video-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `Ver video: ${v.title}`);
      card.dataset.id = v.id;
      card.innerHTML = `
        <div class="video-card__thumb">
          <img src="${v.thumbnail}" alt="${v.title}" loading="${i < 4 ? 'eager' : 'lazy'}" decoding="async" />
          <div class="video-card__play" aria-hidden="true">
            <div class="video-card__play-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </div>
          </div>
          <span class="video-card__duration">${v.duration}</span>
          <span class="video-card__cat-badge cat-${v.category}">${CAT_LABELS[v.category] || v.category}</span>
        </div>
        <div class="video-card__body">
          <h3 class="video-card__title">${v.title}</h3>
          <div class="video-card__meta">
            <span>${CAT_LABELS[v.category] || v.category}</span>
            <span class="video-card__meta-dot">·</span>
            <span>${v.duration}</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => openModal(v.id));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(v.id); } });
      grid.appendChild(card);
    });
  }

  // ── Tabs ──
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      currentCat = tab.dataset.cat;
      renderGrid(currentCat);
    });
  });

  // ── Open modal ──
  function openModal(id) {
    const video = VIDEOS.find(v => v.id === id);
    if (!video) return;
    currentVideoId = id;

    // Title & badge
    modalTitle.textContent = video.title;
    modalCatBadge.textContent = CAT_LABELS[video.category] || video.category;
    modalCatBadge.className = `modal-cat-badge cat-${video.category}`;
    modalMeta.textContent = `${CAT_LABELS[video.category]} · ${video.duration}`;

    // Player
    const existingFrame = modalPlayer.querySelector('iframe, video');
    if (existingFrame) existingFrame.remove();
    modalPlaceholder.style.display = '';

    if (video.videoSrc) {
      modalPlaceholder.style.display = 'none';
      if (video.videoType === 'youtube') {
        const id = extractYouTubeId(video.videoSrc);
        if (id) {
          const iframe = document.createElement('iframe');
          iframe.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
          iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
          iframe.allowFullscreen = true;
          modalPlayer.appendChild(iframe);
        }
      } else if (video.videoType === 'local') {
        const vid = document.createElement('video');
        vid.src = video.videoSrc;
        vid.controls = true;
        vid.autoplay = true;
        vid.playsInline = true;
        modalPlayer.appendChild(vid);
      } else if (video.videoType === 'vimeo') {
        const vid_id = video.videoSrc.split('/').pop();
        const iframe = document.createElement('iframe');
        iframe.src = `https://player.vimeo.com/video/${vid_id}?autoplay=1`;
        iframe.allow = 'autoplay; fullscreen; picture-in-picture';
        iframe.allowFullscreen = true;
        modalPlayer.appendChild(iframe);
      }
    }

    // Description
    modalDescBody.innerHTML = video.description || '<p>Descripción próximamente disponible.</p>';
    modalDescBody.classList.remove('collapsed');
    descToggle.classList.remove('collapsed');
    descToggle.setAttribute('aria-expanded', 'true');

    // Downloads
    if (video.downloads && video.downloads.length) {
      downloadsList.innerHTML = video.downloads.map(d => `
        <a class="download-link" href="${d.url}" download aria-label="Descargar ${d.label}">
          <span class="dl-icon">${d.icon}</span>
          <span class="dl-info">
            <span class="dl-name">${d.label}</span>
            <span class="dl-type">${d.type}</span>
          </span>
        </a>
      `).join('');
      modalDownloads.hidden = false;
    } else {
      modalDownloads.hidden = true;
    }

    // Related
    const related = VIDEOS.filter(v => v.id !== id).slice(0, 5);
    relatedList.innerHTML = related.map(v => `
      <div class="related-item" data-id="${v.id}" role="button" tabindex="0" aria-label="Ver: ${v.title}">
        <div class="related-thumb">
          <img src="${v.thumbnail}" alt="${v.title}" loading="lazy" decoding="async" />
        </div>
        <div class="related-info">
          <div class="related-title">${v.title}</div>
          <div class="related-meta">${CAT_LABELS[v.category]} · ${v.duration}</div>
        </div>
      </div>
    `).join('');
    relatedList.querySelectorAll('.related-item').forEach(item => {
      item.addEventListener('click', () => openModal(item.dataset.id));
      item.addEventListener('keydown', e => { if (e.key === 'Enter') openModal(item.dataset.id); });
    });

    // Share buttons
    const pageUrl = `${window.location.origin}${window.location.pathname}?v=${id}`;
    const msg = (video.shareMessage || 'La Nueva Colombia: {url}').replace('{url}', pageUrl);

    document.getElementById('share-wa').onclick = () =>
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
    document.getElementById('share-fb').onclick = () =>
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`, '_blank');
    document.getElementById('share-ig').onclick = () => {
      navigator.clipboard.writeText(pageUrl).then(() => {
        alert('🔗 Link copiado. Pégalo en tu historia de Instagram o estado de WhatsApp.');
      });
    };

    const copyBtn = document.getElementById('share-copy');
    copyBtn.onclick = () => {
      navigator.clipboard.writeText(pageUrl).then(() => {
        copyBtn.classList.add('copied');
        copyBtn.textContent = '✓ Copiado';
        setTimeout(() => { copyBtn.classList.remove('copied'); copyBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copiar enlace`; }, 2500);
      });
    };

    // Show modal
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => { modal.classList.add('open'); });
    document.body.style.overflow = 'hidden';

    // Update URL
    history.pushState({ videoId: id }, '', `?v=${id}`);
  }

  // ── Close modal ──
  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Stop video
    const frame = modalPlayer.querySelector('iframe, video');
    if (frame) frame.remove();
    modalPlaceholder.style.display = '';
    currentVideoId = null;
    history.pushState({}, '', window.location.pathname);
    setTimeout(() => { modal.hidden = true; }, 300);
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  // ── Description toggle ──
  descToggle.addEventListener('click', () => {
    const collapsed = modalDescBody.classList.toggle('collapsed');
    descToggle.classList.toggle('collapsed', collapsed);
    descToggle.setAttribute('aria-expanded', String(!collapsed));
  });

  // ── YouTube ID helper ──
  function extractYouTubeId(url) {
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([^&?\/]+)/);
    return match ? match[1] : null;
  }

  // ── Deep link on load ──
  function checkDeepLink() {
    const params = new URLSearchParams(window.location.search);
    const vid = params.get('v');
    if (vid && VIDEOS.find(v => v.id === vid)) {
      setTimeout(() => openModal(vid), 600);
    }
  }

  // ── Init ──
  renderGrid('todos');
  checkDeepLink();

  // Handle back/forward
  window.addEventListener('popstate', e => {
    if (e.state && e.state.videoId) {
      openModal(e.state.videoId);
    } else {
      closeModal();
    }
  });

})();
