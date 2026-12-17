// Result 2, "Age, not size, drives the count." (RQ2 and RQ5)
// Part one. A small crate, a base image, hops along five stages of age and ages as it goes. Each time it lands the
// red bar over that stage rises to the mean total findings of images that old (289, 366, 381, 548, 1,118).
// Part two. A balance scale takes the two weights of the regression, image age (standardized coefficient about
// 0.44) and package count (about 0.15), and tips toward age. Beside it the four coefficients of the paper, image
// size (about -0.23, points the other way) and popularity (about -0.07, almost nothing) included.
// Schematic: the crate, the scale and the angle of the beam are drawings. Every number comes from the paper
// (fatos.js, rq2 and rq5).
import { clamp, sai, entra, suave, volta, MENOS, cores, relogio, rotular } from './cap-util.js';

const TXT = {
  en: {
    alt: 'Two views. First, five red bars of mean total findings per image by image age, rising from about 289 for images rebuilt in the last six months, through 366, 381 and 548, to about 1,118 for images older than four years. Second, a balance scale that tips toward image age, with a standardized coefficient of about 0.44, against package count, about 0.15. Image size has a negative coefficient, about −0.23, and popularity about −0.07.',
    head: 'What the vulnerability count follows',
    idadeT: 'Mean total findings per image, by image age',
    pesoT: 'Standardized coefficient of each factor',
    idades: ['under 6 months', '6 to 12 months', '1 to 2 years', '2 to 4 years', 'over 4 years'],
    quando: ['rebuilt in the last six months', 'six to twelve months old', 'one to two years old', 'two to four years old', 'over four years old'],
    ler: (q, v) => `Images ${q}, a mean of about ${v} total findings.`,
    coef: [['Image age', 'dominates'], ['Package count', 'weighs less than age'], ['Image size', 'points the other way'], ['Popularity (pulls)', 'almost nothing']],
    lerCoef: [
      (b) => `Image age dominates the count, with a standardized coefficient of about ${b}.`,
      (b) => `Package count weighs less than age, with a standardized coefficient of about ${b}.`,
      (b) => `Adding image size gives a negative coefficient, about ${b}, so a larger image does not mean more findings once age and packages are controlled.`,
      (b) => `Popularity adds almost nothing, with a coefficient of about ${b}.`,
    ],
    pan: ['Image age', 'Package count'],
    def: 'Age dominates package count, image size points the other way, and popularity explains little.',
    esquema: 'Schematic', nota: 'The crate and the scale are drawings, the numbers are the paper\u2019s.',
    fonte: 'Paper, RQ2 and RQ5.', replay: 'Replay',
  },
  pt: {
    alt: 'Duas vistas. Primeiro, cinco barras vermelhas com a média de achados totais por imagem segundo a idade da imagem, subindo de cerca de 289 nas reconstruídas nos últimos seis meses, passando por 366, 381 e 548, até cerca de 1.118 nas com mais de quatro anos. Depois, uma balança que pende para a idade da imagem, com coeficiente padronizado de cerca de 0,44, contra o número de pacotes, cerca de 0,15. O tamanho da imagem tem coeficiente negativo, cerca de −0,23, e a popularidade cerca de −0,07.',
    head: 'O que a contagem de vulnerabilidades acompanha',
    idadeT: 'Média de achados totais por imagem, segundo a idade da imagem',
    pesoT: 'Coeficiente padronizado de cada fator',
    idades: ['menos de 6 meses', '6 a 12 meses', '1 a 2 anos', '2 a 4 anos', 'mais de 4 anos'],
    quando: ['reconstruídas nos últimos seis meses', 'com seis a doze meses', 'com um a dois anos', 'com dois a quatro anos', 'com mais de quatro anos'],
    ler: (q, v) => `Imagens ${q}, média de cerca de ${v} achados totais.`,
    coef: [['Idade da imagem', 'domina'], ['Número de pacotes', 'pesa menos que a idade'], ['Tamanho da imagem', 'aponta para o outro lado'], ['Popularidade (pulls)', 'quase nada']],
    lerCoef: [
      (b) => `A idade da imagem domina a contagem, com coeficiente padronizado de cerca de ${b}.`,
      (b) => `O número de pacotes pesa menos que a idade, com coeficiente padronizado de cerca de ${b}.`,
      (b) => `Ao incluir o tamanho da imagem, o coeficiente é negativo, cerca de ${b}, então uma imagem maior não tem mais achados quando a idade e os pacotes são controlados.`,
      (b) => `A popularidade quase nada acrescenta, com coeficiente de cerca de ${b}.`,
    ],
    pan: ['Idade da imagem', 'Número de pacotes'],
    def: 'A idade domina o número de pacotes, o tamanho da imagem aponta para o outro lado e a popularidade explica pouco.',
    esquema: 'Esquema', nota: 'A caixa e a balança são desenhos, os números são os do artigo.',
    fonte: 'Artigo, RQ2 e RQ5.', replay: 'Repetir',
  },
  es: {
    alt: 'Dos vistas. Primero, cinco barras rojas con el promedio de hallazgos totales por imagen según la edad de la imagen, que suben de unos 289 en las reconstruidas en los últimos seis meses, pasando por 366, 381 y 548, hasta unos 1.118 en las de más de cuatro años. Después, una balanza que se inclina hacia la edad de la imagen, con un coeficiente estandarizado de unos 0,44, contra la cantidad de paquetes, unos 0,15. El tamaño de la imagen tiene coeficiente negativo, unos −0,23, y la popularidad unos −0,07.',
    head: 'Qué sigue la cantidad de vulnerabilidades',
    idadeT: 'Promedio de hallazgos totales por imagen, según la edad de la imagen',
    pesoT: 'Coeficiente estandarizado de cada factor',
    idades: ['menos de 6 meses', '6 a 12 meses', '1 a 2 años', '2 a 4 años', 'más de 4 años'],
    quando: ['reconstruidas en los últimos seis meses', 'de seis a doce meses', 'de uno a dos años', 'de dos a cuatro años', 'de más de cuatro años'],
    ler: (q, v) => `Imágenes ${q}, un promedio de unos ${v} hallazgos totales.`,
    coef: [['Edad de la imagen', 'domina'], ['Cantidad de paquetes', 'pesa menos que la edad'], ['Tamaño de la imagen', 'apunta en sentido contrario'], ['Popularidad (pulls)', 'casi nada']],
    lerCoef: [
      (b) => `La edad de la imagen domina la cantidad, con un coeficiente estandarizado de unos ${b}.`,
      (b) => `La cantidad de paquetes pesa menos que la edad, con un coeficiente estandarizado de unos ${b}.`,
      (b) => `Al sumar el tamaño de la imagen, el coeficiente es negativo, unos ${b}, así que una imagen más grande no tiene más hallazgos cuando se controlan la edad y los paquetes.`,
      (b) => `La popularidad casi no suma nada, con un coeficiente de unos ${b}.`,
    ],
    pan: ['Edad de la imagen', 'Cantidad de paquetes'],
    def: 'La edad domina a la cantidad de paquetes, el tamaño de la imagen apunta en sentido contrario y la popularidad explica poco.',
    esquema: 'Esquema', nota: 'La caja y la balanza son dibujos, los números son los del artículo.',
    fonte: 'Artículo, RQ2 y RQ5.', replay: 'Repetir',
  },
};

// time line of part one (the crate and the bars) and of part two (the scale)
const POUSO = [0.7, 1.55, 2.1, 2.65, 3.2];     // when the crate lands on each stage, and its bar starts to rise
const T_A = 4.3, T_B = 3.4;
const EIXO_MAX = 1200;                          // the tallest bar is 1,118
const ZERO = 0.375, ESC = 0.8;                  // coefficient axis from -0.3 to 0.5

export async function iniciar(figura, site) {
  await site.css('cap-r2');
  const F = site.fatos;
  const COR = cores();
  const medias = F.rq2.byAge.map((a) => a.mean);
  const betas = [F.rq5.betaAge, F.rq5.betaPackages, F.rq5.betaSize, F.rq5.betaPulls];
  const bTxt = (b) => (b < 0 ? MENOS : '') + site.fmt(Math.abs(b), 2);

  const colunas = medias.map((v, i) => `<button type="button" class="r2-col" data-i="${i}">
      <b class="r2-v"></b>
      <span class="r2-haste"><i class="r2-barra"></i></span>
      <span class="r2-trilho"><i></i></span>
      <span class="r2-rot"></span>
    </button>`).join('');
  const coefs = betas.map((b, i) => `<li><button type="button" class="r2-c" data-i="${i}">
      <span class="r2-c-t"><span class="r2-cn"></span><small class="r2-cs"></small></span>
      <span class="r2-c-g"><i class="r2-c-barra${b < 0 ? ' r2-neg' : ''}"></i></span>
      <b class="r2-cv"></b>
    </button></li>`).join('');

  figura.innerHTML = `
  <div class="r2">
    <div class="r2-topo">
      <p class="r2-tit" data-k="head"></p>
      <button type="button" class="r2-replay">${site.icone('rotate-ccw', 15)}<span data-k="replay"></span></button>
    </div>
    <p class="r2-sub" data-k="idadeT"></p>
    <div class="r2-barras">
      <div class="r2-colunas">${colunas}</div>
      <div class="r2-caixa" aria-hidden="true"><i></i></div>
    </div>
    <div class="r2-peso">
      <div class="r2-balanca">
        <svg class="r2-bal" viewBox="0 0 400 236" aria-hidden="true" focusable="false">
          <defs><pattern id="r2-hat" width="4.4" height="4.4" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><line x1="0" y1="0" x2="0" y2="4.4" stroke="${COR.tinta}" stroke-width="1"/></pattern></defs>
          <path class="r2-b-base" d="M142 228 H258 L240 214 H160 Z" fill="url(#r2-hat)"/>
          <path class="r2-b-poste" d="M200 66 V214"/>
          <path class="r2-b-poste2" d="M196.5 70 V214 M203.5 70 V214"/>
          <g class="r2-viga"><path class="r2-b-viga" d="M-145 0 H145"/><path class="r2-b-viga2" d="M-139 0 H139"/><circle class="r2-b-pino" r="7"/></g>
          ${[0, 1].map((j) => `<g class="r2-prato" data-j="${j}">
            <path class="r2-b-fio" d="M0 0 L-56 74 M0 0 L56 74"/>
            <g class="r2-peso-g"><g class="r2-w">
              <path class="r2-b-alca" d="M-9 ${j ? -30 : -52} Q0 ${j ? -46 : -68} 9 ${j ? -30 : -52}"/>
              <rect class="r2-b-bloco" x="${j ? -19 : -37}" y="${j ? -28 : -50}" width="${j ? 38 : 74}" height="${j ? 28 : 50}" rx="3"/>
              <text class="r2-b-num ${j ? 'r2-b-num-p' : ''}" x="0" y="${j ? -9 : -19}" text-anchor="middle"></text>
            </g></g>
            <path class="r2-b-bacia" d="M-60 74 H60 Q42 95 0 95 Q-42 95 -60 74 Z"/>
            <text class="r2-b-nome" x="0" y="118" text-anchor="middle"></text>
          </g>`).join('')}
        </svg>
      </div>
      <div class="r2-coefs">
        <p class="r2-pesoT" data-k="pesoT"></p>
        <ul class="r2-lista">${coefs}</ul>
      </div>
    </div>
    <div class="r2-pe">
      <p class="r2-leitura" aria-live="polite"></p>
      <p class="r2-esq"><b data-k="esquema"></b></p>
    </div>
  </div>
  <figcaption><span data-k="fonte"></span> <span data-k="nota"></span></figcaption>`;

  const raiz = figura.querySelector('.r2');
  const barras = figura.querySelector('.r2-barras');
  const peso = figura.querySelector('.r2-peso');
  const leitura = figura.querySelector('.r2-leitura');
  const cols = [...figura.querySelectorAll('.r2-col')];
  const valsA = cols.map((c) => c.querySelector('.r2-v'));
  const barrasEl = cols.map((c) => c.querySelector('.r2-barra'));
  const rots = cols.map((c) => c.querySelector('.r2-rot'));
  const caixa = figura.querySelector('.r2-caixa');
  const viga = figura.querySelector('.r2-viga');
  const pratos = [...figura.querySelectorAll('.r2-prato')];
  const pesosG = pratos.map((p) => p.querySelector('.r2-peso-g'));
  const nums = pratos.map((p) => p.querySelector('.r2-b-num'));
  const nomes = pratos.map((p) => p.querySelector('.r2-b-nome'));
  const cs = [...figura.querySelectorAll('.r2-c')];
  const cBarra = cs.map((c) => c.querySelector('.r2-c-barra'));
  const cVal = cs.map((c) => c.querySelector('.r2-cv'));

  let lingua = site.lingua, quente = null;      // quente = { tipo: 'a' | 'c', i }
  let cx = [], yTrilho = 0;

  // ---------- text ----------
  const lerA = (i) => TXT[lingua].ler(TXT[lingua].quando[i], site.fmt(medias[i]));
  const lerC = (i) => TXT[lingua].lerCoef[i](bTxt(betas[i]));
  function mostrarLeitura() {
    leitura.textContent = quente ? (quente.tipo === 'a' ? lerA(quente.i) : lerC(quente.i)) : TXT[lingua].def;
    leitura.classList.toggle('r2-viva', !!quente);
  }
  function textos() {
    const t = TXT[lingua];
    rotular(figura, t);
    rots.forEach((r, i) => { r.textContent = t.idades[i]; });
    cols.forEach((c, i) => c.setAttribute('aria-label', lerA(i)));
    cs.forEach((c, i) => {
      c.querySelector('.r2-cn').textContent = t.coef[i][0];
      c.querySelector('.r2-cs').textContent = t.coef[i][1];
      cVal[i].textContent = bTxt(betas[i]);
      c.setAttribute('aria-label', lerC(i));
    });
    nums[0].textContent = site.fmt(betas[0], 2); nums[1].textContent = site.fmt(betas[1], 2);
    nomes[0].textContent = t.pan[0]; nomes[1].textContent = t.pan[1];
    figura.setAttribute('role', 'group');
    figura.setAttribute('aria-label', t.alt);
    figura.querySelector('.r2-replay').setAttribute('aria-label', t.replay);
    mostrarLeitura();
  }

  // ---------- part one, the crate and the bars ----------
  function medirA() {
    const b = barras.getBoundingClientRect();
    if (b.width < 100) return;
    cx = cols.map((c) => { const r = c.getBoundingClientRect(); return r.left - b.left + r.width / 2; });
    const tr = cols[0].querySelector('.r2-trilho').getBoundingClientRect();
    yTrilho = tr.bottom - b.top - 6.5;          // the rail line, where the crate stands
    desenharA(reloA.T);
  }
  const poe = (el, txt) => { if (el.textContent !== txt) el.textContent = txt; };
  const vis = { a: 0, b: 0 };                     // each part fades the figure in as its own clock starts
  function aparecer(parte, t) { vis[parte] = sai(t / 0.4); raiz.style.opacity = String(Math.max(vis.a, vis.b)); }
  function desenharA(t) {
    aparecer('a', t);
    if (!cx.length) return;
    cols.forEach((c, i) => {
      const u = clamp((t - POUSO[i]) / 0.8);
      const g = volta(u, 1.5);
      barrasEl[i].style.height = (medias[i] / EIXO_MAX * 100 * g).toFixed(2) + '%';
      poe(valsA[i], u > 0 ? site.fmt(medias[i] * sai(u)) : '');
      valsA[i].style.setProperty('--a', String(clamp(u * 3)));
    });
    // where the crate is: it drops in on the first stage, then hops from stage to stage
    let x = cx[0], hop = 0, vel = 0, queda = 0;
    for (let i = 1; i < cx.length; i++) {
      const ini = POUSO[i] - 0.42, u = (t - ini) / 0.42;
      if (u >= 1) { x = cx[i]; vel = i; }
      else if (u > 0) { const e = suave(u); x = cx[i - 1] + (cx[i] - cx[i - 1]) * e; hop = Math.sin(Math.PI * u) * 22; vel = i - 1 + e; break; }
      else break;
    }
    const uq = clamp((t - 0.15) / (POUSO[0] - 0.15));
    queda = -70 * (1 - entra(uq));
    caixa.style.opacity = clamp(uq * 4);
    caixa.style.transform = `translate(${(x - 17).toFixed(1)}px, ${(yTrilho - 34 - hop + queda).toFixed(1)}px)`;
    caixa.style.setProperty('--ag', (0.9 * vel / 4).toFixed(3));
    raiz.classList.toggle('r2-fim-a', t >= POUSO[4] + 0.6);
  }

  // ---------- part two, the scale ----------
  const BEIRAL = 140, PIVO = { x: 200, y: 62 };
  const mola = (s) => (s <= 0 ? 0 : 1 - Math.exp(-3.4 * s) * Math.cos(8 * s));
  function desenharB(t) {
    aparecer('b', t);
    // the age weight lands first and tips the beam far, the package weight lands and brings it back a little
    const th = -14 * mola(t - 0.75) + 3 * mola(t - 1.0);
    const rad = th * Math.PI / 180, co = Math.cos(rad), si = Math.sin(rad);
    viga.setAttribute('transform', `translate(${PIVO.x} ${PIVO.y}) rotate(${th.toFixed(3)})`);
    pratos.forEach((p, j) => {
      const s = j ? 1 : -1;
      p.setAttribute('transform', `translate(${(PIVO.x + s * BEIRAL * co).toFixed(2)} ${(PIVO.y + s * BEIRAL * si).toFixed(2)})`);
      const u = clamp((t - (0.3 + j * 0.25)) / 0.45);
      pesosG[j].setAttribute('transform', `translate(0 ${(74 - 120 * (1 - entra(u))).toFixed(2)})`);
      pesosG[j].style.opacity = clamp(u * 4);
    });
    cs.forEach((c, i) => {
      const u = clamp((t - (1.55 + i * 0.22)) / 0.7);
      const e = sai(u);
      cBarra[i].style.setProperty('--g', e.toFixed(3));
      cVal[i].style.opacity = clamp(u * 2);
      c.style.setProperty('--a', String(clamp(u * 2)));
    });
    raiz.classList.toggle('r2-fim-b', t >= 2.4);
  }
  // the bars of the coefficients: lengths from the axis, from -0.3 to 0.5
  cBarra.forEach((el, i) => {
    const b = betas[i], w = Math.abs(b) / ESC * 100;
    el.style.setProperty('--w', w.toFixed(2) + '%');
    el.style.setProperty('--z', (ZERO * 100).toFixed(2) + '%');
  });

  // ---------- pointer and keyboard ----------
  function apontar(q) {
    const igual = (!q && !quente) || (q && quente && q.tipo === quente.tipo && q.i === quente.i);
    if (igual) return;
    quente = q;
    cols.forEach((c, i) => c.classList.toggle('r2-quente', !!q && q.tipo === 'a' && q.i === i));
    cs.forEach((c, i) => c.classList.toggle('r2-quente', !!q && q.tipo === 'c' && q.i === i));
    pratos.forEach((p, j) => p.classList.toggle('r2-prato-q', !!q && q.tipo === 'c' && q.i === j));
    raiz.classList.toggle('r2-foco', !!q);
    mostrarLeitura();
  }
  cols.forEach((c, i) => {
    c.addEventListener('pointerenter', () => apontar({ tipo: 'a', i }));
    c.addEventListener('pointerleave', () => apontar(null));
    c.addEventListener('focus', () => apontar({ tipo: 'a', i }));
    c.addEventListener('blur', () => apontar(null));
  });
  cs.forEach((c, i) => {
    c.addEventListener('pointerenter', () => apontar({ tipo: 'c', i }));
    c.addEventListener('pointerleave', () => apontar(null));
    c.addEventListener('focus', () => apontar({ tipo: 'c', i }));
    c.addEventListener('blur', () => apontar(null));
  });

  // ---------- clocks ----------
  const reloA = relogio({ alvo: barras, duracao: T_A, quadro: desenharA, limiar: 0.45, reduzido: site.reduzido });
  const reloB = relogio({ alvo: peso, duracao: T_B, quadro: desenharB, limiar: 0.4, reduzido: site.reduzido });
  figura.querySelector('.r2-replay').addEventListener('click', () => { reloA.reiniciar(); reloB.reiniciar(); });
  new ResizeObserver(medirA).observe(barras);
  site.aoTrocarLingua((l) => { lingua = l; textos(); medirA(); desenharB(reloB.T); });

  textos();
  medirA();
  desenharB(site.reduzido ? T_B : 0);
  desenharA(site.reduzido ? T_A : 0);
}
