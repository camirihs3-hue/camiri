/* =====================================================================
   CAMIRI · Reformas a medida
   JavaScript común a todas las páginas.
   Se carga desde /assets/app.js, así el navegador lo guarda en caché.
   ===================================================================== */

/* ---------------------------------------------------------------------
   MEDICIÓN Y PUBLICIDAD — PON AQUÍ TUS IDs
   Deja vacío ('') lo que no uses. Lo vacío no se carga.
   --------------------------------------------------------------------- */
const PIXELS = {
  googleAnalytics: 'G-SVCJ6T6VP5',
  googleAds: '',
  googleAdsConversion: '',
  metaPixel: '',
};

/* ---------------------------------------------------------------------
   OPINIONES DE CLIENTES — reseñas reales de Google.
   Si la lista está vacía, la sección no aparece.
   --------------------------------------------------------------------- */
const OPINIONES = [
  { texto: 'Muy buena experiencia, he reformado toda mi casa y la verdad que estoy muy contento tanto en tiempos, acabados como en limpieza. Hugo es un profesional. Si queréis hacer una reforma como Dios manda, os lo recomiendo.',
    autor: 'Rafael C.', ctx: 'Reforma integral de vivienda' },
  { texto: 'Me reformaron el baño y cambiaron el lavabo, y el resultado ha sido perfecto. Trabajan rápido, con mucho cuidado y dejan todo muy limpio. El trato ha sido excelente, siempre atentos a mis necesidades.',
    autor: 'Rossy S.', ctx: 'Reforma de baño' },
  { texto: 'Encantado de trabajar con Hugo, grandes profesionales y como personas un 10. Ya son muchos años confiando en ellos para el mantenimiento de nuestras tiendas.',
    autor: 'Alberto P.', ctx: 'Mantenimiento de locales' },
];

const ENLACE_GOOGLE = 'https://share.google/0VAn1MZV6LBWYMFrl';

/* =====================================================================
   Consentimiento y medición
   Google se carga con todo DENEGADO hasta que el visitante acepta.
   Así se cumple el RGPD sin perder la estimación de visitas.
   ===================================================================== */
let _googleCargado = false, _metaCargado = false;

function initGoogle() {
  if (_googleCargado) return;
  if (!PIXELS.googleAnalytics && !PIXELS.googleAds) return;
  _googleCargado = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };

  const aceptado = leer('cookies') === 'accepted';
  gtag('consent', 'default', {
    ad_storage: aceptado ? 'granted' : 'denied',
    ad_user_data: aceptado ? 'granted' : 'denied',
    ad_personalization: aceptado ? 'granted' : 'denied',
    analytics_storage: aceptado ? 'granted' : 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });

  const id = PIXELS.googleAnalytics || PIXELS.googleAds;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(s);

  gtag('js', new Date());
  if (PIXELS.googleAnalytics) gtag('config', PIXELS.googleAnalytics);
  if (PIXELS.googleAds) gtag('config', PIXELS.googleAds);
}

function cargarMeta() {
  if (_metaCargado || !PIXELS.metaPixel) return;
  _metaCargado = true;
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
    };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v;
    s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s)
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', PIXELS.metaPixel);
  fbq('track', 'PageView');
}

function evento(nombre) {
  if (window.gtag) {
    if (nombre === 'Lead') {
      gtag('event', 'generate_lead', { form: 'visita' });
      if (PIXELS.googleAdsConversion) {
        gtag('event', 'conversion', { send_to: PIXELS.googleAdsConversion });
      }
    } else {
      gtag('event', 'contacto', { metodo: nombre });
    }
  }
  if (window.fbq) fbq('track', nombre === 'Lead' ? 'Lead' : 'Contact');
}

/* localStorage falla en ventanas privadas: nunca sin try/catch. */
function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }

function cookieAceptar() {
  guardar('cookies', 'accepted');
  cerrarCookies();
  if (window.gtag) {
    gtag('consent', 'update', {
      ad_storage: 'granted', ad_user_data: 'granted',
      ad_personalization: 'granted', analytics_storage: 'granted'
    });
  }
  cargarMeta();
}
function cookieRechazar() { guardar('cookies', 'rejected'); cerrarCookies(); }
function cerrarCookies() {
  const b = document.getElementById('cookies');
  if (b) b.classList.remove('ver');
}
function initCookies() {
  initGoogle();
  const estado = leer('cookies');
  if (estado === 'accepted') { cargarMeta(); return; }
  if (estado) return;
  const b = document.getElementById('cookies');
  if (b) setTimeout(() => b.classList.add('ver'), 1600);
}

/* =====================================================================
   Cabecera: se fija y se reduce al bajar
   ===================================================================== */
function initCabecera() {
  const cab = document.querySelector('.cab');
  if (!cab) return;
  let ultimo = -1;
  const act = () => {
    const y = window.scrollY;
    if (y === ultimo) return;
    ultimo = y;
    cab.classList.toggle('fija', y > 60);
  };
  act();
  window.addEventListener('scroll', () => requestAnimationFrame(act), { passive: true });
}

/* =====================================================================
   Menú de móvil
   ===================================================================== */
function initMenu() {
  const btn = document.querySelector('.hamb');
  const menu = document.getElementById('menu');
  if (!btn || !menu) return;

  const enlaces = menu.querySelectorAll('.menu-link');

  btn.addEventListener('click', () => {
    const abierto = !menu.classList.contains('abierto');
    menu.classList.toggle('abierto', abierto);
    btn.classList.toggle('abierto', abierto);
    btn.setAttribute('aria-expanded', String(abierto));
    document.body.classList.toggle('bloqueado', abierto);
    /* Los enlaces entran uno detrás de otro. */
    enlaces.forEach((a, i) => {
      a.style.transitionDelay = abierto ? (0.12 + i * 0.055) + 's' : '0s';
    });
  });
}

/* =====================================================================
   Aparición al entrar en pantalla
   ===================================================================== */
function initReveal() {
  const objetivos = document.querySelectorAll('.rev, .foto-rev, .filete-anim');
  if (!objetivos.length) return;
  if (!('IntersectionObserver' in window)) {
    objetivos.forEach(el => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  objetivos.forEach(el => io.observe(el));
}

/* =====================================================================
   Cifras que cuentan hacia arriba
   ===================================================================== */
function initCifras() {
  const cifras = document.querySelectorAll('[data-cuenta]');
  if (!cifras.length || !('IntersectionObserver' in window)) {
    cifras.forEach(c => c.textContent = c.dataset.prefijo + c.dataset.cuenta + c.dataset.sufijo);
    return;
  }
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      io.unobserve(el);
      const fin = parseInt(el.dataset.cuenta, 10);
      const pre = el.dataset.prefijo || '';
      const suf = el.dataset.sufijo || '';
      const dur = 1700;
      const t0 = performance.now();
      const paso = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        /* Se frena al final, como todo en esta página. */
        const e2 = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + Math.round(fin * e2) + suf;
        if (p < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    });
  }, { threshold: 0.5 });
  cifras.forEach(c => io.observe(c));
}

/* =====================================================================
   Opiniones de clientes
   ===================================================================== */
function pintarOpiniones() {
  const cont = document.getElementById('opiniones');
  if (!cont || !OPINIONES.length) return;
  cont.innerHTML = OPINIONES.map((o, i) => `
    <figure class="testimonio rev rev-${i + 1}">
      <blockquote>«${o.texto}»</blockquote>
      <figcaption>
        <div class="autor">${o.autor}</div>
        <div class="ctx">${o.ctx}</div>
      </figcaption>
    </figure>`).join('');
  const enl = document.getElementById('enlace-google');
  if (enl) enl.setAttribute('href', ENLACE_GOOGLE);
  initReveal();
}

/* =====================================================================
   Formulario de visita
   ===================================================================== */
async function enviarForm(e) {
  e.preventDefault();
  const form = e.target.closest('form');
  const btn = form.querySelector('[type="submit"]');
  const txt = btn.querySelector('span');
  const original = txt.textContent;

  const datos = Object.fromEntries(new FormData(form).entries());

  /* Trampa antispam: invisible para personas, irresistible para robots. */
  if (datos._gotcha) { txt.textContent = 'Enviado'; return; }

  if (!datos.nombre || !datos.nombre.trim() || !datos.telefono || !datos.telefono.trim()) {
    avisar(form, 'Necesitamos tu nombre y tu teléfono para llamarte.');
    return;
  }
  if (datos.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(datos.email)) {
    avisar(form, 'Revisa el email, parece que falta algo.');
    return;
  }

  datos.origen = document.title;

  txt.textContent = 'Enviando';
  btn.disabled = true;

  try {
    const res = await fetch('https://formspree.io/f/xjybyzkk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(datos)
    });
    if (!res.ok) throw new Error();
    txt.textContent = 'Gracias — te llamamos';
    form.reset();
    if (typeof evento === 'function') evento('Lead');
  } catch {
    txt.textContent = 'Error — llámanos al 656 722 504';
    btn.disabled = false;
    setTimeout(() => { txt.textContent = original; }, 7000);
  }
}

function avisar(form, mensaje) {
  let n = form.querySelector('.aviso-form');
  if (!n) {
    n = document.createElement('p');
    n.className = 'aviso-form';
    n.style.cssText = 'grid-column:1/-1;margin:0;font-size:13px;color:#8A7148;';
    form.querySelector('.form-grid').appendChild(n);
  }
  n.textContent = mensaje;
}

/* =====================================================================
   Transición entre páginas
   El velo cubre la pantalla antes de navegar: sin parpadeo blanco.
   ===================================================================== */
function initTransicion() {
  const velo = document.querySelector('.velo');
  if (!velo) return;

  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducido) return;

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('tel:') ||
        href.startsWith('mailto:') || a.target === '_blank' ||
        a.hasAttribute('download') || e.metaKey || e.ctrlKey || e.shiftKey) return;
    /* Solo páginas de este mismo sitio */
    const url = new URL(href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return;

    e.preventDefault();
    velo.classList.add('entra');
    setTimeout(() => { location.href = url.href; }, 620);
  });

  /* Al volver atrás, el navegador puede servir la página en caché con el
     velo bajado: lo levantamos. */
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) velo.classList.remove('entra');
  });
}

/* =====================================================================
   Clics en WhatsApp y teléfono
   ===================================================================== */
document.addEventListener('click', function (e) {
  const a = e.target.closest('a');
  if (!a || !a.href) return;
  if (a.href.indexOf('wa.me') > -1) evento('WhatsApp');
  if (a.href.indexOf('tel:') === 0) evento('Telefono');
});

/* =====================================================================
   Arranque
   ===================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  initCabecera();
  initMenu();
  initTransicion();
  pintarOpiniones();
  initReveal();
  initCifras();
  initCookies();

  const hero = document.querySelector('.hero-txt');
  if (hero) requestAnimationFrame(() => hero.classList.add('entra'));

  const form = document.querySelector('form.visita');
  if (form) form.addEventListener('submit', enviarForm);
});
