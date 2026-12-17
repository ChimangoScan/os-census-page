// Small helpers shared by the four figure modules (cap-abertura, cap-r1, cap-r2, cap-r3).
// Every figure is a pure function of one clock, T seconds: draw(T) puts everything in its state at that time.
// The clock runs while the figure is on screen and the tab is visible, and with reduced motion it jumps to the end.

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const sai = (t) => 1 - Math.pow(1 - clamp(t), 3);                 // ease out
export const entra = (t) => { t = clamp(t); return t * t; };               // ease in
export const suave = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const volta = (t, s = 1.3) => { t = clamp(t); return 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2); };   // ease out with a small overshoot
export const MENOS = '\u2212';

export function aleatorio(semente) {   // mulberry32, so every visit draws the same figure
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function cores() {
  const e = getComputedStyle(document.documentElement);
  const v = (n, f) => e.getPropertyValue(n).trim() || f;
  return {
    tinta: v('--nanquim', '#12545a'), sepia: v('--sepia', '#3e6b6b'), clara: v('--sepia-clara', '#6f9290'),
    vermelho: v('--vermelho', '#b0262b'), papel: v('--papel', '#f6f5ee'), regua: v('--regua', 'rgba(18,84,90,0.34)'),
    tintaRgb: v('--tinta-rgb', '18, 84, 90'),
  };
}

// A clock for one figure. quadro(T) draws the state at T. It starts when `alvo` is `limiar` visible.
export function relogio({ alvo, duracao, quadro, limiar = 0.35, reduzido }) {
  let T = 0, raf = 0, ultimo = 0, visivel = false, comecou = false, congelado = false;
  const passo = (agora) => {
    raf = 0;
    if (!visivel || document.hidden || congelado) return;
    T += Math.min(0.05, (agora - ultimo) / 1000); ultimo = agora;
    quadro(T);
    if (T < duracao) raf = requestAnimationFrame(passo);
  };
  const acordar = () => {
    if (raf || !visivel || document.hidden || congelado || T >= duracao || reduzido) return;
    ultimo = performance.now(); raf = requestAnimationFrame(passo);
  };
  document.addEventListener('visibilitychange', acordar);
  if (!reduzido) {
    new IntersectionObserver((es) => {
      visivel = es[0].isIntersecting;
      if (visivel && !comecou) { comecou = true; T = 0; }
      acordar();
    }, { threshold: limiar }).observe(alvo);
  }
  const api = {
    get T() { return reduzido ? duracao : T; },
    redesenhar() { quadro(reduzido ? duracao : T); },
    reiniciar() {
      if (reduzido) return;
      congelado = false; T = 0; comecou = true;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      quadro(0); acordar();
    },
    // seek and hold, used by the screenshot checks (figure.__relogio.ir(2.5))
    ir(t) {
      congelado = true; comecou = true; T = t;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      quadro(t);
    },
  };
  alvo.__relogio = api;
  return api;
}

// Text dictionaries: every [data-k] element takes its text from TXT[lingua][key]; {a} {b} are filled from vars.
export function rotular(raiz, dic, vars = {}) {
  for (const el of raiz.querySelectorAll('[data-k]')) {
    const v = dic[el.dataset.k];
    const s = typeof v === 'function' ? v(vars) : (v || '');
    el.innerHTML = String(s).replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
  }
}
