// Contenido de cada pieza. Voz CAMIRI: serena, frases cortas, sin exclamaciones, sin emojis, sin precios ni ofertas.
// Fuente de cada consejo: los artículos del Diario (blog/*.html).
module.exports = [
  {
    id: '01-errores', slides: [
      { tipo: 'portada', lab: 'Criterio Camiri · Consejos', t: 'Ocho errores caros al <em>reformar un piso.</em>', p: 'Casi ninguno es del cliente. Son de planificación, y todos se evitan con una conversación a tiempo.' },
      { tipo: 'lista', lab: 'Errores · 1 y 2', items: [
        ['1', 'Elegir el presupuesto más barato', 'Si uno vale la mitad, no es barato: le faltan partidas. Escombros, falso techo, impermeabilización. Vuelven como extras.'],
        ['2', 'Mover cocina o baño sin saber lo que cuesta', 'Es la decisión más cara y la que menos se nota. Pide las dos opciones, con y sin mover.']] },
      { tipo: 'lista', lab: 'Errores · 3 y 4', items: [
        ['3', 'Elegir materiales a mitad de obra', 'Una cocina a medida tarda de seis a diez semanas. Si la eliges en la semana seis, la obra se para.'],
        ['4', 'Ahorrar en lo que no se ve', 'Fontanería, electricidad e impermeabilización quedan veinte años enterradas. Ajusta en acabados, nunca ahí.']] },
      { tipo: 'lista', lab: 'Errores · 5 y 6', items: [
        ['5', 'Tirar un tabique sin comprobarlo', 'No todos son ligeros, y en vivienda antigua menos. Que lo confirme un técnico antes de tocar nada.'],
        ['6', 'Tramitar como menor lo que pedía licencia', 'Si toca estructura, uso o fachada, no vale la declaración responsable. Y la firma el propietario.']] },
      { tipo: 'lista', lab: 'Errores · 7 y 8', items: [
        ['7', 'No prever imprevistos', 'En vivienda de más de cuarenta años, algo aparece. No es mala suerte: es estadística.'],
        ['8', 'No poner nada por escrito', 'Partidas, plazo, calidades con marca y modelo, pagos por hitos y garantía. Todo firmado antes de empezar.']] },
      { tipo: 'cierre', t: 'Una buena reforma <em>empieza escuchando.</em>', p: 'Visitamos tu casa y te entregamos un presupuesto detallado por partidas antes de empezar.' },
    ]
  },
  {
    id: '02-humedades', slides: [
      { tipo: 'portada', lab: 'Criterio Camiri · Patologías', t: '¿Qué humedad <em>tienes?</em>', p: 'La humedad no es una mancha: es un síntoma. Pintar encima garantiza que vuelve el invierno siguiente.' },
      { tipo: 'lista', lab: 'Los cuatro tipos', items: [
        ['I', 'Capilaridad', 'En la parte baja del muro, con polvillo blanco. Sube del terreno.'],
        ['II', 'Filtración', 'Mancha localizada que empeora cuando llueve. Entra desde fuera.'],
        ['III', 'Condensación', 'Esquinas, detrás de armarios, junto a ventanas. A menudo con moho.'],
        ['IV', 'Accidental', 'Aparece de golpe y crece rápido. Llama primero al seguro.']] },
      { tipo: 'texto', lab: 'La prueba casera', t: 'La prueba <em>del film.</em>', p: 'Pega un trozo de film transparente bien sellado sobre la mancha y déjalo 48 horas.', p2: '<b>Gotas por fuera:</b> es condensación. <b>Humedad por debajo:</b> el agua viene del muro.' },
      { tipo: 'lista', cls: 'piedra', lab: 'Lo que no haríamos', items: [
        ['—', 'Pintura antihumedad sobre capilaridad', 'Tapa el síntoma e impide que el muro transpire.'],
        ['—', 'Alicatar encima', 'Lo mismo, con más gasto.'],
        ['—', 'Presupuestar sin diagnosticar', 'Quien da precio sin mirar de dónde viene no sabe lo que está presupuestando.']] },
      { tipo: 'cierre', t: 'Primero el diagnóstico, <em>después el precio.</em>', p: 'En la visita localizamos el origen de la humedad antes de proponerte nada.' },
    ]
  },
  {
    id: '03-elegir-empresa', slides: [
      { tipo: 'portada', lab: 'Criterio Camiri · Antes de contratar', t: 'Doce comprobaciones <em>antes de firmar.</em>', p: 'Las que haríamos nosotros. Incluidas las que nos dejarían en evidencia si no las cumpliéramos.' },
      { tipo: 'lista', lab: 'Antes de pedir presupuesto', items: [
        ['1', 'Que exista como empresa', 'Nombre fiscal, CIF y domicilio. Dos minutos.'],
        ['2', 'Ver una obra terminada', 'No fotos: una obra, y un cliente que la enseñe.'],
        ['3', 'Leer bien las reseñas', 'Cómo responde a las negativas dice más que cinco estrellas.'],
        ['4', 'Tres presupuestos comparables', 'El mismo encargo, por escrito, a los tres.']] },
      { tipo: 'lista', lab: 'Al comparar presupuestos', items: [
        ['5', 'Desglose por partidas', 'Una cifra única no se puede comparar ni discutir.'],
        ['6', 'Calidades con marca y modelo', '«Gama media» no significa nada.'],
        ['7', 'Cuidado con el mucho más barato', 'Le faltan partidas que volverán como extras.'],
        ['8', 'El plazo, por escrito', 'Con fecha de inicio, de entrega y qué pasa si se incumple.']] },
      { tipo: 'lista', lab: 'Antes de firmar', items: [
        ['9', 'Pagos ligados a hitos de obra', 'Nunca la mitad por adelantado.'],
        ['10', 'Un responsable con nombre', 'Alguien a quien llamar durante toda la obra.'],
        ['11', 'Seguro y garantía', 'Número de póliza y garantía por escrito.'],
        ['12', 'Quién tramita los permisos', 'Que conste en el presupuesto.']] },
      { tipo: 'texto', cls: 'noche', lab: 'Una señal que vale por todas', t: 'Que pregunten <em>más de lo que hablan.</em>', p: 'Quien llega a medir y te deja un presupuesto estándar no ha entendido tu casa.' },
      { tipo: 'cierre', t: 'Escuchar <em>antes de construir.</em>', p: 'Un único responsable de principio a fin, plazos claros y un presupuesto detallado antes de empezar.' },
    ]
  },
  {
    id: '04-licencia', slides: [
      { tipo: 'portada', lab: 'Criterio Camiri · Trámites', t: '¿Necesito licencia <em>para reformar?</em>', p: 'En Valencia, la mayoría de reformas ya no. Pero hay tres casos en los que sí, y confundirlos sale caro.' },
      { tipo: 'texto', lab: 'La vía habitual', t: 'Declaración <em>responsable.</em>', p: 'Baño, cocina, instalaciones, suelos, falsos techos, puertas y tabiques que no sean de carga.', p2: 'Con el expediente completo, <b>la obra puede empezar el mismo día</b> que se presenta.' },
      { tipo: 'lista', lab: 'Cuándo sí hace falta licencia', items: [
        ['I', 'Si toca estructura', 'Pilares, forjados, vigas o un hueco en muro de carga.'],
        ['II', 'Si cambia el uso', 'Convertir un local en vivienda, por ejemplo.'],
        ['III', 'Si afecta a fachada o a un edificio protegido', 'Más habitual de lo que parece en Ciutat Vella, El Carmen o el Cabanyal.']] },
      { tipo: 'cierre', t: 'El trámite correcto, <em>por escrito.</em>', p: 'Te decimos qué necesita tu obra antes de empezar, y nos encargamos de la documentación.' },
    ]
  },
  {
    id: '05-piso-antiguo', slides: [
      { tipo: 'portada', lab: 'Criterio Camiri · Vivienda antigua', t: 'Lo que <em>no se tira.</em>', p: 'Suelos hidráulicos, techos de tres metros, molduras, miradores. Valencia tiene un patrimonio que se va a escombro por desconocimiento.' },
      { tipo: 'lista', lab: 'Merece la pena conservar', items: [
        ['I', 'El suelo hidráulico', 'Un original en buen estado no se puede comprar. Marca la diferencia entre un piso reformado más y un piso con alma.'],
        ['II', 'La altura de techo', 'Falso techo solo en pasillo y baños. Techo original en salón y dormitorios.'],
        ['III', 'Molduras y puertas de cuarterones', 'Restauradas, superiores a cualquier puerta de catálogo.']] },
      { tipo: 'lista', cls: 'piedra', lab: 'Hay que cambiar sí o sí', items: [
        ['I', 'Fontanería de plomo o hierro', 'El plomo, por salud. El hierro, porque se obtura.'],
        ['II', 'Electricidad sin toma de tierra', 'Es seguridad, no confort.'],
        ['III', 'Baños sin impermeabilizar', 'Los de hace cincuenta años no la tienen. Es cuestión de tiempo.']] },
      { tipo: 'cierre', t: 'Antes de comprar, <em>vamos a verlo contigo.</em>', p: 'Si estás valorando un piso antiguo, te acompañamos a verlo y te decimos qué costará ponerlo en condiciones antes de que firmes.' },
    ]
  },
  {
    id: '06-semana-a-semana', slides: [
      { tipo: 'foto', img: 'proceso-antes.jpg', lab: 'En obra · Semanas 1–2', t: 'Una obra, <em>semana a semana.</em>', p: 'Demolición. El piso queda irreconocible en dos semanas, y aún falta el 85 % del trabajo.', pie: 'Desliza →' },
      { tipo: 'foto', img: 'proceso-durante.jpg', lab: 'En obra · Semanas 3–5', t: 'Lo que <em>no se ve.</em>', p: 'Instalaciones y tabiquería. La fase más importante. Aquí se decide cada enchufe y cada punto de luz.', fs: 88, pie: 'Desliza →' },
      { tipo: 'lista', lab: 'Semanas 6 a 13', items: [
        ['6–8', 'Alicatados y pavimentos', 'Trabajo de precisión. No se comprime sin que se note.'],
        ['9–11', 'Carpintería, techos y pintura', 'El piso empieza a parecerse a lo que será.'],
        ['12–13', 'Remates y entrega', 'La semana de los mil detalles. La que más se subestima.']] },
      { tipo: 'foto', img: 'proceso-despues.jpg', lab: 'Entrega', t: 'Plazo firmado, <em>plazo cumplido.</em>', p: 'Reforma integral de 90 m². El calendario va en el presupuesto, por escrito.', fs: 88, pie: 'camirireformas.com' },
    ]
  },
  {
    id: '07-entrega', slides: [
      { tipo: 'foto', img: 'entrega-cenital.jpg', lab: 'El ritual de la entrega', t: 'Bienvenidos <em>a casa.</em>', p: 'Cada obra termina igual: caja de llaves, carta firmada y el dossier del proyecto.' },
    ]
  },
  { id: '08-frase-ahorro', slides: [{ tipo: 'frase', t: 'Ajusta en acabados. <em>Nunca en lo que no se ve.</em>', p: 'Un azulejo sencillo bien colocado se ve estupendo. Una tubería mal resuelta se nota en la siguiente factura.' }] },
  { id: '09-frase-barato', slides: [{ tipo: 'frase', cls: 'noche', t: 'Si una oferta vale la mitad, no es barata. <em>Le faltan partidas.</em>' }] },
  { id: '10-frase-material', slides: [{ tipo: 'frase', cls: 'piedra', t: 'Los materiales se eligen <em>antes de la primera maza.</em>', p: 'Es incómodo, y es lo que mantiene el plazo.' }] },
  {
    id: '11-ducha-ayudas', slides: [
      { tipo: 'texto', lab: 'Criterio Camiri · Baños', t: 'Cambiar la bañera por ducha: <em>pide la ayuda antes.</em>', p: 'Hay ayudas autonómicas y municipales por accesibilidad. En muchas hay que solicitarlas antes de empezar la obra.', p2: 'Si la pides después, puedes quedarte fuera por un trámite. Te preparamos el presupuesto y la documentación técnica.', pie: 'Consulta la convocatoria vigente' },
    ]
  },
  { id: '12-historia-comprar', formato: 'historia', slides: [{ tipo: 'cierre', t: '¿Vas a comprar un piso <em>para reformar?</em>', p: 'Vamos a verlo contigo antes de que firmes, y te decimos qué costará ponerlo en condiciones.', btn: 'Pedir visita' }] },
  { id: '13-historia-primavera', formato: 'historia', slides: [{ tipo: 'cierre', t: '¿La obra en primavera? <em>La visita, en enero.</em>', p: 'Una cocina a medida tarda de seis a diez semanas en fabricarse. Lo que se decide pronto, se cumple a tiempo.', btn: 'Pedir visita' }] },
  {
    id: '14-terraza', slides: [
      { tipo: 'portada', lab: 'Criterio Camiri · Exteriores', t: 'Una terraza <em>no es un suelo.</em>', p: 'Lo que parece un pavimento levantado es casi siempre una impermeabilización agotada.' },
      { tipo: 'lista', lab: 'El orden correcto', items: [
        ['I', 'Pendientes', 'El agua tiene que ir sola al sumidero.'],
        ['II', 'Impermeabilización', 'Subiendo al menos 15 cm por la pared.'],
        ['III', 'Protección y aislamiento', 'Cuando hay vivienda debajo.'],
        ['IV', 'Pavimento', 'Lo único que se ve, y lo que menos decide.']] },
      { tipo: 'lista', cls: 'piedra', lab: 'Donde siempre falla', items: [
        ['—', 'El encuentro con la pared', ''], ['—', 'El sumidero', ''], ['—', 'Las juntas de dilatación', ''], ['—', 'Los anclajes de la barandilla', ''],
        ['—', 'Junto al mar: la sal', 'En Patacona o el Cabanyal, herrajes de calidad marina.']] },
      { tipo: 'cierre', t: 'Tu terraza, <em>para ocho meses al año.</em>', p: 'Revisamos el estado real de la impermeabilización antes de proponerte un pavimento.' },
    ]
  },
];
