// Result 1, "Twenty distributions, an order of magnitude apart." (RQ1)
// A unit chart. Each row is one distribution and each red square is one critical or high finding in its average
// image, so the longest row is Debian with about 329 and the six rows at the bottom are nearly empty. The rows fill
// at the same speed, so the long ones keep going after the short ones have stopped. Point at a row to read it.
// Numbers come from the paper's RQ1 paragraph (fatos.js, rq1): the nine means it gives, and the six distributions
// it says report "few or none". The paper gives no number for busybox, leap, cirros, clearlinux and sl, so they
// are not drawn.
import { clamp, sai, volta, cores, relogio, rotular } from './cap-util.js';

const TXT = {
  en: {
    alt: 'Fifteen rows of red squares, one square for each critical or high finding in the average image of a distribution. Debian has the longest row, about 329. CentOS follows with about 206, then OracleLinux 190, Photon 174, AmazonLinux 160, RockyLinux 128, Alpine 84, Ubuntu 79 and AlmaLinux 69. Fedora, Arch, ALT, Kali, Mageia and openSUSE Tumbleweed report few or none.',
    head: 'Critical and high findings in the average image',
    unit: 'One square is one finding.',
    few: 'few or none',
    ler: (nome, v) => `${nome}, about ${v} critical and high findings per image.`,
    lerPouco: (nome) => `${nome}, few or none.`,
    extra: { debian: (n, sd) => ` The spread is wide, with a standard deviation of about ${sd} over ${n} images.`, centos: (n) => ` Only ${n} images, so read it as a tendency.` },
    def: 'Critical and high findings vary by an order of magnitude across distributions.',
    fonte: 'Paper, RQ1. CentOS has only 10 images, so small repositories are tendencies, not tight estimates.',
    replay: 'Replay',
  },
  pt: {
    alt: 'Quinze linhas de quadrados vermelhos, um quadrado para cada achado crítico ou alto na imagem média de uma distribuição. O Debian tem a linha mais longa, cerca de 329. O CentOS vem em seguida, com cerca de 206, depois OracleLinux 190, Photon 174, AmazonLinux 160, RockyLinux 128, Alpine 84, Ubuntu 79 e AlmaLinux 69. Fedora, Arch, ALT, Kali, Mageia e openSUSE Tumbleweed têm poucos ou nenhum.',
    head: 'Achados críticos e altos na imagem média',
    unit: 'Cada quadrado é um achado.',
    few: 'poucos ou nenhum',
    ler: (nome, v) => `${nome}, cerca de ${v} achados críticos e altos por imagem.`,
    lerPouco: (nome) => `${nome}, poucos ou nenhum.`,
    extra: { debian: (n, sd) => ` A dispersão é grande, com desvio padrão de cerca de ${sd} em ${n} imagens.`, centos: (n) => ` Só ${n} imagens, então vale como tendência.` },
    def: 'Os achados críticos e altos variam em uma ordem de grandeza entre as distribuições.',
    fonte: 'Artigo, RQ1. O CentOS tem só 10 imagens, então repositórios pequenos são tendências, não estimativas precisas.',
    replay: 'Repetir',
  },
  es: {
    alt: 'Quince filas de cuadrados rojos, un cuadrado por cada hallazgo crítico o alto en la imagen promedio de una distribución. Debian tiene la fila más larga, unos 329. Le sigue CentOS con unos 206, luego OracleLinux 190, Photon 174, AmazonLinux 160, RockyLinux 128, Alpine 84, Ubuntu 79 y AlmaLinux 69. Fedora, Arch, ALT, Kali, Mageia y openSUSE Tumbleweed tienen pocos o ninguno.',
    head: 'Hallazgos críticos y altos en la imagen promedio',
    unit: 'Cada cuadrado es un hallazgo.',
    few: 'pocos o ninguno',
    ler: (nome, v) => `${nome}, unos ${v} hallazgos críticos y altos por imagen.`,
    lerPouco: (nome) => `${nome}, pocos o ninguno.`,
    extra: { debian: (n, sd) => ` La dispersión es grande, con una desviación estándar de unos ${sd} en ${n} imágenes.`, centos: (n) => ` Solo ${n} imágenes, así que vale como tendencia.` },
    def: 'Los hallazgos críticos y altos varían en un orden de magnitud entre distribuciones.',
    fonte: 'Artículo, RQ1. CentOS tiene solo 10 imágenes, así que los repositorios pequeños son tendencias, no estimaciones precisas.',
    replay: 'Repetir',
  },
};

const NOMES = { debian: 'Debian', centos: 'CentOS', oraclelinux: 'OracleLinux', photon: 'Photon', amazonlinux: 'AmazonLinux', rockylinux: 'RockyLinux', alpine: 'Alpine', ubuntu: 'Ubuntu', almalinux: 'AlmaLinux' };
const T_FIM = 3.4, RITMO = 150, ATRASO = 0.05, T0 = 0.35;

export async function iniciar(figura, site) {
  await site.css('cap-r1');
  const F = site.fatos;
  const COR = cores();
  const linhas = [
    ...Object.keys(NOMES).map((k) => ({ k, nome: NOMES[k], v: F.rq1[k] })),
    ...F.rq1.fewOrNone.map((nome) => ({ k: nome.toLowerCase(), nome, v: 0 })),
  ];
  const N_COM = Object.keys(NOMES).length;
  const MAXV = Math.max(...linhas.map((l) => l.v));

  figura.innerHTML = `
  <div class="r1">
    <div class="r1-topo">
      <p class="r1-tit" data-k="head"></p>
      <button type="button" class="r1-replay">${site.icone('rotate-ccw', 15)}<span data-k="replay"></span></button>
    </div>
    <p class="r1-unid"><i class="r1-q" aria-hidden="true"></i><span data-k="unit"></span></p>
    <div class="r1-graf">
      <canvas class="r1-tela" aria-hidden="true"></canvas>
      <div class="r1-eixo" aria-hidden="true"></div>
      <div class="r1-rows">${linhas.map((l, i) => `<button type="button" class="r1-linha${l.v ? '' : ' r1-vazia'}" data-i="${i}"><span class="r1-nome">${l.nome}</span>${l.v ? '<b class="r1-val"></b>' : ''}</button>`).join('')}</div>
      <div class="r1-chave" aria-hidden="true"><i></i><span data-k="few"></span></div>
    </div>
    <p class="r1-leitura" aria-live="polite"></p>
  </div>
  <figcaption data-k="fonte"></figcaption>`;

  const raiz = figura.querySelector('.r1');
  const graf = figura.querySelector('.r1-graf');
  const tela = figura.querySelector('.r1-tela'), ctx = tela.getContext('2d');
  const eixo = figura.querySelector('.r1-eixo');
  const chave = figura.querySelector('.r1-chave');
  const leitura = figura.querySelector('.r1-leitura');
  const botoes = [...figura.querySelectorAll('.r1-linha')];
  const vals = botoes.map((b) => b.querySelector('.r1-val'));

  let lingua = site.lingua, quente = -1;
  const medidor = document.createElement('canvas');
  // layout, in CSS pixels, set by medir()
  let W = 0, H = 0, dpr = 1, LW = 140, x0 = 150, rh = 30, AH = 22, GG = 12, p = 6, c = 4.6, k = 4, yOff = 0;
  const topo = (i) => AH + i * rh + (i >= N_COM ? GG : 0);

  // ---------- text ----------
  const ler = (i) => {
    const l = linhas[i], t = TXT[lingua];
    if (!l.v) return t.lerPouco(l.nome);
    let s = t.ler(l.nome, site.fmt(l.v));
    if (l.k === 'debian') s += t.extra.debian(site.fmt(F.rq1.debianN), site.fmt(F.rq1.debianSD));
    if (l.k === 'centos') s += t.extra.centos(site.fmt(F.rq1.centosN));
    return s;
  };
  function mostrarLeitura() {
    leitura.textContent = quente >= 0 ? ler(quente) : TXT[lingua].def;
    leitura.classList.toggle('r1-viva', quente >= 0);
  }
  function textos() {
    rotular(figura, TXT[lingua]);
    botoes.forEach((b, i) => b.setAttribute('aria-label', ler(i)));
    figura.setAttribute('role', 'group');
    figura.setAttribute('aria-label', TXT[lingua].alt);
    figura.querySelector('.r1-replay').setAttribute('aria-label', TXT[lingua].replay);
    mostrarLeitura();
  }

  // ---------- layout ----------
  function medir() {
    const r = graf.getBoundingClientRect();
    if (r.width < 200) return;
    W = Math.round(r.width); dpr = Math.min(2, window.devicePixelRatio || 1);
    const estreito = W < 520;
    // the label column is as wide as the longest name in the font in use, so no name wraps on a wide screen
    const mc = medidor.getContext('2d');
    const es = getComputedStyle(botoes[0].querySelector('.r1-nome'));
    mc.font = `${es.fontStyle} ${es.fontWeight} ${es.fontSize} ${es.fontFamily}`;
    const maior = Math.max(...linhas.map((l) => mc.measureText(l.nome).width));
    LW = clamp(Math.ceil(maior) + 16, estreito ? 88 : 110, W * (estreito ? 0.3 : 0.28));
    rh = estreito ? 33 : (W > 760 ? 30 : 31);
    x0 = LW + 8;
    const livre = W - x0 - 52;
    // the biggest square pitch at which the longest row still fits
    p = 2.5;
    for (let q = 10; q >= 2.5; q -= 0.5) {
      const kk = Math.max(1, Math.floor((rh - 4) / q));
      if (Math.ceil(MAXV / kk) * q <= livre) { p = q; break; }
    }
    k = Math.max(1, Math.floor((rh - 4) / p));
    c = Math.max(1.6, p - (p >= 6 ? 1.5 : 1));
    yOff = (rh - k * p) / 2;
    H = Math.round(topo(linhas.length) + 4);
    graf.style.height = H + 'px';
    tela.width = Math.round(W * dpr); tela.height = Math.round(H * dpr);
    botoes.forEach((b, i) => { b.style.top = topo(i) + 'px'; b.style.height = rh + 'px'; b.style.setProperty('--lw', LW + 'px'); });
    // the axis
    eixo.innerHTML = [0, 100, 200, 300].map((v) => `<span style="left:${(x0 + v / k * p).toFixed(1)}px">${site.fmt(v)}</span>`).join('');
    chave.style.left = (x0 + 14) + 'px'; chave.style.top = (topo(N_COM) + 3) + 'px'; chave.style.height = (linhas.length - N_COM) * rh - 6 + 'px';
    desenhar(relo.T);
  }

  // ---------- drawing ----------
  const poe = (el, txt) => { if (el && el.textContent !== txt) el.textContent = txt; };
  function desenhar(t) {
    raiz.style.opacity = String(sai(t / 0.4));       // the figure fades in as the clock starts, never an empty box on screen
    if (!W) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    // grid lines at 100, 200, 300 and the zero line
    ctx.lineWidth = 1; ctx.strokeStyle = COR.regua;
    ctx.setLineDash([2, 4]);
    for (const v of [100, 200, 300]) {
      const x = Math.round(x0 + v / k * p) + 0.5;
      ctx.beginPath(); ctx.moveTo(x, AH - 4); ctx.lineTo(x, H - 2); ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.strokeStyle = COR.tinta; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(x0 - 3.5, AH - 4); ctx.lineTo(x0 - 3.5, H - 2); ctx.stroke();
    // the rows
    ctx.fillStyle = COR.vermelho;
    linhas.forEach((l, i) => {
      const dim = quente >= 0 && quente !== i;
      // baseline
      ctx.globalAlpha = dim ? 0.35 : 1;
      ctx.strokeStyle = COR.regua; ctx.lineWidth = 1; ctx.setLineDash([1, 3]);
      const yb = Math.round(topo(i) + rh - 1) + 0.5;
      ctx.beginPath(); ctx.moveTo(x0, yb); ctx.lineTo(W - 4, yb); ctx.stroke(); ctx.setLineDash([]);
      let n = 0;
      if (l.v) {
        const ti = T0 + i * ATRASO;
        const feitos = clamp((t - ti) * RITMO, 0, l.v);
        n = Math.floor(feitos);
        const y0 = topo(i) + yOff;
        for (let s = 0; s < n; s++) {
          const u = clamp((t - ti - s / RITMO) / 0.2);
          const e = s > n - 14 && n < l.v ? volta(u) : 1;
          const w = c * e, d = (c - w) / 2;
          ctx.fillRect(x0 + Math.floor(s / k) * p + d, y0 + (s % k) * p + d, w, w);
        }
        n = Math.floor(feitos);
      }
      ctx.globalAlpha = 1;
      // the number rides at the end of the bar
      if (vals[i]) {
        const fim = x0 + Math.ceil(n / k) * p + 7;
        vals[i].style.transform = `translate(${fim.toFixed(1)}px, 0)`;
        poe(vals[i], n > 0 ? site.fmt(n) : '');
        vals[i].style.opacity = n > 0 ? 1 : 0;
      }
    });
    raiz.classList.toggle('r1-on-chave', t >= 1.3);
  }

  // ---------- pointer and keyboard ----------
  function apontar(i) {
    if (quente === i) return;
    quente = i;
    botoes.forEach((b, j) => b.classList.toggle('r1-quente', j === i));
    mostrarLeitura();
    desenhar(relo.T);
  }
  botoes.forEach((b, i) => {
    b.addEventListener('pointerenter', () => apontar(i));
    b.addEventListener('pointerleave', () => apontar(-1));
    b.addEventListener('focus', () => apontar(i));
    b.addEventListener('blur', () => apontar(-1));
  });

  const relo = relogio({ alvo: graf, duracao: T_FIM, quadro: desenhar, limiar: 0.3, reduzido: site.reduzido });
  figura.querySelector('.r1-replay').addEventListener('click', () => relo.reiniciar());
  new ResizeObserver(medir).observe(graf);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir);
  site.aoTrocarLingua((l) => { lingua = l; textos(); medir(); });
  textos();
  medir();
  desenhar(site.reduzido ? T_FIM : 0);
}
