// Posts de proyectos terminados con las fotos de la web. Sin direcciones: barrio, superficie y lo que se hizo.
// Solo se describe lo que se ve en las fotos o consta en la web; lo demás, confírmalo antes de publicar.
module.exports = [
  {
    id: 'p1-eixample', slides: [
      { tipo: 'obra', img: 'galeria-1.jpg', lab: 'Proyecto · Reforma integral · 95 m²', t: 'Vivienda en <em>el Eixample.</em>' },
      { tipo: 'obra', img: 'proyecto1-foto2.jpg', pos: '40% center', lab: 'La cocina', p: 'En L, frentes blancos sin tirador y columnas de roble para horno, microondas y frigorífico.' },
      { tipo: 'obra', img: 'proyecto1-foto5.jpg', pos: '30% center', lab: 'La luz', p: 'Ventanas altas sobre la encimera, empotrados en el techo y una lámpara que marca la mesa.' },
      { tipo: 'obra', img: 'proyecto3-foto4.jpg', lab: 'La escalera', p: 'Peldaños de madera, barandilla negra de líneas rectas y un aplique en cada tramo.' },
      { tipo: 'obra', img: 'proyecto1-foto4.jpg', pos: '45% center', lab: 'El comedor', p: 'Junto a la cocina y sin tabique: el mismo suelo cálido de punta a punta.' },
      { tipo: 'lista', lab: 'Vivienda en el Eixample · Qué hicimos', items: [
        ['I', 'Distribución', 'Cocina y comedor en un solo espacio.'],
        ['II', 'Cocina completa', 'Mobiliario, revestimiento, horno y microondas en columna.'],
        ['III', 'Escalera', 'Peldaños de madera y barandilla metálica.'],
        ['IV', 'Suelo e iluminación', 'Suelo cálido continuo y luz empotrada en el techo.']], pie: 'Reforma integral · 95 m²' },
    ]
  },
  {
    id: 'p2-bano-ruzafa', slides: [
      { tipo: 'obra', img: 'galeria-2.jpg', lab: 'Proyecto · Baño completo · 9 m²', t: 'Baño en <em>Ruzafa.</em>' },
      { tipo: 'obra', img: 'proyecto2-foto2.jpg', lab: 'El lavabo', p: 'Mueble suspendido con frente acanalado, lavabo sobre encimera y espejo con luz integrada.' },
      { tipo: 'obra', img: 'proyecto2-foto3.jpg', lab: 'El inodoro', p: 'Suspendido, con la cisterna empotrada tras un panel de madera. Se limpia en un gesto.' },
      { tipo: 'obra', img: 'proyecto2-foto4.jpg', lab: 'El aseo', p: 'Lavabo integrado de una pieza y espejo retroiluminado de suelo a techo.' },
      { tipo: 'lista', lab: 'Baño en Ruzafa · Qué hicimos', items: [
        ['I', 'Revestimientos', 'Porcelánico de gran formato en tono piedra y un revestimiento con motivo vegetal en la ducha.'],
        ['II', 'Sanitarios suspendidos', 'Más suelo a la vista y más fácil de limpiar.'],
        ['III', 'Muebles y espejos', 'Mueble acanalado y espejos con luz integrada.'],
        ['IV', 'Ducha', 'Plato de ducha y mampara de vidrio.']], pie: 'Baño completo · 9 m²' },
    ]
  },
  {
    id: 'p3-terraza-alboraya', slides: [
      { tipo: 'obra', img: 'proyecto3-principal.jpg', pos: '30% center', lab: 'Proyecto · Exterior · 40 m²', t: 'Terraza en <em>Alboraya.</em>' },
      { tipo: 'obra', img: 'hero.jpg', pos: '35% center', lab: 'De día', p: 'Comedor exterior a la sombra y pavimento porcelánico efecto madera, sin mantenimiento.' },
      { tipo: 'obra', img: 'proyecto3-foto3.jpg', pos: '40% center', lab: 'De noche', p: 'Apliques de pared que bañan el muro y convierten la terraza en un salón más.' },
      { tipo: 'obra', img: 'galeria-3.jpg', lab: 'El rincón', p: 'Barandilla negra ligera para no quitar vistas.' },
      { tipo: 'cierre', t: 'Tu terraza, <em>ocho meses al año.</em>', p: 'Revisamos la impermeabilización antes de proponerte un pavimento.' },
    ]
  },
  // Detalles sueltos: una foto, una idea.
  { id: 'd1-detalle-escalera', slides: [{ tipo: 'obra', img: 'proyecto3-foto4.jpg', lab: 'El detalle · Vivienda en el Eixample', t: 'Una escalera <em>que ilumina.</em>', fs: 76, p: 'Un aplique bajo por tramo: luz para pisar, no para deslumbrar.' }] },
  { id: 'd2-detalle-inodoro', slides: [{ tipo: 'obra', img: 'proyecto2-foto3.jpg', lab: 'El detalle · Baño en Ruzafa', t: 'Lo suspendido <em>se limpia mejor.</em>', fs: 76, p: 'Cisterna empotrada y un panel de madera que da calidez al baño.' }] },
  { id: 'd3-detalle-terraza-noche', slides: [{ tipo: 'obra', img: 'proyecto3-foto3.jpg', pos: '40% center', lab: 'El detalle · Terraza en Alboraya', t: 'La terraza <em>también de noche.</em>', fs: 76, p: 'Luz rasante sobre el muro: cálida, indirecta y sin molestar a nadie.' }] },
  { id: 'd4-detalle-columnas', slides: [{ tipo: 'obra', img: 'proyecto1-foto5.jpg', pos: '30% center', lab: 'El detalle · Vivienda en el Eixample', t: 'Roble donde <em>se toca.</em>', fs: 76, p: 'Blanco en los frentes, madera en las columnas: luz y calidez en la misma cocina.' }] },
  // Obra nueva: serie de vídeo «Casa desde cero» (portadas 9:16)
  { id: 'reel-07-casa-desde-cero', formato: 'historia', slides: [{ tipo: 'reel', serie: 'Serie · Casa desde cero', ep: 'Capítulo 01 · Cimentación', t: 'Todo empieza <em>bajo tierra.</em>' }] },
  { id: 'reel-08-casa-desde-cero', formato: 'historia', slides: [{ tipo: 'reel', serie: 'Serie · Casa desde cero', ep: 'Capítulo 02 · Estructura', t: 'La casa <em>se pone en pie.</em>' }] },
];
