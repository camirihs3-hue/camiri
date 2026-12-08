// Genera las piezas de redes de CAMIRI (PNG 1080×1350 y 1080×1920) con la identidad de marca.
// Uso: node redes/generador/render.js   (desde la raíz del repositorio)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const OUT = path.join(ROOT, 'redes', 'posts');
const TMP = path.join(require('os').tmpdir(), 'camiri-render');
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(TMP, { recursive: true });

const svg = n => fs.readFileSync(path.join(ROOT, 'redes', 'marca', n), 'utf8');
const LOGO_AZUL = svg('camiri-logo-azul.svg'), LOGO_BLANCO = svg('camiri-logo-blanco.svg');
const SIM_AZUL = svg('camiri-simbolo-azul.svg'), SIM_BLANCO = svg('camiri-simbolo-blanco.svg');
const img = f => 'file://' + path.join(ROOT, 'img', f);

const CSS = `
*{box-sizing:border-box;margin:0}
body{width:1080px;height:var(--h);overflow:hidden;font-family:Inter,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.s{position:relative;width:1080px;height:var(--h);padding:120px 104px;display:flex;flex-direction:column;background:#F7F4EE;color:#0B1226}
.s.noche{background:#0F1F44;color:#fff}
.s.piedra{background:#E9E3D8}
.marco{position:absolute;inset:40px;border:1.5px solid #DCCFB6;pointer-events:none}
.noche .marco{border-color:#2C3F70}
.lab{font:600 22px/1.3 Montserrat,Arial,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#8A7148}
.noche .lab,.foto .lab{color:#C9AE7C}
h1{font:500 104px/1.0 'Cormorant Garamond',Georgia,serif;letter-spacing:-.01em;margin-top:44px}
h2{font:500 76px/1.04 'Cormorant Garamond',Georgia,serif;margin-top:36px}
h1 em,h2 em,blockquote em{font-style:italic;color:#2956BD}
.noche h1 em,.noche h2 em,.noche blockquote em,.foto h1 em{color:#C9AE7C}
.num{font:500 150px/1 'Cormorant Garamond',Georgia,serif;color:#C9AE7C}
p{font:400 34px/1.55 Inter,Arial,sans-serif;color:#2A3350;margin-top:30px;max-width:840px}
.noche p{color:#B7BED0}
p b{font-weight:500;color:#0B1226}.noche p b{color:#fff}
.fil{width:120px;height:2px;background:#C9AE7C;margin-top:48px}
.pie{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;font:600 19px Montserrat,Arial;letter-spacing:.26em;text-transform:uppercase;color:#8A7148}
.noche .pie,.foto .pie{color:#C9AE7C}
.sim{position:absolute;right:96px;bottom:92px;width:54px;height:54px}
.sim svg,.logo svg{width:100%;height:100%;display:block}
.logo{width:330px;height:110px}
.lista{margin-top:46px;display:grid;gap:34px}
.it{display:grid;grid-template-columns:88px 1fr;gap:12px;border-top:1.5px solid #DCCFB6;padding-top:28px}
.noche .it{border-color:#2C3F70}
.it .n{font:500 54px/1 'Cormorant Garamond',serif;color:#C9AE7C}
.it h3{font:600 42px/1.1 'Cormorant Garamond',serif}
.it div p{font-size:29px;margin-top:10px}
blockquote{font:500 92px/1.06 'Cormorant Garamond',Georgia,serif;margin-top:auto;margin-bottom:auto}
.btn{display:inline-block;background:#0F1F44;color:#fff;font:600 24px Montserrat,Arial;letter-spacing:.18em;text-transform:uppercase;padding:30px 48px;margin-top:56px;align-self:flex-start}
.noche .btn{background:#fff;color:#0F1F44}
.foto{color:#fff;background:#0F1F44}
.foto .bg{position:absolute;inset:0;background-size:cover;background-position:center}
.foto .velo{position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,31,68,.6) 0%,rgba(15,31,68,0) 24%,rgba(15,31,68,0) 38%,rgba(15,31,68,.9) 72%,rgba(15,31,68,.95) 100%)}
.foto>*:not(.bg):not(.velo):not(.sim):not(.zona){position:relative}
.foto .pie{margin-top:56px}
.s>.lista{margin-top:auto}.s>.lista+.pie{margin-top:auto}
.hist h1,.hist h2{font-size:104px}.hist p{font-size:40px}.hist .btn{font-size:28px;padding:36px 56px}.hist .logo{width:400px;height:134px}
.foto p{color:#E9E3D8}
.zona{position:absolute;left:104px;right:104px;top:330px;bottom:330px;display:flex;flex-direction:column;color:#fff}.zona .lab{color:#C9AE7C}.zona p{color:#E9E3D8}.zona .pie{color:#C9AE7C;align-items:center}.zona .pie svg{width:58px;height:58px}
.duo{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:6px}
.duo div{background-size:cover;background-position:center}
`;

const SIM_BLANCO_S = SIM_BLANCO;
const sim = (dark) => `<div class="sim">${dark ? SIM_BLANCO : SIM_AZUL}</div>`;
const pie = (t) => `<div class="pie"><span>${t}</span></div>`;
const wrap = (cls, inner, dark) => `<section class="s ${cls}"><div class="marco"></div>${inner}${sim(dark)}</section>`;

// Plantillas -----------------------------------------------------------
const T = {
  portada: (d) => wrap('noche', `<div class="lab">${d.lab}</div><h1>${d.t}</h1><div class="fil"></div><p>${d.p || ''}</p>${pie(d.pie || 'Desliza →')}`, true),
  texto: (d) => wrap(d.cls || '', `<div class="lab">${d.lab}</div>${d.num ? `<div class="num" style="margin-top:40px">${d.num}</div>` : ''}<h2>${d.t}</h2><p>${d.p}</p>${d.p2 ? `<p>${d.p2}</p>` : ''}${pie(d.pie || 'Criterio Camiri')}`, d.cls === 'noche'),
  lista: (d) => wrap(d.cls || '', `<div class="lab">${d.lab}</div>${d.t ? `<h2 style="font-size:64px">${d.t}</h2>` : ''}<div class="lista">${d.items.map(i => `<div class="it"><div class="n">${i[0]}</div><div><h3>${i[1]}</h3>${i[2] ? `<p>${i[2]}</p>` : ''}</div></div>`).join('')}</div>${pie(d.pie || 'Criterio Camiri')}`, d.cls === 'noche'),
  frase: (d) => wrap(d.cls || '', `<div class="lab">Criterio Camiri</div><blockquote>${d.t}</blockquote><div class="fil" style="margin-top:0"></div>${d.p ? `<p>${d.p}</p>` : ''}${pie('camirireformas.com')}`, d.cls === 'noche'),
  cierre: (d) => wrap('noche', `<div class="logo">${LOGO_BLANCO}</div><h2 style="margin-top:auto">${d.t}</h2><p>${d.p}</p><span class="btn">${d.btn || 'Pedir una visita'}</span>${pie('camirireformas.com · 656 722 504')}`, true),
  // Portada de Reel 9:16. El texto vive en la zona central 3:4 que muestra la cuadrícula del perfil.
  reel: (d) => `<section class="s ${d.img ? 'foto' : 'noche'}" style="padding:0">${d.img ? `<div class="bg" style="background-image:url('${img(d.img)}');background-position:${d.pos || 'center'}"></div><div class="velo" style="background:rgba(15,31,68,.5)"></div>` : ''}<div class="zona"><div class="lab">${d.serie}</div><div class="fil" style="margin-top:28px"></div><h1 style="font-size:${d.fs || 120}px;margin-top:${d.sw ? '80px' : 'auto'}">${d.t}</h1>${d.p ? `<p style="font-size:38px">${d.p}</p>` : ''}${d.sw ? `<div style="display:flex;gap:24px;margin-top:56px">${d.sw.map(c => `<div style="flex:1;height:230px;background:${c}"></div>`).join('')}</div>` : ''}<div class="pie" style="margin-top:auto"><span>${d.ep}</span>${d.img ? SIM_BLANCO_S : SIM_BLANCO_S}</div></div></section>`,
  // Foto de proyecto limpia: la obra manda; solo un pie discreto abajo.
  obra: (d) => `<section class="s foto" style="padding:0"><div class="bg" style="background-image:url('${img(d.img)}');background-position:${d.pos || 'center'}"></div><div class="velo" style="background:linear-gradient(180deg,rgba(15,31,68,0) 58%,rgba(15,31,68,.82) 100%)"></div><div style="position:absolute;left:96px;right:200px;bottom:88px"><div class="lab">${d.lab}</div>${d.t ? `<h1 style="font-size:${d.fs || 84}px;margin-top:18px">${d.t}</h1>` : ''}${d.p ? `<p style="font-size:30px;margin-top:14px">${d.p}</p>` : ''}</div>${sim(true)}</section>`,
  foto: (d) => `<section class="s foto"><div class="bg" style="background-image:url('${img(d.img)}');background-position:${d.pos || 'center'}"></div><div class="velo"></div><div class="lab">${d.lab}</div><h1 style="margin-top:auto;font-size:${d.fs || 96}px">${d.t}</h1>${d.p ? `<p>${d.p}</p>` : ''}${pie(d.pie || 'Reformas a medida · Valencia')}${sim(true)}</section>`,
  duo: (d) => `<section class="s foto"><div class="duo"><div style="background-image:url('${img(d.a)}')"></div><div style="background-image:url('${img(d.b)}')"></div></div><div class="velo"></div><div class="lab" style="display:flex;justify-content:space-between"><span>${d.la}</span><span>${d.lb}</span></div><h1 style="margin-top:auto;font-size:88px">${d.t}</h1>${d.p ? `<p>${d.p}</p>` : ''}${pie(d.pie || 'Desliza →')}${sim(true)}</section>`,
};

// Contenido ------------------------------------------------------------
const PIEZAS = require('./piezas.js').concat(require('./reels.js'), require('./proyectos.js'));

(async () => {
  const browser = await chromium.launch();
  for (const pieza of PIEZAS) {
    const h = pieza.formato === 'historia' ? 1920 : 1350;
    const page = await browser.newPage({ viewport: { width: 1080, height: h }, deviceScaleFactor: 1 });
    for (let i = 0; i < pieza.slides.length; i++) {
      const sl = pieza.slides[i];
      const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500&family=Montserrat:wght@600&display=swap"><style>:root{--h:${h}px}${CSS}</style></head><body class="${pieza.formato === 'historia' ? 'hist' : ''}">${T[sl.tipo](sl)}</body></html>`;
      const f = path.join(TMP, 'slide.html');
      fs.writeFileSync(f, html);
      await page.goto('file://' + f);
      await page.evaluate(async () => { await Promise.all(['500 40px "Cormorant Garamond"', 'italic 500 40px "Cormorant Garamond"', '600 40px "Cormorant Garamond"', '400 20px Inter', '500 20px Inter', '600 20px Montserrat'].map(f => document.fonts.load(f))); await document.fonts.ready; });
      await page.waitForTimeout(150);
      const name = pieza.slides.length > 1 ? `${pieza.id}-${String(i + 1).padStart(2, '0')}.png` : `${pieza.id}.png`;
      await page.screenshot({ path: path.join(OUT, name) });
      console.log('✓', name);
    }
    await page.close();
  }
  await browser.close();
})();
