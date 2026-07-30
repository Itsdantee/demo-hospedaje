/* ═══════════════════════════════════════════════
   HOTEL SIERRA DORADA — script.js

   CÓMO PERSONALIZAR:
   Editá SOLO el objeto CONFIG de abajo.
   Todo el DOM se inyecta desde aquí automáticamente.
   No es necesario tocar el index.html para cambiar
   textos, precios, habitaciones ni datos de contacto.
   ═══════════════════════════════════════════════ */


/* ═══════════════════════════════════════════════
   CONFIG — FUENTE ÚNICA DE DATOS
   ═══════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════
   COMPLEJO DE CABAÑAS — CONFIG
   Reemplaza el const CONFIG del hotel
   ═══════════════════════════════════════════════ */
const CONFIG = {

  hotel: {
    nombre:      "Complejo Los Algarrobos",
    slogan:      "Naturaleza, descanso y privacidad en las sierras puntanas",
    lugar:       "Merlo, San Luis",
    descripcion: "Un refugio de paz en el corazón de las sierras. Cabañas privadas rodeadas de naturaleza, ideales para desconectarse en familia o en pareja.",
  },

  contacto: {
    whatsapp:       "549XXXXXXXXXX",
    mensajeDefault: "Hola, me gustaría consultar disponibilidad y tarifas para el Complejo Los Algarrobos.",
    telefono:       "+54 266 500-0000",
    email:          "reservas@losalgarrobos.com.ar",
    emailEventos:   "contacto@losalgarrobos.com.ar",
    direccion:      "Ruta Provincial 1 km 8 — Villa de Merlo, San Luis",
    instagram:      "@losalgarroboscabanas",
    horarios: {
      recepcion: "8:00 a 20:00 hs",
      checkin:   "14:00 hs",
      checkout:  "10:00 hs"
    },
    mapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3374.2!2d-66.3360!3d-33.2955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDE3JzQ0LjgiUyA2NsKwMjAnMTAuMCJX!5e0!3m2!1ses!2sar!4v1"
  },

  habitaciones: [
    {
      id:         "alpina-2",
      categoria:  "Cabaña Alpina para 2",
      m2:         35,
      capacidad:  2,
      descripcion: "Cabaña romántica para parejas con galería privada y vistas a las sierras. El lugar ideal para desconectarse del todo.",
      precio:     58000,
      imagen:     "img/CAlpina.jpg",
      gradiente:  "linear-gradient(135deg, #1e2d14 0%, #3a5228 100%)",
      amenities:  ["Galería privada con vista", "Asador individual", "Cocina equipada", "Cochera techada", "Smart TV", "A/C y calefacción"]
    },
    {
      id:         "familiar-4",
      categoria:  "Cabaña Familiar para 4",
      m2:         55,
      capacidad:  4,
      descripcion: "Dos dormitorios, cocina completa y parque privado con asador. Los chicos tienen su propio espacio y los padres el suyo.",
      precio:     85000,
      imagen:     "img/CabañaFamiliar.jpg",
      gradiente:  "linear-gradient(135deg, #2d1e10 0%, #5a3a20 100%)",
      amenities:  ["2 dormitorios", "Parque y jardín privado", "Asador individual", "Cocina completa", "Vajilla y utensilios", "Cochera techada", "Smart TV", "A/C y calefacción"]
    },
    {
      id:         "premium-6",
      categoria:  "Cabaña Premium para 6",
      m2:         80,
      capacidad:  6,
      descripcion: "Tres dormitorios, living amplio y galería panorámica. Perfecta para grupos de amigos o familias numerosas que quieren espacio y confort.",
      precio:     125000,
      imagen:     "img/Premium.jpg",
      gradiente:  "linear-gradient(135deg, #1e2a10 0%, #3a4e20 100%)",
      amenities:  ["3 dormitorios", "Living comedor amplio", "Galería panorámica", "Asador individual", "Cocina completa", "Vajilla y utensilios", "Cochera techada", "2 baños", "Smart TV", "A/C y calefacción"]
    },
    {
      id:         "casa-campo-8",
      categoria:  "Casa de Campo para 8",
      m2:         120,
      capacidad:  8,
      descripcion: "La opción grande para cumpleaños, eventos familiares o grupos. Parque exclusivo, fogón, galería cubierta amplia y total privacidad.",
      precio:     185000,
      imagen:     "img/CdeCampo.jpg",
      gradiente:  "linear-gradient(135deg, #2a1a08 0%, #503218 100%)",
      amenities:  ["4 dormitorios", "Parque exclusivo", "Fogón y asador", "Galería cubierta grande", "Cocina completa", "Vajilla completa", "2 cocheras", "3 baños", "Smart TV", "A/C y calefacción"]
    }
  ],

  servicios: [
    {
      nombre: "Piscina al Aire Libre",
      desc:   "Pileta con solarium y reposeras. Abierta de octubre a abril.",
      icono: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 12h20M2 17c1.5 0 2.5-1 4-1s2.5 1 4 1 2.5-1 4-1 2.5 1 4 1M7 12V7a5 5 0 0110 0v5"/></svg>`
    },
    {
      nombre: "Parque y Jardín",
      desc:   "Amplios espacios verdes compartidos para disfrutar al aire libre.",
      icono: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 22V12M12 12C12 12 7 10 7 5a5 5 0 0110 0c0 5-5 7-5 7z"/><path d="M12 12c0 0-4 1-6 5h12c-2-4-6-5-6-5z"/></svg>`
    },
    {
      nombre: "Juegos para Niños",
      desc:   "Hamacas, tobogán y espacio de juegos en el parque central.",
      icono: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="5" r="2"/><path d="M12 7v5l3 3M8 10l-2 5M16 10l2 5M6 22l2-7M18 22l-2-7"/></svg>`
    },
    {
      nombre: "Pet Friendly",
      desc:   "Aceptamos mascotas en todas las cabañas. Traé a tu compañero.",
      icono: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703 1.725 1.722 3.656 1 1.261-.472 1.96-1.45 1.984-2M14.5 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.96-1.45-1.984-2"/><path d="M8 14v.5A3.5 3.5 0 0011.5 18h1a3.5 3.5 0 003.5-3.5V14a2 2 0 00-2-2h-4a2 2 0 00-2 2z"/></svg>`
    },
    {
      nombre: "Asesoramiento Turístico",
      desc:   "Te contamos los mejores circuitos, senderos y actividades de la zona.",
      icono: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`
    },
    {
      nombre: "Wi-Fi en Todo el Predio",
      desc:   "Señal estable en cabañas, piscina y espacios comunes.",
      icono: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/></svg>`
    },
    {
      nombre: "Parrilla Comunitaria",
      desc:   "Zona de asado cubierta con mesas para compartir con otros huéspedes.",
      icono: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 12h16M8 12V6a4 4 0 018 0v6M6 12l-2 8h16l-2-8M9 20l1-4M15 20l-1-4"/></svg>`
    },
    {
      nombre: "Recepción 8 a 20 hs",
      desc:   "Atención personalizada para check-in, consultas y emergencias.",
      icono: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`
    }
  ],

  galeria: [
    { alt: "Cabaña entre los árboles",      gradiente: "linear-gradient(135deg, #1e2d14, #3a5228)", span: "tall" },
    { alt: "Piscina al aire libre",          gradiente: "linear-gradient(135deg, #0e2030, #1a3d50)" },
    { alt: "Interior cabaña premium",        gradiente: "linear-gradient(135deg, #2d1e10, #5a3a20)" },
    { alt: "Atardecer en las sierras",       gradiente: "linear-gradient(135deg, #3d1e08, #8b4510)", span: "large" },
    { alt: "Parque y jardín del complejo",   gradiente: "linear-gradient(135deg, #1a2810, #304820)" }
  ],

  ubicacion: {
    distancias: [
      { lugar: "Río de los Sauces",         distancia: "1.5 km — 5 min a pie" },
      { lugar: "Centro de Villa de Merlo",   distancia: "3 km — 8 min en auto" },
      { lugar: "Cerro Warcalde (trekking)",  distancia: "8 km — 15 min en auto" },
      { lugar: "Dique La Florida",           distancia: "22 km — 25 min en auto" },
      { lugar: "Sierras de los Comechingones", distancia: "15 km — 20 min en auto" }
    ],
    transfer: "Coordinamos traslados desde el terminal de Villa de Merlo o desde San Luis Capital. Consultanos al reservar."
  }

};


/* ═══════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════ */

function buildWAUrl(mensaje) {
  const num = CONFIG.contacto.whatsapp;
  const msg = mensaje || CONFIG.contacto.mensajeDefault;
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && value !== undefined) el.textContent = value;
}

function setHTML(id, value) {
  const el = document.getElementById(id);
  if (el && value !== undefined) el.innerHTML = value;
}

function setHref(id, url) {
  const el = document.getElementById(id);
  if (el) el.href = url;
}

// Formatear número ARS con puntos de miles
function formatARS(num) {
  return '$' + num.toLocaleString('es-AR');
}

// Formatear fecha para mostrar al humano
function formatFecha(isoDate) {
  if (!isoDate) return '';
  // Agregar T12:00 para evitar desfase de zona horaria
  const d = new Date(isoDate + 'T12:00:00');
  return d.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

// Calcular cantidad de noches entre dos fechas
function calcNoches(checkin, checkout) {
  const d1 = new Date(checkin  + 'T12:00:00');
  const d2 = new Date(checkout + 'T12:00:00');
  return Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
}

// Setear fecha mínima en inputs type="date"
function hoyISO() {
  const h = new Date();
  return h.toISOString().split('T')[0];
}


/* ═══════════════════════════════════════════════
   RENDER — DATOS GENERALES DEL HOTEL
   ═══════════════════════════════════════════════ */
function renderHotel() {
  const { hotel, contacto } = CONFIG;
  const waUrl = buildWAUrl();

  // SEO
  document.title = `${hotel.nombre} — ${hotel.lugar}`;
  const meta = document.getElementById('meta-desc');
  if (meta) meta.content = `${hotel.nombre}. ${hotel.descripcion} Reservas por WhatsApp.`;

  // Navbar
  setText('navbar-brand', hotel.nombre);

  // Hero
  setText('hero-lugar', hotel.lugar);
  setText('hero-sub',   hotel.descripcion);
  setText('hero-eyebrow', hotel.lugar + ', Argentina');

  // Navbar CTA
  setHref('btn-navbar-reserva', waUrl);

  // FAB
  setHref('fab-wa', waUrl);

  // Contacto WA
  setHref('btn-contacto-wa', waUrl);

  // Footer
  setText('footer-brand',       hotel.nombre);
  setText('footer-nombre-copy', hotel.nombre);
  setText('footer-direccion',   contacto.direccion);
  setText('footer-year',        new Date().getFullYear());

  // Mapa
  const iframe = document.getElementById('mapa-iframe');
  if (iframe && contacto.mapsUrl) iframe.src = contacto.mapsUrl;

  // Check-in / Check-out
  setText('checkin-hora',  contacto.horarios.checkin);
  setText('checkout-hora', contacto.horarios.checkout);

  // Transfer
  setText('transfer-info', CONFIG.ubicacion.transfer);
}


/* ═══════════════════════════════════════════════
   RENDER — HABITACIONES
   Cada card tiene formulario inline de reserva
   ═══════════════════════════════════════════════ */
function renderHabitaciones() {
  const grid = document.getElementById('habitaciones-grid');
  if (!grid) return;

  const hoy = hoyISO();

  grid.innerHTML = CONFIG.habitaciones.map(hab => {
    const amenitiesHTML = hab.amenities
      .map(a => `<span class="amenity-tag">${a}</span>`)
      .join('');

    // Imagen o placeholder con gradiente
    const imgHTML = `
          <img src="${hab.imagen}" alt="${hab.categoria}" style="width:100%;height:100%;object-fit:cover;">

    `;

    return `
      <article class="room-card reveal" data-id="${hab.id}" data-categoria="${hab.categoria}">

        <div class="room-card__img-wrap">${imgHTML}</div>

        <div class="room-card__body">
          <span class="room-card__categoria">${hab.categoria}</span>

          <div class="room-card__meta">
            <span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
              ${hab.m2} m²
            </span>
            <span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
              Hasta ${hab.capacidad} persona${hab.capacidad > 1 ? 's' : ''}
            </span>
          </div>

          <p class="room-card__desc">${hab.descripcion}</p>

          <ul class="room-card__amenities" aria-label="Servicios incluidos">
            ${amenitiesHTML}
          </ul>

          <div class="room-card__footer">
            <div class="room-card__precio">
              <span class="precio-monto">${formatARS(hab.precio)}</span>
              <span class="precio-label">por noche</span>
            </div>
            <button class="btn-consultar" data-id="${hab.id}" aria-expanded="false" aria-controls="form-${hab.id}">
              Consultar disponibilidad
            </button>
          </div>
        </div>

        <!-- Formulario de reserva inline — oculto hasta hacer clic -->
        <div class="room-form" id="form-${hab.id}" aria-hidden="true">
          <div class="room-form__grid">
            <div class="form-field">
              <label for="checkin-${hab.id}">Check-in</label>
              <input type="date" id="checkin-${hab.id}" class="form-input"
                     data-type="checkin" min="${hoy}" aria-label="Fecha de check-in">
            </div>
            <div class="form-field">
              <label for="checkout-${hab.id}">Check-out</label>
              <input type="date" id="checkout-${hab.id}" class="form-input"
                     data-type="checkout" min="${hoy}" aria-label="Fecha de check-out">
            </div>
            <div class="form-field">
              <label for="adultos-${hab.id}">Adultos</label>
              <input type="number" id="adultos-${hab.id}" class="form-input"
                     data-type="adultos" min="1" max="10" value="2" aria-label="Cantidad de adultos">
            </div>
            <div class="form-field">
              <label for="menores-${hab.id}">Menores</label>
              <input type="number" id="menores-${hab.id}" class="form-input"
                     data-type="menores" min="0" max="10" value="0" aria-label="Cantidad de menores">
            </div>
          </div>

          <p class="form-error" id="error-${hab.id}" hidden role="alert"></p>

          <button class="btn-wa-reserva" data-id="${hab.id}" data-categoria="${hab.categoria}" data-precio="${hab.precio}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.555 4.116 1.527 5.845L0 24l6.335-1.507A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.374l-.36-.214-3.727.977.995-3.635-.235-.374A9.818 9.818 0 1121.818 12 9.818 9.818 0 0112 21.818z"/>
            </svg>
            Enviar consulta por WhatsApp
          </button>
        </div>

      </article>
    `;
  }).join('');

  // Activar lógica de los formularios
  initRoomForms();
}


/* ═══════════════════════════════════════════════
   LÓGICA — FORMULARIOS DE RESERVA POR HABITACIÓN
   ═══════════════════════════════════════════════ */
function initRoomForms() {

  // ── Botón "Consultar disponibilidad" → toggle formulario ──
  document.querySelectorAll('.btn-consultar').forEach(btn => {
    btn.addEventListener('click', () => {
      const id   = btn.dataset.id;
      const form = document.getElementById('form-' + id);
      if (!form) return;

      const isOpen = form.classList.contains('open');

      // Cerrar todos los formularios abiertos
      document.querySelectorAll('.room-form.open').forEach(f => {
        f.classList.remove('open');
        f.setAttribute('aria-hidden', 'true');
      });
      document.querySelectorAll('.btn-consultar.active').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-expanded', 'false');
      });

      // Abrir/cerrar el actual
      if (!isOpen) {
        form.classList.add('open');
        form.setAttribute('aria-hidden', 'false');
        btn.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');

        // Scroll suave hacia el formulario
        setTimeout(() => {
          form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
      }
    });
  });

  // ── Actualizar mínimo de checkout cuando cambia checkin ──
  document.querySelectorAll('[data-type="checkin"]').forEach(input => {
    input.addEventListener('change', () => {
      const id      = input.id.replace('checkin-', '');
      const coInput = document.getElementById('checkout-' + id);
      if (!coInput) return;

      // Mínimo de checkout = día siguiente al checkin
      if (input.value) {
        const siguiente = new Date(input.value + 'T12:00:00');
        siguiente.setDate(siguiente.getDate() + 1);
        coInput.min   = siguiente.toISOString().split('T')[0];
        // Si el checkout actual es anterior al nuevo mínimo, limpiarlo
        if (coInput.value && coInput.value <= input.value) {
          coInput.value = '';
        }
      }
    });
  });

  // ── Botón "Enviar consulta por WhatsApp" ──
  document.querySelectorAll('.btn-wa-reserva').forEach(btn => {
    btn.addEventListener('click', () => {
      const id       = btn.dataset.id;
      const categoria = btn.dataset.categoria;
      const precio   = parseInt(btn.dataset.precio, 10);
      const form     = document.getElementById('form-' + id);
      const errorEl  = document.getElementById('error-' + id);
      if (!form || !errorEl) return;

      const checkin  = form.querySelector('[data-type="checkin"]').value;
      const checkout = form.querySelector('[data-type="checkout"]').value;
      const adultos  = form.querySelector('[data-type="adultos"]').value  || '1';
      const menores  = form.querySelector('[data-type="menores"]').value  || '0';

      // ── Validación ──
      errorEl.hidden = true;
      errorEl.textContent = '';

      if (!checkin || !checkout) {
        errorEl.textContent = 'Por favor completá las fechas de check-in y check-out.';
        errorEl.hidden = false;
        return;
      }

      const d1 = new Date(checkin  + 'T12:00:00');
      const d2 = new Date(checkout + 'T12:00:00');

      if (d2 <= d1) {
        errorEl.textContent = 'La fecha de check-out debe ser posterior al check-in.';
        errorEl.hidden = false;
        return;
      }

      // ── Construir mensaje ──
      const noches = calcNoches(checkin, checkout);
      const total  = precio * noches;

      const adultosNum = parseInt(adultos, 10);
      const menoresNum = parseInt(menores, 10);

      const parteAdultos = `${adultosNum} adulto${adultosNum !== 1 ? 's' : ''}`;
      const parteMenores = menoresNum > 0
        ? ` y ${menoresNum} menor${menoresNum !== 1 ? 'es' : ''}`
        : '';

      const mensaje =
        `Hola, me comunico del área de Reservas del Hotel Sierra Dorada.\n\n` +
        `Quisiera consultar disponibilidad para la siguiente estadía:\n\n` +
        `🏨 *Categoría:* ${categoria}\n` +
        `📅 *Check-in:*  ${formatFecha(checkin)}\n` +
        `📅 *Check-out:* ${formatFecha(checkout)}\n` +
        `🌙 *Noches:*    ${noches}\n` +
        `👥 *Huéspedes:* ${parteAdultos}${parteMenores}\n` +
        `💰 *Total estimado:* ${formatARS(total)}\n\n` +
        `Aguardo cotización y confirmación de disponibilidad. ¡Gracias!`;

      window.open(buildWAUrl(mensaje), '_blank');
    });
  });
}


/* ═══════════════════════════════════════════════
   RENDER — SERVICIOS
   ═══════════════════════════════════════════════ */
function renderServicios() {
  const grid = document.getElementById('servicios-grid');
  if (!grid) return;

  grid.innerHTML = CONFIG.servicios.map(s => `
    <div class="servicio-item reveal">
      <div class="servicio-item__icon" aria-hidden="true">${s.icono}</div>
      <div>
        <span class="servicio-item__nombre">${s.nombre}</span>
        <span class="servicio-item__desc">${s.desc}</span>
      </div>
    </div>
  `).join('');
}


/* ═══════════════════════════════════════════════
   RENDER — GALERÍA
   ═══════════════════════════════════════════════ */
function renderGaleria() {
  const grid = document.getElementById('galeria-grid');
  if (!grid) return;

  // Ícono de lupa para el overlay
  const lupaIcon = `
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  `;

  grid.innerHTML = CONFIG.galeria.map((item, i) => {
    let spanClass = '';
    if (item.span === 'tall') spanClass = 'galeria-item--tall';
    if (item.span === 'wide') spanClass = 'galeria-item--wide';
    if (item.span === 'large') spanClass = 'galeria-item--large';

    return `
      <div class="galeria-item ${spanClass} reveal" data-delay="${i % 3}" role="img" aria-label="${item.alt}">
        <!--
          FOTO: reemplazar el div de abajo por:
          <img src="img/galeria-${i+1}.jpg" alt="${item.alt}" style="width:100%;height:100%;object-fit:cover;">
        -->
        <img src="img/galeria-${i+1}.jpg" alt="${item.alt}" style="width:100%;height:100%;object-fit:cover;">
        <div class="galeria-item__overlay" aria-hidden="true">
          ${lupaIcon}
        </div>
      </div>
    `;
  }).join('');
}


/* ═══════════════════════════════════════════════
   RENDER — UBICACIÓN
   ═══════════════════════════════════════════════ */
function renderUbicacion() {
  const lista = document.getElementById('distancias-lista');
  if (lista) {
    lista.innerHTML = CONFIG.ubicacion.distancias.map(d => `
      <li class="distancia-item reveal">
        <div>
          <strong>${d.lugar}</strong>
          <span> — ${d.distancia}</span>
        </div>
      </li>
    `).join('');
  }
}


/* ═══════════════════════════════════════════════
   RENDER — CONTACTO
   ═══════════════════════════════════════════════ */
function renderContacto() {
  const { contacto } = CONFIG;
  const cards = document.getElementById('contacto-cards');
  if (!cards) return;

  const items = [
    {
      icono: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.79a16 16 0 006.29 6.29l1.3-1.3a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>`,
      label: "Teléfono recepción",
      valor: `<a href="tel:${contacto.telefono}">${contacto.telefono}</a>`
    },
    {
      icono: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>`,
      label: "WhatsApp reservas",
      valor: `<a href="${buildWAUrl()}" target="_blank" rel="noopener">+${contacto.whatsapp}</a>`
    },
    {
      icono: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
      label: "Email reservas",
      valor: `<a href="mailto:${contacto.email}">${contacto.email}</a>`
    },
    {
      icono: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="11" r="3"/><path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/></svg>`,
      label: "Dirección",
      valor: contacto.direccion
    },
    {
      icono: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
      label: "Instagram",
      valor: `<a href="https://instagram.com" target="_blank" rel="noopener">${contacto.instagram}</a>`
    },
    {
      icono: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
      label: "Recepción",
      valor: `Abierta ${contacto.horarios.recepcion}`
    }
  ];

  cards.innerHTML = items.map(item => `
    <div class="contacto-card reveal">
      <div class="contacto-card__icon" aria-hidden="true">${item.icono}</div>
      <div>
        <span class="contacto-card__label">${item.label}</span>
        <p class="contacto-card__value">${item.valor}</p>
      </div>
    </div>
  `).join('');
}


/* ═══════════════════════════════════════════════
   NAVBAR — Cambio de estilo al hacer scroll
   ═══════════════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function update() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}


/* ═══════════════════════════════════════════════
   HERO — Animación de entrada al cargar
   ═══════════════════════════════════════════════ */
function initHeroAnimation() {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.querySelectorAll('.hero-anim').forEach(el => {
        el.classList.add('is-visible');
      });
    });
  });
}


/* ═══════════════════════════════════════════════
   SCROLL REVEAL — IntersectionObserver
   Debe llamarse DESPUÉS de todos los renders
   ═══════════════════════════════════════════════ */
function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}


/* ═══════════════════════════════════════════════
   SMOOTH SCROLL — Links internos con offset navbar
   ═══════════════════════════════════════════════ */
function initSmoothScroll() {
  const NAV_H = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--nav-h'),
    10
  ) || 72;

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      window.scrollTo({
        top:      target.getBoundingClientRect().top + window.scrollY - NAV_H,
        behavior: 'smooth'
      });
    });
  });
}


/* ═══════════════════════════════════════════════
   REDUCCIÓN DE MOVIMIENTO — Accesibilidad
   ═══════════════════════════════════════════════ */
function handleReducedMotion() {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.reveal, .hero-anim').forEach(el => {
    el.classList.add('is-visible');
  });
}


/* ═══════════════════════════════════════════════
   INIT — Punto de entrada
   ═══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  handleReducedMotion(); // siempre primero

  // Renders — todo el contenido desde CONFIG
  renderHotel();
  renderHabitaciones(); // incluye initRoomForms() internamente
  renderServicios();
  renderGaleria();
  renderUbicacion();
  renderContacto();

  // Comportamientos — DESPUÉS de todos los renders
  initHeroAnimation();
  initNavbar();
  initReveal();       // observar todos los .reveal ya renderizados
  initSmoothScroll();
});