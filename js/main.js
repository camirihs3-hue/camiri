// CAMIRI — comportamiento de la web

// Dirección que recibe las solicitudes de visita. Sustituir por el email real.
const EMAIL_CONTACTO = '[EMAIL]';

// Menú en móvil
const botonMenu = document.querySelector('.cabecera__menu');
const navegacion = document.getElementById('navegacion');
botonMenu.addEventListener('click', () => {
  const abierto = navegacion.classList.toggle('abierta');
  botonMenu.setAttribute('aria-expanded', abierto);
});
navegacion.querySelectorAll('a').forEach((enlace) =>
  enlace.addEventListener('click', () => {
    navegacion.classList.remove('abierta');
    botonMenu.setAttribute('aria-expanded', 'false');
  })
);

// Año del pie
document.getElementById('anio').textContent = new Date().getFullYear();

// Formulario: valida y abre el correo del visitante con la solicitud redactada.
// Si más adelante se usa un servicio de formularios (Formspree, Netlify…),
// basta con poner su URL en el atributo action del formulario y quitar este bloque.
const formulario = document.getElementById('formulario');
const aviso = document.getElementById('aviso');

formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  const datos = new FormData(formulario);
  let valido = true;

  formulario.querySelectorAll('[required]').forEach((campo) => {
    const ok = campo.value.trim() !== '' && campo.checkValidity();
    campo.classList.toggle('campo-error', !ok);
    if (!ok) valido = false;
  });

  if (!valido) {
    aviso.textContent = 'Revisa los campos marcados, por favor.';
    return;
  }

  const asunto = `Solicitud de visita · ${datos.get('tipo')}`;
  const cuerpo = [
    `Nombre: ${datos.get('nombre')}`,
    `Teléfono: ${datos.get('telefono')}`,
    `Email: ${datos.get('email')}`,
    `Tipo de reforma: ${datos.get('tipo')}`,
    '',
    datos.get('mensaje') || '',
  ].join('\n');

  window.location.href =
    `mailto:${EMAIL_CONTACTO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  aviso.textContent = 'Gracias. Te llamamos muy pronto.';
});
