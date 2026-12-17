// Result 3, "One in twelve can no longer be pulled." (RQ4)
// Part one. Twelve crates hang from ropes under a rail, a current Docker Engine, and are pulled up one after the
// other. One of them uses the retired manifest schema 1: its rope pulls taut and snaps and it stays on the shelf.
// Twelve crates stand for the 5,606 images, one in twelve is 8%.
// Part two. The share of un-pullable images in six repositories, drawn from the paper's own words (over half,
// about a third, below 3%), and a tombstone for centos, end of life since June 2024 and still 1.2 billion pulls.
// Schematic: the crates, the ropes and the tombstone are drawings. Numbers and words come from the paper
// (fatos.js, rq4, and the introduction for the 1.2 billion and the fifth place).
import { clamp, sai, entra, suave, volta, cores, relogio, rotular } from './cap-util.js';

const TXT = {
  en: {
    alt: 'Twelve crates hang from ropes under a rail that stands for a current Docker Engine. Eleven are pulled up. One, which uses the retired manifest schema 1, cannot be pulled. Its rope snaps and it stays on the shelf. That is 8% of the 5,606 images, one in twelve. By repository, over half of the centos and busybox images fail to pull, about a third of ubuntu, and below 3% of debian, archlinux and rockylinux. Every centos tag has been end-of-life since June 2024, yet the repository records 1.2 billion pulls.',
    head: 'Twelve images, one fails to pull',
    motor: 'a current Docker Engine',
    oito: 'of the 5,606 images fail to pull on a current Docker Engine, one in twelve.',
    selo: 'manifest schema 1',
    reposT: 'Images that fail to pull, by repository',
    fracs: ['over half', 'over half', 'about a third', 'below 3%', 'below 3%', 'below 3%'],
    lerRepo: (nome, f) => `${nome}, ${f} of the images fail to pull.`,
    lerCaixa: ['This image pulls fine on a current Docker Engine.', 'This one uses the retired manifest schema 1 and fails to pull on a current Docker Engine.'],
    eol: 'End of life since June 2024', pulls: '{n} billion pulls', rank: 'the fifth most-pulled repository of the census',
    def: 'Popularity does not protect historical images from becoming un-pullable.',
    esquema: 'Schematic', nota: 'Twelve crates stand for the 5,606 images.',
    fonte: 'Paper, RQ4.', replay: 'Replay',
  },
  pt: {
    alt: 'Doze caixas penduradas em cordas sob um trilho que representa um Docker Engine atual. Onze são puxadas para cima. Uma, que usa o formato de manifesto aposentado (schema 1), não pode ser puxada. A corda arrebenta e ela fica na prateleira. É 8% das 5.606 imagens, uma em cada doze. Por repositório, mais da metade das imagens do centos e do busybox não pode ser baixada, cerca de um terço das do ubuntu e menos de 3% das do debian, do archlinux e do rockylinux. Toda tag do centos chegou ao fim da vida em junho de 2024, mas o repositório soma 1,2 bilhão de pulls.',
    head: 'Doze imagens, uma não pode ser baixada',
    motor: 'um Docker Engine atual',
    oito: 'das 5.606 imagens não podem ser baixadas num Docker Engine atual, uma em cada doze.',
    selo: 'manifest schema 1',
    reposT: 'Imagens que não podem ser baixadas, por repositório',
    fracs: ['mais da metade', 'mais da metade', 'cerca de um terço', 'menos de 3%', 'menos de 3%', 'menos de 3%'],
    lerRepo: (nome, f) => `${nome}, ${f} das imagens não podem ser baixadas.`,
    lerCaixa: ['Esta imagem é baixada sem problema por um Docker Engine atual.', 'Esta usa o formato de manifesto aposentado (schema 1) e não pode ser baixada num Docker Engine atual.'],
    eol: 'Fim da vida desde junho de 2024', pulls: '{n} bilhão de pulls', rank: 'o quinto repositório com mais pulls do censo',
    def: 'A popularidade não protege imagens históricas de ficarem impossíveis de baixar.',
    esquema: 'Esquema', nota: 'Doze caixas representam as 5.606 imagens.',
    fonte: 'Artigo, RQ4.', replay: 'Repetir',
  },
  es: {
    alt: 'Doce cajas cuelgan de cuerdas bajo un riel que representa un Docker Engine actual. Once se levantan. Una, que usa el formato de manifiesto retirado (schema 1), no puede levantarse. La cuerda se corta y se queda en el estante. Es el 8% de las 5.606 imágenes, una de cada doce. Por repositorio, más de la mitad de las imágenes de centos y de busybox no puede descargarse, cerca de un tercio de las de ubuntu y menos del 3% de las de debian, archlinux y rockylinux. Todas las etiquetas de centos llegaron al fin de su vida en junio de 2024, pero el repositorio suma 1,2 mil millones de pulls.',
    head: 'Doce imágenes, una no puede descargarse',
    motor: 'un Docker Engine actual',
    oito: 'de las 5.606 imágenes no pueden descargarse con un Docker Engine actual, una de cada doce.',
    selo: 'manifest schema 1',
    reposT: 'Imágenes que no pueden descargarse, por repositorio',
    fracs: ['más de la mitad', 'más de la mitad', 'cerca de un tercio', 'menos del 3%', 'menos del 3%', 'menos del 3%'],
    lerRepo: (nome, f) => `${nome}, ${f} de las imágenes no pueden descargarse.`,
    lerCaixa: ['Esta imagen se descarga sin problema con un Docker Engine actual.', 'Esta usa el formato de manifiesto retirado (schema 1) y no puede descargarse con un Docker Engine actual.'],
    eol: 'Fin de vida desde junio de 2024', pulls: '{n} mil millones de pulls', rank: 'el quinto repositorio con más pulls del censo',
    def: 'La popularidad no protege a las imágenes históricas de quedar imposibles de descargar.',
    esquema: 'Esquema', nota: 'Doce cajas representan las 5.606 imágenes.',
    fonte: 'Artículo, RQ4.', replay: 'Repetir',
  },
};

// the scene, in the units of its 800 x 246 view box
const VW = 800, VH = 246;
const RAIL = 30, TOPO0 = 172, LADO = 40, PRAT = 214;       // rail, top of a crate on the shelf, crate side, shelf
const LIFT = 106;
const X = (i) => 70 + i * 60;
const RUIM = 8;                                              // the ninth crate is the one that fails
const TP = (i) => 1.0 + i * 0.26;
const T_A = 5.0, T_B = 3.6;
// the six repositories, with the share the paper gives in words. w is the length drawn, in percent of the track
const REPOS = [
  { k: 'centos', w: 50, tipo: 'mais' }, { k: 'busybox', w: 50, tipo: 'mais' }, { k: 'ubuntu', w: 33.3, tipo: 'cerca' },
  { k: 'debian', w: 3, tipo: 'menos' }, { k: 'archlinux', w: 3, tipo: 'menos' }, { k: 'rockylinux', w: 3, tipo: 'menos' },
];

export async function iniciar(figura, site) {
  await site.css('cap-r3');
  const F = site.fatos;
  const COR = cores();
  const ctr = (x) => `${(x / VW * 100).toFixed(2)}%`;

  // ---------- markup ----------
  const caixas = Array.from({ length: 12 }, (_, i) => {
    const ruim = i === RUIM;
    return `<g class="r3-cx${ruim ? ' r3-ruim' : ''}" data-i="${i}" transform="translate(${X(i)} 0)" ${ruim ? 'tabindex="0"' : ''} role="img">
      <path class="r3-corda" d=""/>
      <g class="r3-m">
        <rect class="r3-hit" x="-26" y="${TOPO0 - 8}" width="52" height="${LADO + 16}"/>
        <rect class="r3-c1" x="${-LADO / 2}" y="${TOPO0}" width="${LADO}" height="${LADO}"/>
        <rect class="r3-c2" x="${-LADO / 2 + 3.5}" y="${TOPO0 + 3.5}" width="${LADO - 7}" height="${LADO - 7}"/>
        <path class="r3-c3" d="M${-LADO / 2 + 3.5} ${TOPO0 + 3.5} L${LADO / 2 - 3.5} ${TOPO0 + LADO - 3.5} M${LADO / 2 - 3.5} ${TOPO0 + 3.5} L${-LADO / 2 + 3.5} ${TOPO0 + LADO - 3.5}"/>
        ${ruim
          ? `<rect class="r3-hach" x="${-LADO / 2}" y="${TOPO0}" width="${LADO}" height="${LADO}" fill="url(#r3-hat)"/>
             <g class="r3-xis"><path d="M${-LADO / 2 + 6} ${TOPO0 + 6} L${LADO / 2 - 6} ${TOPO0 + LADO - 6} M${LADO / 2 - 6} ${TOPO0 + 6} L${-LADO / 2 + 6} ${TOPO0 + LADO - 6}"/></g>`
          : `<g class="r3-tique"><circle cx="${LADO / 2 - 3}" cy="${TOPO0 + 4}" r="8.5"/><path d="M${LADO / 2 - 7} ${TOPO0 + 4.5} l3 3 l5.5 -6"/></g>`}
      </g>
    </g>`;
  }).join('');
  const polias = Array.from({ length: 12 }, (_, i) => `<circle class="r3-polia" cx="${X(i)}" cy="${RAIL}" r="5.5"/>`).join('');
  const linhas = REPOS.map((r, j) => `<li><button type="button" class="r3-r" data-j="${j}">
      <code class="r3-rn">${r.k}</code>
      <span class="r3-rt"><i class="r3-rb r3-${r.tipo}"></i></span>
      <span class="r3-rf"></span>
    </button></li>`).join('');

  figura.innerHTML = `
  <div class="r3">
    <div class="r3-topo">
      <p class="r3-tit" data-k="head"></p>
      <button type="button" class="r3-replay">${site.icone('rotate-ccw', 15)}<span data-k="replay"></span></button>
    </div>
    <div class="r3-cena">
      <p class="r3-motor"><span class="r3-motor-i">${site.icone('container', 15)}</span><span data-k="motor"></span></p>
      <div class="r3-pal">
      <div class="r3-svgw">
      <svg class="r3-svg" viewBox="0 0 ${VW} ${VH}" focusable="false">
        <defs><pattern id="r3-hat" width="4.2" height="4.2" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><line x1="0" y1="0" x2="0" y2="4.2" stroke="${COR.vermelho}" stroke-width="1.4"/></pattern>
        <pattern id="r3-chao" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="${COR.tinta}" stroke-width="0.9"/></pattern></defs>
        <path class="r3-trilho" d="M20 ${RAIL} H780"/><path class="r3-trilho2" d="M24 ${RAIL} H776"/>
        <path class="r3-prat" d="M20 ${PRAT} H780"/><rect class="r3-chao" x="20" y="${PRAT + 1}" width="760" height="6" fill="url(#r3-chao)"/>
        ${polias}
        ${caixas}
      </svg>
      <p class="r3-selo" style="left:${ctr(X(RUIM))}"><span data-k="selo"></span></p>
      </div>
      <p class="r3-oito"><b class="r3-pct">0%</b><span data-k="oito"></span></p>
      </div>
    </div>
    <div class="r3-linha2">
      <div class="r3-repos">
        <p class="r3-reposT" data-k="reposT"></p>
        <div class="r3-eixo" aria-hidden="true"><span></span><div class="r3-et"><span style="left:0">0</span><span style="left:50%">50%</span><span style="left:100%">100%</span></div><span></span></div>
        <ul class="r3-lista">${linhas}</ul>
      </div>
      <div class="r3-lapide" tabindex="0" role="group">
        <svg class="r3-tumba" viewBox="0 0 200 250" aria-hidden="true" focusable="false">
          <path class="r3-t1" pathLength="1" d="M14 242 V104 A86 86 0 0 1 186 104 V242"/>
          <path class="r3-t2" pathLength="1" d="M23 242 V104 A77 77 0 0 1 177 104 V242"/>
          <path class="r3-t3" pathLength="1" d="M4 242 H196"/>
          <rect class="r3-t4" x="4" y="243.5" width="192" height="5" fill="url(#r3-chao)"/>
        </svg>
        <div class="r3-ins">
          <code class="r3-in">centos</code>
          <p class="r3-eol"><span data-k="eol"></span></p>
          <p class="r3-puxadas"><b class="r3-bi">0</b><span class="r3-pl"></span></p>
          <p class="r3-rank" data-k="rank"></p>
        </div>
      </div>
    </div>
    <div class="r3-pe">
      <p class="r3-leitura" aria-live="polite"></p>
      <p class="r3-esq"><b data-k="esquema"></b></p>
    </div>
  </div>
  <figcaption><span data-k="fonte"></span> <span data-k="nota"></span></figcaption>`;

  const raiz = figura.querySelector('.r3');
  const cena = figura.querySelector('.r3-cena');
  const linha2 = figura.querySelector('.r3-linha2');
  const leitura = figura.querySelector('.r3-leitura');
  const grupos = [...figura.querySelectorAll('.r3-cx')];
  const refs = grupos.map((g) => ({ g, m: g.querySelector('.r3-m'), corda: g.querySelector('.r3-corda'), tique: g.querySelector('.r3-tique'), hach: g.querySelector('.r3-hach'), xis: g.querySelector('.r3-xis') }));
  const pct = figura.querySelector('.r3-pct');
  const rbs = [...figura.querySelectorAll('.r3-r')];
  const barras = rbs.map((r) => r.querySelector('.r3-rb'));
  const rfs = rbs.map((r) => r.querySelector('.r3-rf'));
  const lapide = figura.querySelector('.r3-lapide');
  const tumbaL = ['r3-t1', 'r3-t2', 'r3-t3'].map((c) => figura.querySelector('.' + c));
  const tumbaChao = figura.querySelector('.r3-t4');
  const bi = figura.querySelector('.r3-bi'), pl = figura.querySelector('.r3-pl');

  let lingua = site.lingua, quente = null;

  // ---------- text ----------
  const lerR = (j) => TXT[lingua].lerRepo(REPOS[j].k, TXT[lingua].fracs[j]);
  const lerX = (i) => TXT[lingua].lerCaixa[i === RUIM ? 1 : 0];
  const lerTumba = () => `centos. ${TXT[lingua].eol}. ${TXT[lingua].pulls.replace('{n}', site.fmt(F.rq4.centosPullsB, 1))}, ${TXT[lingua].rank}.`;
  function mostrarLeitura() {
    let s = TXT[lingua].def;
    if (quente) s = quente.tipo === 'x' ? lerX(quente.i) : quente.tipo === 'r' ? lerR(quente.i) : lerTumba();
    leitura.textContent = s;
    leitura.classList.toggle('r3-viva', !!quente);
  }
  function textos() {
    const t = TXT[lingua];
    rotular(figura, t);
    rfs.forEach((el, j) => { el.textContent = t.fracs[j]; });
    rbs.forEach((b, j) => b.setAttribute('aria-label', lerR(j)));
    grupos.forEach((g, i) => g.setAttribute('aria-label', lerX(i)));
    lapide.setAttribute('aria-label', lerTumba());
    figura.setAttribute('role', 'group');
    figura.setAttribute('aria-label', t.alt);
    figura.querySelector('.r3-replay').setAttribute('aria-label', t.replay);
    mostrarLeitura();
  }

  // ---------- part one, the crates ----------
  const vis = { a: 0, b: 0 };                     // each part fades the figure in as its own clock starts
  function aparecer(parte, t) { vis[parte] = sai(t / 0.4); raiz.style.opacity = String(Math.max(vis.a, vis.b)); }
  function desenharA(t) {
    aparecer('a', t);
    refs.forEach((r, i) => {
      const x = X(i);
      let dy = 0, corda = 1, taut = false, tique = 0, estampa = 0;
      const entrada = clamp((t - (0.15 + i * 0.035)) / 0.4);       // the crates and ropes come in
      if (i !== RUIM) {
        const u = clamp((t - TP(i)) / 0.55);
        dy = -LIFT * suave(u);
        tique = clamp((u - 0.85) / 0.15);
      } else {
        const t0 = TP(i);
        const sobe = clamp((t - t0) / 0.35);
        dy = -17 * sai(sobe);
        taut = t > t0 + 0.2 && t < t0 + 0.55;
        if (t > t0 + 0.38 && t < t0 + 0.52) dy += 1.7 * Math.sin(70 * (t - t0 - 0.38));
        const quebra = t0 + 0.52;
        if (t >= quebra) {
          const u = clamp((t - quebra) / 0.26);
          const b = clamp((t - quebra - 0.26) / 0.3);
          dy = -17 * (1 - entra(u)) - 4 * Math.exp(-b * 9) * Math.abs(Math.sin(b * 16));
          corda = 1 - clamp((t - quebra) / 0.2);
        }
        estampa = clamp((t - (quebra + 0.3)) / 0.4);
      }
      r.m.setAttribute('transform', `translate(0 ${dy.toFixed(2)})`);
      r.g.style.opacity = entrada;
      const topoC = TOPO0 + dy;
      const y1 = RAIL + 6, y2 = y1 + (topoC - y1) * (i === RUIM ? 1 : 1);
      r.corda.setAttribute('d', corda > 0 ? `M0 ${y1} V${(y1 + (y2 - y1) * corda).toFixed(2)}` : '');
      r.corda.classList.toggle('r3-taut', taut);
      if (r.tique) { r.tique.style.opacity = tique; r.tique.style.transform = `scale(${0.6 + 0.4 * volta(tique, 2)})`; }
      if (r.hach) { r.hach.style.opacity = 0.9 * estampa; r.xis.style.opacity = estampa; r.xis.style.transform = `scale(${0.4 + 0.6 * volta(estampa, 2.2)})`; }
    });
    // what the pictogram says, once the last rope is pulled
    const u = clamp((t - 3.85) / 0.9);
    pct.textContent = site.fmt(F.rq4.unpullablePct * sai(u)) + '%';
    raiz.classList.toggle('r3-on-oito', t >= 3.8);
    raiz.classList.toggle('r3-on-selo', t >= 4.1);
  }

  // ---------- part two, repositories and the tombstone ----------
  const poe = (el, txt) => { if (el.textContent !== txt) el.textContent = txt; };
  function desenharB(t) {
    aparecer('b', t);
    barras.forEach((b, j) => {
      const u = clamp((t - (0.2 + j * 0.17)) / 0.9);
      b.style.setProperty('--w', (REPOS[j].w * sai(u)).toFixed(2) + '%');
      rfs[j].style.opacity = clamp((u - 0.4) / 0.4);
    });
    tumbaL.forEach((el, i) => { const u = clamp((t - (0.1 + i * 0.25)) / 0.8); el.style.strokeDashoffset = String(1 - u); el.style.opacity = u > 0 ? 1 : 0; });
    tumbaChao.style.opacity = clamp((t - 0.5) / 0.4);
    lapide.style.setProperty('--ea', String(clamp((t - 0.9) / 0.4)));
    lapide.style.setProperty('--ee', String(volta(clamp((t - 1.2) / 0.4), 2.2)));
    const v = F.rq4.centosPullsB * sai((t - 1.5) / 1.4);
    poe(bi, site.fmt(v, 1));
    lapide.style.setProperty('--pa', String(clamp((t - 1.4) / 0.4)));
    lapide.style.setProperty('--ra', String(clamp((t - 3.0) / 0.5)));
  }
  function unidadePulls() {
    // the label next to the counter, "billion pulls" in the page language
    const base = TXT[lingua].pulls.replace('{n}', '').trim();
    poe(pl, base);
  }

  // ---------- pointer and keyboard ----------
  function apontar(q) {
    const igual = (!q && !quente) || (q && quente && q.tipo === quente.tipo && q.i === quente.i);
    if (igual) return;
    quente = q;
    grupos.forEach((g, i) => g.classList.toggle('r3-quente', !!q && q.tipo === 'x' && q.i === i));
    rbs.forEach((b, j) => b.classList.toggle('r3-quente', !!q && q.tipo === 'r' && q.i === j));
    lapide.classList.toggle('r3-quente', !!q && q.tipo === 't');
    mostrarLeitura();
  }
  const ligar = (el, q) => {
    el.addEventListener('pointerenter', () => apontar(q));
    el.addEventListener('pointerleave', () => apontar(null));
    el.addEventListener('focus', () => apontar(q));
    el.addEventListener('blur', () => apontar(null));
  };
  grupos.forEach((g, i) => ligar(g, { tipo: 'x', i }));
  rbs.forEach((b, j) => ligar(b, { tipo: 'r', i: j }));
  ligar(lapide, { tipo: 't', i: 0 });

  // ---------- clocks ----------
  const reloA = relogio({ alvo: cena, duracao: T_A, quadro: desenharA, limiar: 0.45, reduzido: site.reduzido });
  const reloB = relogio({ alvo: linha2, duracao: T_B, quadro: (t) => { unidadePulls(); desenharB(t); }, limiar: 0.4, reduzido: site.reduzido });
  figura.querySelector('.r3-replay').addEventListener('click', () => { reloA.reiniciar(); reloB.reiniciar(); });
  site.aoTrocarLingua((l) => { lingua = l; textos(); unidadePulls(); desenharA(reloA.T); desenharB(reloB.T); });

  textos();
  unidadePulls();
  desenharA(site.reduzido ? T_A : 0);
  desenharB(site.reduzido ? T_B : 0);
}
