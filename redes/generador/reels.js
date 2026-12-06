// Portadas de Reels / TikTok (9:16). Una plantilla fija por serie para que el perfil se lea como una revista.
const R = (id, serie, ep, t, extra = {}) => ({ id, formato: 'historia', slides: [{ tipo: 'reel', serie, ep, t, ...extra }] });
module.exports = [
  R('reel-01-merece-cocina-abierta', 'Serie · ¿Merece la pena?', 'Episodio 01', 'Abrir la cocina <em>al salón.</em>', { img: 'proyecto1-foto3.jpg' }),
  R('reel-02-merece-plato-enrasado', 'Serie · ¿Merece la pena?', 'Episodio 02', 'El plato de ducha <em>enrasado.</em>', { img: 'galeria-2.jpg' }),
  R('reel-03-lo-que-no-se-ve', 'Serie · Lo que no se ve', 'Episodio 01', 'Antes de cerrar <em>la pared.</em>', { img: 'proceso-durante.jpg' }),
  R('reel-04-bienvenidos', 'Serie · Bienvenidos a casa', 'Proyecto terminado', 'El recorrido, <em>el día de la entrega.</em>', { img: 'hero.jpg', fs: 108 }),
  R('reel-05-tres-materiales', 'Serie · Tres materiales', 'Episodio 01', 'Roble, caliza <em>y latón.</em>', { sw: ['#B48A5A', '#D8CFBF', '#B59A6A'] }),
  R('reel-06-pregunta', 'Serie · La pregunta del viernes', 'Episodio 01', '¿Se puede vivir en casa <em>durante la obra?</em>', { fs: 112 }),
];
