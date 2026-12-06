# CAMIRI · Reformas a medida · Valencia

Web estática de CAMIRI (HTML + CSS + JS, sin dependencias). Abre `index.html` en el navegador para verla.

## Estructura
- `index.html` — página única: cabecera, inicio, servicios, cómo trabajamos, proyectos, contacto y pie.
- `css/estilos.css` — estilos con los colores y tipografías de la marca.
- `js/main.js` — menú móvil y formulario de contacto.
- `assets/` — logotipos y símbolo en SVG.

## Pendiente de completar
Busca los marcadores entre corchetes y sustitúyelos por los datos reales:
- `[TELÉFONO]`, `[EMAIL]`, `[WEB]` en `index.html`.
- `EMAIL_CONTACTO` en `js/main.js` (dirección que recibe las solicitudes de visita).
- `[BARRIO]`, `[NOMBRE DEL PROYECTO]`, `[TESTIMONIO REAL DE CLIENTE]`, `[NOMBRE DEL CLIENTE]`.
- Fotografías: cada bloque `<div class="foto …">` lleva un texto `[FOTO · …]`. Para poner la foto, añade dentro
  `<img src="fotos/mi-foto.jpg" alt="Descripción">` y borra el `<span class="foto__marcador">`.
  Solo obras propias, luz natural, estancias vacías y ordenadas.
