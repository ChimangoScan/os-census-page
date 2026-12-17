// Opening figure, "A smaller base is not a safer one."
// Three crates stand on a grill, each filled with squares, one square for a package: BusyBox (1 package),
// Debian (fewer packages than Mageia) and Mageia (around 250 packages). Red dots, the findings, leak through the
// grill and pile up in a bin under each crate. The crate with the most packages does not have the biggest pile.
// Numbers and words come from the paper (RQ1 and RQ5): BusyBox "a handful", Mageia "about a dozen", Debian
// "hundreds", mean 329 critical and high per image over 2,641 images. Schematic: the number of dots drawn for
// "a handful" (5) and "about a dozen" (12), and the number of squares of Debian's crate, only follow the words.
import { clamp, sai, entra, aleatorio, cores, relogio, rotular } from './cap-util.js';

const TXT = {
  en: {
    alt: 'Three crates of squares, each square a package, stand over three bins. BusyBox has one package and drops only a handful of red dots, the findings. Debian has fewer packages than Mageia and fills its bin with hundreds of red dots, on average 329 critical and high findings per image. Mageia has around 250 packages and drops about a dozen dots. More packages do not mean more findings.',
    head: 'Packages in a base image, findings per image',
    e_img: 'images', e_dist: 'distributions', e_sc: 'scanners',
    pk: (n, i) => ['1 package', 'fewer packages than Mageia', `around ${n} packages`][i],
    big: ['a handful', '{n}', 'about a dozen'],
    sub: ['of findings', 'critical and high findings per image, on average', 'findings'],
    leitura: [
      'BusyBox has a single package and only a handful of findings.',
      'Debian carries hundreds of critical and high findings, on average about {n} per image over {m} images, with fewer packages than Mageia.',
      'Mageia has around 250 packages and about a dozen findings.',
    ],
    def: 'More packages do not imply more reported vulnerabilities.',
    esquema: 'Schematic', nota: 'Crate and pile sizes follow the numbers and words of the paper.',
    fonte: 'Paper, RQ1 and RQ5.', replay: 'Replay',
  },
  pt: {
    alt: 'Três caixas de quadrados, cada quadrado um pacote, ficam sobre três recipientes. O BusyBox tem um pacote e solta só um punhado de pontos vermelhos, os achados. O Debian tem menos pacotes que o Mageia e enche o recipiente com centenas de pontos vermelhos, em média 329 achados críticos e altos por imagem. O Mageia tem cerca de 250 pacotes e solta cerca de uma dúzia de pontos. Mais pacotes não significam mais achados.',
    head: 'Pacotes na imagem-base, achados por imagem',
    e_img: 'imagens', e_dist: 'distribuições', e_sc: 'scanners',
    pk: (n, i) => ['1 pacote', 'menos pacotes que o Mageia', `cerca de ${n} pacotes`][i],
    big: ['um punhado', '{n}', 'cerca de uma dúzia'],
    sub: ['de achados', 'achados críticos e altos por imagem, em média', 'de achados'],
    leitura: [
      'O BusyBox tem um único pacote e só um punhado de achados.',
      'O Debian tem centenas de achados críticos e altos, em média cerca de {n} por imagem em {m} imagens, com menos pacotes que o Mageia.',
      'O Mageia tem cerca de 250 pacotes e cerca de uma dúzia de achados.',
    ],
    def: 'Mais pacotes não significam mais vulnerabilidades reportadas.',
    esquema: 'Esquema', nota: 'O tamanho das caixas e das pilhas segue os números e as palavras do artigo.',
    fonte: 'Artigo, RQ1 e RQ5.', replay: 'Repetir',
  },
  es: {
    alt: 'Tres cajas de cuadrados, cada cuadrado un paquete, están sobre tres recipientes. BusyBox tiene un paquete y suelta apenas un puñado de puntos rojos, los hallazgos. Debian tiene menos paquetes que Mageia y llena su recipiente con cientos de puntos rojos, en promedio 329 hallazgos críticos y altos por imagen. Mageia tiene unos 250 paquetes y suelta alrededor de una docena de puntos. Más paquetes no significan más hallazgos.',
    head: 'Paquetes en la imagen base, hallazgos por imagen',
    e_img: 'imágenes', e_dist: 'distribuciones', e_sc: 'escáneres',
    pk: (n, i) => ['1 paquete', 'menos paquetes que Mageia', `unos ${n} paquetes`][i],
    big: ['un puñado', '{n}', 'alrededor de una docena'],
    sub: ['de hallazgos', 'hallazgos críticos y altos por imagen, en promedio', 'de hallazgos'],
    leitura: [
      'BusyBox tiene un solo paquete y apenas un puñado de hallazgos.',
      'Debian tiene cientos de hallazgos críticos y altos, en promedio unos {n} por imagen en {m} imágenes, con menos paquetes que Mageia.',
      'Mageia tiene unos 250 paquetes y alrededor de una docena de hallazgos.',
    ],
    def: 'Más paquetes no implican más vulnerabilidades reportadas.',
    esquema: 'Esquema', nota: 'El tamaño de las cajas y de las pilas sigue los números y las palabras del artículo.',
    fonte: 'Artículo, RQ1 y RQ5.', replay: 'Repetir',
  },
};

// ---------- geometry, in the units of the 360 x 258 view box of each column ----------
const VW = 360, VH = 240, CX = 180;
const C = 9, P = 10.3, PAD = 6;                 // square, pitch, crate padding
const YB = 116;                                  // bottom of the crates (top of the grill)
const BIN = { l: 30, r: 330, base: 234, top: 141 };
const R = 4.1, DX = 9, DY = 7.8, G = 1500;       // dot radius, hex pitch, gravity
const Y_GRILL = 133;                              // dots fall straight down to here, then spread to their place
const T_RAIN = 1.75, T_FIM = 5.5;

// the three crates, in order of package count. Debian's number of squares is only "fewer than Mageia".
const CAIXAS = [
  { k: 'busybox', cols: 1, rows: 1, n: 1, dots: 5, dt: 0.5 },
  { k: 'debian', cols: 15, rows: 10, n: 150, dots: 329, dt: 1 / 135 },
  { k: 'mageia', cols: 25, rows: 10, n: 250, dots: 12, dt: 0.21 },
];
const RITMO = 270;                                // squares per second when a crate is filled
const T_CEL = 0.5;

export async function iniciar(figura, site) {
  await site.css('cap-abertura');
  const F = site.fatos;
  const COR = cores();
  const nosAlvo = { images: F.corpus.images, dist: F.corpus.distributions, sc: F.corpus.scanners };

  // ---------- markup ----------
  const colunas = CAIXAS.map((c, i) => {
    const wIn = c.cols * P - (P - C), hIn = c.rows * P - (P - C);
    const fx = CX - wIn / 2 - PAD, fy = YB - hIn - 2 * PAD, fw = wIn + 2 * PAD, fh = hIn + 2 * PAD;
    const ins = 2.6;
    const moldura = `M${fx} ${fy} H${fx + fw} V${fy + fh} H${fx} Z`;
    const moldura2 = `M${fx + ins} ${fy + ins} H${fx + fw - ins} V${fy + fh - ins} H${fx + ins} Z`;
    let barras = '';
    for (let x = 14; x <= 346; x += 8) barras += `M${x} ${YB + 1} V${YB + 7}`;
    // the grill: two rails and short bars, the crates stand on the top rail
    return `<div class="ab-col" data-i="${i}" tabindex="0" role="group">
      <div class="ab-cab"><code class="ab-nome">${c.k}</code><span class="ab-pk"></span></div>
      <div class="ab-cena">
        <svg class="ab-svg" viewBox="0 0 ${VW} ${VH}" aria-hidden="true" focusable="false">
          <path class="ab-l ab-l-caixa" pathLength="1" d="${moldura}"/>
          <path class="ab-l ab-l-caixa2" pathLength="1" d="${moldura2}"/>
          <path class="ab-l ab-l-grade" pathLength="1" d="M8 ${YB} H352 M8 ${YB + 7} H352 ${barras}"/>
          <path class="ab-l ab-l-copo" pathLength="1" d="M${BIN.l} ${BIN.top} V${BIN.base - 5} Q${BIN.l} ${BIN.base} ${BIN.l + 5} ${BIN.base} H${BIN.r - 5} Q${BIN.r} ${BIN.base} ${BIN.r} ${BIN.base - 5} V${BIN.top}"/>
          <path class="ab-l ab-l-copo2" pathLength="1" d="M${BIN.l - 3.5} ${BIN.top} V${BIN.base - 3} Q${BIN.l - 3.5} ${BIN.base + 3.5} ${BIN.l + 1} ${BIN.base + 3.5} H${BIN.r - 1} Q${BIN.r + 3.5} ${BIN.base + 3.5} ${BIN.r + 3.5} ${BIN.base - 3} V${BIN.top}"/>
        </svg>
        <canvas class="ab-tela" aria-hidden="true"></canvas>
      </div>
      <div class="ab-rod"><b class="ab-big"></b><span class="ab-sub"></span></div>
    </div>`;
  }).join('');

  figura.innerHTML = `
  <div class="ab">
    <div class="ab-topo">
      <p class="ab-tit" data-k="head"></p>
      <ul class="ab-estat">
        <li><b class="ab-n" data-v="images">0</b><span data-k="e_img"></span></li>
        <li><b class="ab-n" data-v="dist">0</b><span data-k="e_dist"></span></li>
        <li><b class="ab-n" data-v="sc">0</b><span data-k="e_sc"></span></li>
      </ul>
      <button type="button" class="ab-replay">${site.icone('rotate-ccw', 15)}<span data-k="replay"></span></button>
    </div>
    <div class="ab-colunas">${colunas}</div>
    <div class="ab-pe">
      <p class="ab-leitura" aria-live="polite"></p>
      <p class="ab-esq"><b data-k="esquema"></b></p>
    </div>
  </div>
  <figcaption><span data-k="fonte"></span> <span data-k="nota"></span></figcaption>`;

  const raiz = figura.querySelector('.ab');
  const nums = [...figura.querySelectorAll('.ab-n')];
  const leitura = figura.querySelector('.ab-leitura');
  const rnd = aleatorio(20260);

  // ---------- per column state ----------
  const cols = [...figura.querySelectorAll('.ab-col')].map((el, i) => {
    const c = CAIXAS[i];
    const wIn = c.cols * P - (P - C);
    const x0 = CX - wIn / 2;
    // squares, filled from the bottom row up
    const cel = [];
    for (let n = 0; n < c.n; n++) {
      const col = n % c.cols, lin = Math.floor(n / c.cols);
      cel.push({ x: x0 + col * P, y: YB - PAD - (lin + 1) * P + (P - C), t: T_CEL + n / RITMO });
    }
    // resting places of the dots: hex rows from the floor, each row filled from the middle outwards
    const lugares = [];
    for (let r = 0; lugares.length < c.dots; r++) {
      const par = r % 2 === 0, cnt = par ? 32 : 31;
      const y = BIN.base - 1 - R - r * DY;
      const row = [];
      for (let k = 0; k < cnt; k++) row.push({ x: BIN.l + 5 + (par ? 0 : DX / 2) + k * DX, y });
      row.sort((a, b) => Math.abs(a.x - CX) - Math.abs(b.x - CX) || a.x - b.x);
      lugares.push(...row);
    }
    // each dot: where it leaks out of the crate, when, and the two-phase fall (straight down, then to its place)
    const pontos = [];
    const xa = CX - wIn / 2 + 2, xb = CX + wIn / 2 - 2;
    for (let n = 0; n < c.dots; n++) {
      const alvo = lugares[n];
      const xs = xa + rnd() * (xb - xa), ys = YB - PAD - 3 - rnd() * Math.min(2 * P, c.rows * P - 6);
      const vy1 = Math.sqrt(2 * G * (Y_GRILL - ys)), t1 = vy1 / G;
      const t2 = (-vy1 + Math.sqrt(vy1 * vy1 + 2 * G * (alvo.y - Y_GRILL))) / G;
      pontos.push({ xs, ys, vy1, t1, t2, vx: (alvo.x - xs) / t2, xT: alvo.x, yT: alvo.y, ts: T_RAIN + n * c.dt });
    }
    const ref = {
      el, c, cel, pontos, W: 0, dpr: 1,
      cab: el.querySelector('.ab-cab'), pk: el.querySelector('.ab-pk'), rod: el.querySelector('.ab-rod'),
      big: el.querySelector('.ab-big'), sub: el.querySelector('.ab-sub'),
      tela: el.querySelector('.ab-tela'), cena: el.querySelector('.ab-cena'),
      linhas: {
        caixa: el.querySelector('.ab-l-caixa'), caixa2: el.querySelector('.ab-l-caixa2'),
        grade: el.querySelector('.ab-l-grade'), copo: el.querySelector('.ab-l-copo'), copo2: el.querySelector('.ab-l-copo2'),
      },
    };
    ref.ctx = ref.tela.getContext('2d');
    return ref;
  });

  let lingua = site.lingua, quente = -1, T = 0;

  // ---------- text ----------
  const vars = () => ({ n: site.fmt(F.rq1.debian), m: site.fmt(F.rq1.debianN) });
  const frase = (i) => TXT[lingua].leitura[i].replace(/\{(\w+)\}/g, (_, k) => vars()[k] ?? '');
  function mostrarLeitura() {
    leitura.textContent = quente >= 0 ? frase(quente) : TXT[lingua].def;
    leitura.classList.toggle('ab-viva', quente >= 0);
  }
  function textos() {
    rotular(figura, TXT[lingua]);
    cols.forEach((r, i) => {
      r.sub.textContent = TXT[lingua].sub[i];
      r.el.setAttribute('aria-label', `${r.c.k}. ${frase(i)}`);
    });
    figura.setAttribute('role', 'group');
    figura.setAttribute('aria-label', TXT[lingua].alt);
    figura.querySelector('.ab-replay').setAttribute('aria-label', TXT[lingua].replay);
    mostrarLeitura();
  }

  // ---------- drawing ----------
  function medir() {
    for (const r of cols) {
      const w = r.cena.getBoundingClientRect().width;
      if (w < 40) continue;
      r.W = w; r.dpr = Math.min(2, window.devicePixelRatio || 1);
      r.tela.width = Math.round(w * r.dpr); r.tela.height = Math.round(w * VH / VW * r.dpr);
    }
    desenhar(relo.T);
  }

  function pintar(r, t) {
    if (!r.W) return 0;
    const k = r.W / VW, ctx = r.ctx;
    ctx.setTransform(r.dpr * k, 0, 0, r.dpr * k, 0, 0);
    ctx.clearRect(0, 0, VW, VH);
    // the squares fall in and settle
    let caidas = 0;
    ctx.lineWidth = 0.8;
    for (const c of r.cel) {
      const u = clamp((t - c.t) / 0.3);
      if (u <= 0) continue;
      if (u >= 1) caidas++;
      const a = clamp(u * 3), dy = -34 * (1 - entra(u));
      ctx.fillStyle = `rgba(${COR.tintaRgb}, ${0.15 * a})`;
      ctx.strokeStyle = `rgba(${COR.tintaRgb}, ${0.66 * a})`;
      ctx.fillRect(c.x, c.y + dy, C, C);
      ctx.strokeRect(c.x + 0.4, c.y + dy + 0.4, C - 0.8, C - 0.8);
    }
    // the findings leak out and pile up
    let pousados = 0;
    ctx.fillStyle = COR.vermelho; ctx.strokeStyle = COR.papel; ctx.lineWidth = 0.9;
    for (const p of r.pontos) {
      const s = t - p.ts;
      if (s < 0) break;
      let x, y;
      if (s < p.t1) { x = p.xs; y = p.ys + 0.5 * G * s * s; }
      else if (s < p.t1 + p.t2) { const u = s - p.t1; x = p.xs + p.vx * u; y = Y_GRILL + p.vy1 * u + 0.5 * G * u * u; }
      else {
        const b = s - p.t1 - p.t2;
        x = p.xT; y = p.yT - 3.2 * Math.exp(-b * 13) * Math.abs(Math.sin(b * 26));
        pousados++;
      }
      ctx.globalAlpha = clamp(s / 0.06);
      ctx.beginPath(); ctx.arc(x, y, R - 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    return { caidas, pousados };
  }

  const traco = (el, u) => { el.style.strokeDashoffset = String(1 - clamp(u)); el.style.opacity = u > 0 ? 1 : 0; };

  const poe = (el, txt) => { if (el.textContent !== txt) el.textContent = txt; };
  function desenhar(t) {
    T = t;
    raiz.style.opacity = String(sai(t / 0.4));       // the figure fades in as the clock starts, never an empty box on screen
    // the counters of the corpus
    nums.forEach((n) => poe(n, site.fmt(nosAlvo[n.dataset.v] * sai((t - 0.2) / 1.4))));
    cols.forEach((r, i) => {
      const L = r.linhas;
      traco(L.grade, (t - 0.0) / 0.55); traco(L.caixa, (t - 0.1) / 0.5); traco(L.caixa2, (t - 0.25) / 0.5);
      traco(L.copo, (t - 0.3) / 0.7); traco(L.copo2, (t - 0.45) / 0.7);
      const { caidas, pousados } = pintar(r, t);
      // the package label
      r.cab.style.setProperty('--a', String(clamp((t - 0.55) / 0.5)));
      poe(r.pk, TXT[lingua].pk(site.fmt(caidas), i));
      // what the bin holds
      r.rod.style.setProperty('--a', String(clamp((t - T_RAIN + 0.1) / 0.5)));
      poe(r.big, TXT[lingua].big[i].replace('{n}', site.fmt(pousados)));
    });
    raiz.classList.toggle('ab-fim', t >= T_FIM - 0.3);
  }

  // ---------- pointer and keyboard ----------
  function apontar(i) {
    if (quente === i) return;
    quente = i;
    cols.forEach((r, k) => r.el.classList.toggle('ab-quente', k === i));
    raiz.classList.toggle('ab-foco', i >= 0);
    mostrarLeitura();
  }
  cols.forEach((r, i) => {
    r.el.addEventListener('pointerenter', () => apontar(i));
    r.el.addEventListener('pointerleave', () => apontar(-1));
    r.el.addEventListener('focus', () => apontar(i));
    r.el.addEventListener('blur', () => apontar(-1));
  });

  // ---------- clock ----------
  const relo = relogio({ alvo: figura.querySelector('.ab-colunas'), duracao: T_FIM, quadro: desenhar, limiar: 0.3, reduzido: site.reduzido });
  figura.querySelector('.ab-replay').addEventListener('click', () => relo.reiniciar());
  new ResizeObserver(medir).observe(figura.querySelector('.ab-colunas'));
  site.aoTrocarLingua((l) => { lingua = l; textos(); desenhar(relo.T); });

  textos();
  medir();
  desenhar(site.reduzido ? T_FIM : 0);
}
