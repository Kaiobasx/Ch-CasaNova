'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

// ============================================================
// Tour360 — tour virtual navegável, estilo carrossel
// A imagem principal nunca é cortada (object-fit:contain); o
// espaço sobrando é preenchido por uma cópia da mesma imagem em
// cover + blur + escurecida, dando um efeito "ambiente" atrás.
// Navegação por setas fixas nos extremos da tela (como um
// carrossel), sempre na mesma posição em todas as cenas.
// Hotspots de presente: marcadores sobre itens da imagem que
// abrem um modal com o presente correspondente (Amazon, Shopee
// e reserva via WhatsApp).
// ============================================================

// Item presenteável ancorado na imagem (x, y em % da imagem,
// usando a geometria do contain). presenteId liga ao item em
// data/presentes.ts.
export type Hotspot = {
  presenteId: string;
  x: number;
  y: number;
};

// Estrutura mínima de um presente que o tour precisa exibir —
// compatível com o tipo Presente de data/presentes.ts.
export type PresenteTour = {
  id: string;
  nome: string;
  descricao: string;
  imagem: string;
  amazon: string;
  shopee: string;
};

export type Cena = {
  id: string;
  nome: string;
  imagem: string;
  mx?: number;
  my?: number;
  largura?: number;
  altura?: number;
  hotspots?: Hotspot[];
};

type Direcao = 'next' | 'prev';

type Layer = {
  key: number;
  cena: Cena;
  fase: 'enter' | 'active' | 'leave';
  intro?: boolean;
  dir?: Direcao;
};

type Props = {
  cenas: Cena[];
  inicial?: string;
  basePath?: string;
  titulo?: string;
  subtitulo?: string;
  planta?: string | null;
  altura?: string;
  presentes?: PresenteTour[];
  whatsapp?: string; // número p/ reserva via WhatsApp (só dígitos, com DDI)
  onChange?: (id: string) => void;
};

const DUR = 1150; // duração da transição (ms)
const AMP_BG = 0.02; // parallax do fundo: até 2% da caixa
const AMP_FG = 0.005; // parallax da imagem principal: até 0,5%
const IMG_W = 1200; // dimensões naturais dos renders
const IMG_H = 1200;

// Retângulo da imagem desenhada com object-fit:contain
function containRect(cw: number, ch: number, iw: number, ih: number) {
  const s = Math.min(cw / iw, ch / ih);
  const dw = iw * s;
  const dh = ih * s;
  return { ox: (cw - dw) / 2, oy: (ch - dh) / 2, dw, dh };
}

const IconeSeta = ({ dir = 0 }: { dir?: number }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" style={{ transform: `rotate(${dir}deg)`, display: 'block' }} aria-hidden="true">
    <path d="M6 15 L12 9 L18 15" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconePlanta = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" style={{ display: 'block' }} aria-hidden="true">
    <path d="M4 4 H20 V20 H4 Z M4 12 H12 M12 12 V20 M12 8 H20" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);

const IconePresente = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" style={{ display: 'block' }} aria-hidden="true">
    <path
      d="M4 10 H20 V20 H4 Z M3 7 H21 V10 H3 Z M12 7 V20 M12 7 C9 7 7 5.8 7 4.4 C7 3.2 8 2.6 9 2.9 C10.6 3.3 12 5.5 12 7 Z M12 7 C15 7 17 5.8 17 4.4 C17 3.2 16 2.6 15 2.9 C13.4 3.3 12 5.5 12 7 Z"
      fill="none"
      stroke="#fff"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Tour360({
  cenas,
  inicial,
  basePath = '/tour/',
  titulo = 'Tour Virtual',
  subtitulo = 'Conheça o apê',
  planta = 'planta.png',
  altura = '100vh',
  presentes = [],
  whatsapp,
  onChange,
}: Props) {
  const keyRef = useRef(1);
  const [layers, setLayers] = useState<Layer[]>(() => [
    {
      key: 0,
      cena: cenas.find((c) => c.id === inicial) || cenas[0],
      fase: 'enter',
      intro: true,
    },
  ]);
  const [busy, setBusy] = useState(false);
  const [mapaAberto, setMapaAberto] = useState(true);
  const [presenteAberto, setPresenteAberto] = useState<PresenteTour | null>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const rootRef = useRef<HTMLDivElement | null>(null);
  const bgRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const fgRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const alvo = useRef({ x: 0, y: 0 });
  const suave = useRef({ x: 0, y: 0 });
  const amp = useRef({ bgX: 0, bgY: 0, fgX: 0, fgY: 0 });
  const motionReduced = useRef(false);
  const toque = useRef({ x: 0, y: 0, ativo: false });

  const atual = layers[layers.length - 1].cena;
  const idxAtual = cenas.findIndex((c) => c.id === atual.id);
  const cenaAnterior = cenas[(idxAtual - 1 + cenas.length) % cenas.length];
  const cenaProxima = cenas[(idxAtual + 1) % cenas.length];

  // ---- mede o container ---------------------------------------------------
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const medir = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // ---- amplitude do parallax = % fixa da caixa (fundo mais, imagem menos) --
  useEffect(() => {
    amp.current = {
      bgX: box.w * AMP_BG,
      bgY: box.h * AMP_BG,
      fgX: box.w * AMP_FG,
      fgY: box.h * AMP_FG,
    };
  }, [box]);

  // ---- respeita prefers-reduced-motion -------------------------------------
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const atualizar = () => {
      motionReduced.current = mq.matches;
    };
    atualizar();
    mq.addEventListener('change', atualizar);
    return () => mq.removeEventListener('change', atualizar);
  }, []);

  // ---- minimapa some por padrão em telas pequenas --------------------------
  useEffect(() => {
    if (window.innerWidth < 640) setMapaAberto(false);
  }, []);

  // ---- pré-carrega as cenas: vizinhas da atual primeiro --------------------
  useEffect(() => {
    if (idxAtual < 0) return;
    const prox = cenas[(idxAtual + 1) % cenas.length];
    const ant = cenas[(idxAtual - 1 + cenas.length) % cenas.length];
    const resto = cenas.filter((c) => c.id !== atual.id && c.id !== prox.id && c.id !== ant.id);
    [prox, ant, ...resto].forEach((c) => {
      const img = new Image();
      img.src = basePath + c.imagem;
    });
  }, [atual, idxAtual, cenas, basePath]);

  // ---- dispara a transição de entrada (enter -> active) -------------------
  useEffect(() => {
    if (!layers.some((l) => l.fase === 'enter')) return;
    let r2: number | undefined;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => {
        setLayers((ls) => ls.map((l) => (l.fase === 'enter' ? { ...l, fase: 'active' } : l)));
      });
    });
    return () => {
      cancelAnimationFrame(r1);
      if (r2) cancelAnimationFrame(r2);
    };
  }, [layers]);

  // ---- parallax (rAF + interpolação, sem re-render) ------------------------
  useEffect(() => {
    let vivo = true;
    let raf: number;
    const tick = () => {
      if (!vivo) return;
      if (!motionReduced.current) {
        suave.current.x += (alvo.current.x - suave.current.x) * 0.06;
        suave.current.y += (alvo.current.y - suave.current.y) * 0.06;
      }
      const { x, y } = suave.current;
      const tBg = `translate3d(${(-x * amp.current.bgX).toFixed(2)}px, ${(-y * amp.current.bgY).toFixed(2)}px, 0)`;
      const tFg = `translate3d(${(-x * amp.current.fgX).toFixed(2)}px, ${(-y * amp.current.fgY).toFixed(2)}px, 0)`;
      Object.values(bgRefs.current).forEach((el) => {
        if (el) el.style.transform = tBg;
      });
      Object.values(fgRefs.current).forEach((el) => {
        if (el) el.style.transform = tFg;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      vivo = false;
      cancelAnimationFrame(raf);
    };
  }, []);

  const aoMover = (e: React.MouseEvent | React.TouchEvent) => {
    const el = rootRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = 'touches' in e ? e.touches[0] : e;
    if (!p) return;
    const nx = ((p.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((p.clientY - r.top) / r.height) * 2 - 1;
    alvo.current = { x: nx, y: ny };
  };

  // ---- navegação ------------------------------------------------------------
  const navegar = useCallback(
    (paraId: string, dirForcada?: Direcao) => {
      if (busy || paraId === atual.id) return;
      setPresenteAberto(null);
      const destino = cenas.find((c) => c.id === paraId);
      if (!destino) return;
      let dir = dirForcada;
      if (!dir) {
        const i = cenas.findIndex((c) => c.id === atual.id);
        const j = cenas.findIndex((c) => c.id === paraId);
        const distIda = (j - i + cenas.length) % cenas.length;
        dir = distIda <= cenas.length / 2 ? 'next' : 'prev';
      }
      setBusy(true);
      setLayers((ls) => {
        const topo = ls[ls.length - 1];
        return [
          ...ls.slice(0, -1),
          { ...topo, fase: 'leave', dir },
          { key: keyRef.current++, cena: destino, fase: 'enter', dir },
        ];
      });
      if (onChange) onChange(paraId);
      setTimeout(() => {
        setLayers((ls) => ls.filter((l) => l.fase !== 'leave'));
        setBusy(false);
      }, DUR + 120);
    },
    [busy, atual, cenas, onChange]
  );

  const irProxima = useCallback(() => {
    const i = cenas.findIndex((c) => c.id === atual.id);
    navegar(cenas[(i + 1) % cenas.length].id, 'next');
  }, [cenas, atual, navegar]);

  const irAnterior = useCallback(() => {
    const i = cenas.findIndex((c) => c.id === atual.id);
    navegar(cenas[(i - 1 + cenas.length) % cenas.length].id, 'prev');
  }, [cenas, atual, navegar]);

  // ---- teclado (← → e Esc p/ fechar o modal) ---------------------------------
  useEffect(() => {
    const kd = (e: KeyboardEvent) => {
      if (presenteAberto) {
        if (e.key === 'Escape') setPresenteAberto(null);
        return;
      }
      if (e.key === 'ArrowRight') irProxima();
      if (e.key === 'ArrowLeft') irAnterior();
    };
    window.addEventListener('keydown', kd);
    return () => window.removeEventListener('keydown', kd);
  }, [irProxima, irAnterior, presenteAberto]);

  // ---- hotspots de presente ancorados na imagem (geometria do contain) -------
  const posHotspot = (h: Hotspot, cena: Cena) => {
    if (!box.w || !box.h) return null;
    const { ox, oy, dw, dh } = containRect(box.w, box.h, cena.largura || IMG_W, cena.altura || IMG_H);
    return { left: ox + (h.x / 100) * dw, top: oy + (h.y / 100) * dh };
  };

  const presentePorId = (id: string) => presentes.find((p) => p.id === id) || null;

  const linkWhatsApp = (p: PresenteTour) =>
    whatsapp
      ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(
          `Oi! Quero presentear vocês com "${p.nome}" do chá de casa nova 🎁`
        )}`
      : null;

  // ---- swipe horizontal (mobile) ---------------------------------------------
  const aoTocarInicio = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    toque.current = { x: t.clientX, y: t.clientY, ativo: true };
    aoMover(e);
  };
  const aoTocarFim = (e: React.TouchEvent) => {
    if (!toque.current.ativo) return;
    toque.current.ativo = false;
    const t = e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - toque.current.x;
    const dy = t.clientY - toque.current.y;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) irProxima();
      else irAnterior();
    }
  };

  return (
    <div
      ref={rootRef}
      className="t360-root"
      style={{ height: altura }}
      onMouseMove={aoMover}
      onTouchStart={aoTocarInicio}
      onTouchMove={aoMover}
      onTouchEnd={aoTocarFim}
      role="application"
      aria-label={`${titulo} — ${subtitulo}`}
    >
      <style>{CSS_T360}</style>

      {layers.map((l, idx) => {
        const topo = idx === layers.length - 1;
        const mostraHs = topo && !busy && l.fase === 'active';
        const cls = ['t360-zoom', `f-${l.fase}`, l.dir ? `dir-${l.dir}` : '', l.intro ? 'intro' : '']
          .filter(Boolean)
          .join(' ');
        return (
          <div key={l.key} className="t360-layer">
            <div className={cls}>
              <div
                className="t360-par-bg"
                ref={(el) => {
                  if (el) bgRefs.current[l.key] = el;
                  else delete bgRefs.current[l.key];
                }}
              >
                <div className="t360-bg" style={{ backgroundImage: `url(${basePath + l.cena.imagem})` }} />
              </div>
              <div
                className="t360-par-fg"
                ref={(el) => {
                  if (el) fgRefs.current[l.key] = el;
                  else delete fgRefs.current[l.key];
                }}
              >
                <img className="t360-img" src={basePath + l.cena.imagem} alt={l.cena.nome} draggable={false} />
                {mostraHs && (
                  <div className="t360-hs-wrap">
                    {(l.cena.hotspots || []).map((h) => {
                      const p = presentePorId(h.presenteId);
                      const pos = posHotspot(h, l.cena);
                      if (!p || !pos) return null;
                      return (
                        <button
                          key={h.presenteId}
                          type="button"
                          className="t360-hs"
                          style={pos}
                          aria-label={`Presentear: ${p.nome}`}
                          aria-haspopup="dialog"
                          onClick={() => setPresenteAberto(p)}
                        >
                          <span className="t360-hs-c">
                            <IconePresente />
                          </span>
                          <span className="t360-hs-l">{p.nome}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}

      <div className="t360-vig" />
      <div className="t360-scrim" />

      <div className="t360-brand">
        <strong>{titulo}</strong>
        <span>{subtitulo}</span>
      </div>

      <button
        type="button"
        className="t360-arrow t360-arrow-prev"
        onClick={irAnterior}
        aria-label={`Ambiente anterior: ${cenaAnterior.nome}`}
      >
        <span className="t360-arrow-c">
          <IconeSeta dir={-90} />
        </span>
        <span className="t360-arrow-l">{cenaAnterior.nome}</span>
      </button>
      <button
        type="button"
        className="t360-arrow t360-arrow-next"
        onClick={irProxima}
        aria-label={`Próximo ambiente: ${cenaProxima.nome}`}
      >
        <span className="t360-arrow-c">
          <IconeSeta dir={90} />
        </span>
        <span className="t360-arrow-l">{cenaProxima.nome}</span>
      </button>

      {planta &&
        (mapaAberto ? (
          <div className="t360-map">
            <img src={basePath + planta} alt="Planta do apartamento" draggable={false} />
            {atual.mx != null && <span className="t360-dot" style={{ left: `${atual.mx}%`, top: `${atual.my}%` }} />}
            <button className="t360-mapx" onClick={() => setMapaAberto(false)} aria-label="Ocultar planta">
              ×
            </button>
          </div>
        ) : (
          <button className="t360-mapbtn" onClick={() => setMapaAberto(true)} aria-label="Mostrar planta">
            <IconePlanta />
          </button>
        ))}

      <div className="t360-bottom">
        <div className="t360-nome" key={atual.id}>
          {atual.nome}
        </div>
        <div className="t360-pills">
          {cenas.map((c) => (
            <button
              key={c.id}
              className={`t360-pill${c.id === atual.id ? ' ativa' : ''}`}
              onClick={() => navegar(c.id)}
            >
              {c.nome}
            </button>
          ))}
        </div>
      </div>

      {presenteAberto && (
        <div className="t360-modal-bg" onClick={() => setPresenteAberto(null)}>
          <div
            className="t360-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Presente: ${presenteAberto.nome}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="t360-modal-x" onClick={() => setPresenteAberto(null)} aria-label="Fechar">
              ×
            </button>
            <div className="t360-modal-img">
              <img src={presenteAberto.imagem} alt={presenteAberto.nome} draggable={false} />
            </div>
            <div className="t360-modal-info">
              <span className="t360-modal-kicker">🎁 Presentear</span>
              <h3 className="t360-modal-titulo">{presenteAberto.nome}</h3>
              <p className="t360-modal-desc">{presenteAberto.descricao}</p>
              <div className="t360-modal-acoes">
                <a href={presenteAberto.amazon} target="_blank" rel="noopener noreferrer" className="t360-modal-btn amazon">
                  Amazon
                </a>
                <a href={presenteAberto.shopee} target="_blank" rel="noopener noreferrer" className="t360-modal-btn shopee">
                  Shopee
                </a>
              </div>
              {linkWhatsApp(presenteAberto) && (
                <a
                  href={linkWhatsApp(presenteAberto)!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t360-modal-btn zap"
                >
                  Quero dar esse! Avisar no WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const CSS_T360 = `
.t360-root{position:relative;overflow:hidden;background:#0f0d0b;user-select:none;-webkit-user-select:none;font-family:'Segoe UI',system-ui,-apple-system,sans-serif;touch-action:pan-y;}
.t360-layer{position:absolute;inset:0;overflow:hidden;}
.t360-zoom{position:absolute;inset:0;transform-origin:50% 50%;}
.t360-zoom.f-enter,.t360-zoom.f-leave{will-change:transform,opacity,filter;}
.t360-par-bg{position:absolute;inset:-8%;will-change:transform;}
.t360-bg{position:absolute;inset:0;background-size:cover;background-position:center;filter:blur(30px) brightness(.5);}
.t360-par-fg{position:absolute;inset:0;will-change:transform;}
.t360-img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:center;pointer-events:none;}
.t360-zoom.f-enter{opacity:0;transform:scale(1.14);filter:blur(14px) brightness(1.14);}
.t360-zoom.f-enter.dir-next{transform:translate3d(9%,0,0) scale(1.14);}
.t360-zoom.f-enter.dir-prev{transform:translate3d(-9%,0,0) scale(1.14);}
.t360-zoom.f-enter.intro{transform:scale(1.16);filter:blur(8px) brightness(1.06);}
.t360-zoom.f-active{opacity:1;transform:translate3d(0,0,0) scale(1);filter:blur(0) brightness(1);
  transition:opacity .95s cubic-bezier(.4,.1,.2,1),transform 1.15s cubic-bezier(.33,.08,.18,1),filter .9s ease-out;}
.t360-zoom.f-active.intro{transition-duration:1.4s,1.6s,1.3s;}
.t360-zoom.f-leave{opacity:0;transform:scale(1.5);filter:blur(12px) brightness(1.12);
  transition:opacity .88s cubic-bezier(.55,.06,.3,.9),transform 1.15s cubic-bezier(.45,.05,.2,.95),filter .9s ease-in;}
.t360-zoom.f-leave.dir-next{transform:translate3d(-13%,0,0) scale(1.5);}
.t360-zoom.f-leave.dir-prev{transform:translate3d(13%,0,0) scale(1.5);}
@media (prefers-reduced-motion:reduce){
  .t360-zoom.f-enter,.t360-zoom.f-enter.dir-next,.t360-zoom.f-enter.dir-prev,.t360-zoom.f-enter.intro{opacity:0;transform:none;filter:none;}
  .t360-zoom.f-active,.t360-zoom.f-active.intro{opacity:1;transform:none;filter:none;transition:opacity .4s linear;}
  .t360-zoom.f-leave,.t360-zoom.f-leave.dir-next,.t360-zoom.f-leave.dir-prev{opacity:0;transform:none;filter:none;transition:opacity .4s linear;}
}
.t360-hs-wrap{position:absolute;inset:0;pointer-events:none;}
.t360-hs{position:absolute;transform:translate(-50%,-50%);pointer-events:auto;cursor:pointer;background:none;border:none;padding:10px;opacity:0;animation:t360in .55s ease .4s forwards;}
@keyframes t360in{to{opacity:1}}
.t360-hs-c{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;position:relative;
  background:rgba(110,36,51,.85);border:1.5px solid rgba(255,255,255,.9);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);
  box-shadow:0 3px 18px rgba(0,0,0,.4);transition:transform .3s,background .3s;}
.t360-hs:hover .t360-hs-c{transform:scale(1.16);background:rgba(110,36,51,1);}
.t360-hs-c::before{content:'';position:absolute;inset:-1.5px;border-radius:50%;border:1.5px solid rgba(255,255,255,.75);animation:t360pulse 2.6s ease-out infinite;}
.t360-hs-l{position:absolute;top:calc(100% + 2px);left:50%;transform:translateX(-50%);white-space:nowrap;
  background:rgba(12,11,10,.6);color:#fff;padding:4px 11px;border-radius:999px;font-size:12px;letter-spacing:.4px;
  opacity:0;transition:opacity .3s;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);pointer-events:none;}
.t360-hs:hover .t360-hs-l{opacity:1;}
.t360-modal-bg{position:absolute;inset:0;z-index:60;background:rgba(10,9,8,.6);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);
  display:flex;align-items:center;justify-content:center;padding:20px;animation:t360in .25s ease forwards;opacity:0;}
.t360-modal{position:relative;display:flex;gap:0;width:min(620px,100%);max-height:100%;overflow:auto;border-radius:14px;
  background:#202332;border:1px solid rgba(245,243,238,.28);box-shadow:0 18px 60px rgba(0,0,0,.6);animation:t360modal .35s cubic-bezier(.2,.7,.3,1.1) forwards;}
@keyframes t360modal{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}
.t360-modal-x{position:absolute;top:8px;right:8px;width:30px;height:30px;border-radius:50%;border:1px solid rgba(245,243,238,.45);cursor:pointer;
  background:#202332;color:#EFECE3;font-size:18px;line-height:1;display:flex;align-items:center;justify-content:center;z-index:2;}
.t360-modal-img{flex:0 0 42%;display:flex;align-items:center;justify-content:center;background:#F7F2E9;border-right:1px solid rgba(245,243,238,.22);padding:18px;}
.t360-modal-img img{max-width:100%;max-height:220px;object-fit:contain;}
.t360-modal-info{flex:1;padding:22px 22px 20px;display:flex;flex-direction:column;gap:8px;color:#EFECE3;}
.t360-modal-kicker{font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#A63A4E;}
.t360-modal-titulo{font-family:Georgia,'Times New Roman',serif;font-size:21px;line-height:1.2;margin:0;color:#F8F6F0;font-weight:500;}
.t360-modal-desc{font-size:13.5px;line-height:1.5;margin:0 0 6px;opacity:.8;}
.t360-modal-acoes{display:flex;gap:8px;}
.t360-modal-btn{flex:1;display:flex;align-items:center;justify-content:center;padding:10px 8px;border-radius:999px;border:1px solid rgba(245,243,238,.3);
  font-size:11.5px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;text-decoration:none;text-align:center;
  transition:transform .15s,border-color .15s;color:#F8F6F0;}
.t360-modal-btn:hover{transform:translateY(-2px);border-color:rgba(245,243,238,.6);}
.t360-modal-btn.amazon{background:#2F3B5F;}
.t360-modal-btn.shopee{background:#6E2433;}
.t360-modal-btn.zap{background:#1d7a44;flex:none;}
@media (max-width:520px){
  .t360-modal{flex-direction:column;}
  .t360-modal-img{flex:none;border-right:none;border-bottom:1px solid rgba(245,243,238,.22);}
  .t360-modal-img img{max-height:150px;}
}
@media (prefers-reduced-motion:reduce){
  .t360-modal{animation-duration:.01s;}
  .t360-hs-c::before{animation:none;}
}
.t360-vig{position:absolute;inset:0;pointer-events:none;z-index:10;box-shadow:inset 0 0 190px rgba(0,0,0,.36);}
.t360-scrim{position:absolute;left:0;right:0;bottom:0;height:190px;pointer-events:none;z-index:11;background:linear-gradient(to top,rgba(8,7,6,.62),rgba(8,7,6,0));}
.t360-brand{position:absolute;top:22px;left:26px;z-index:30;color:#fff;display:flex;flex-direction:column;gap:3px;text-shadow:0 1px 14px rgba(0,0,0,.45);}
.t360-brand strong{font-size:13px;letter-spacing:3.5px;text-transform:uppercase;font-weight:600;}
.t360-brand span{font-size:10.5px;letter-spacing:2.5px;text-transform:uppercase;opacity:.72;}
.t360-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:25;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:8px;background:none;border:none;padding:6px;cursor:pointer;min-width:44px;min-height:44px;}
.t360-arrow-prev{left:10px;}
.t360-arrow-next{right:10px;}
.t360-arrow-c{width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;
  background:rgba(15,14,12,.32);border:1.5px solid rgba(255,255,255,.8);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
  box-shadow:0 4px 22px rgba(0,0,0,.35);transition:background .25s,transform .25s;}
.t360-arrow:hover .t360-arrow-c{background:rgba(255,255,255,.22);transform:scale(1.08);}
.t360-arrow-l{max-width:120px;text-align:center;color:#fff;font-size:11.5px;letter-spacing:.4px;background:rgba(12,11,10,.55);
  padding:4px 10px;border-radius:999px;opacity:0;transition:opacity .3s;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.t360-arrow:hover .t360-arrow-l{opacity:1;}
@media (hover:none){.t360-arrow-l{opacity:1;}}
.t360-map{position:absolute;top:18px;right:18px;z-index:30;width:172px;border-radius:12px;overflow:hidden;background:#efe7db;
  box-shadow:0 6px 30px rgba(0,0,0,.42);animation:t360in .4s ease forwards;opacity:0;}
.t360-map img{width:100%;display:block;}
.t360-dot{position:absolute;width:13px;height:13px;border-radius:50%;background:#6E2433;border:2.5px solid #fff;
  transform:translate(-50%,-50%);box-shadow:0 1px 6px rgba(0,0,0,.4);
  transition:left .9s cubic-bezier(.5,.05,.2,1),top .9s cubic-bezier(.5,.05,.2,1);}
.t360-dot::after{content:'';position:absolute;inset:-3px;border-radius:50%;border:2px solid #6E2433;animation:t360pulse 2.2s ease-out infinite;}
@keyframes t360pulse{0%{transform:scale(1);opacity:.75}70%{transform:scale(1.8);opacity:0}100%{transform:scale(1.8);opacity:0}}
.t360-mapx{position:absolute;top:4px;right:4px;width:24px;height:24px;border-radius:50%;border:none;cursor:pointer;
  background:rgba(30,26,22,.55);color:#fff;font-size:15px;line-height:1;display:flex;align-items:center;justify-content:center;}
.t360-mapbtn{position:absolute;top:18px;right:18px;z-index:30;width:46px;height:46px;border-radius:50%;cursor:pointer;
  background:rgba(15,14,12,.35);border:1.5px solid rgba(255,255,255,.8);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
  display:flex;align-items:center;justify-content:center;transition:background .3s;}
.t360-mapbtn:hover{background:rgba(255,255,255,.22);}
.t360-bottom{position:absolute;left:0;right:0;bottom:0;z-index:30;display:flex;flex-direction:column;align-items:center;gap:13px;padding:0 16px 20px;pointer-events:none;}
.t360-nome{color:#fff;font-family:Georgia,'Times New Roman',serif;font-size:clamp(22px,3.4vw,31px);letter-spacing:1.5px;
  text-shadow:0 2px 20px rgba(0,0,0,.6);animation:t360nome .85s cubic-bezier(.2,.6,.2,1);}
@keyframes t360nome{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
.t360-pills{display:flex;gap:8px;pointer-events:auto;flex-wrap:wrap;justify-content:center;}
.t360-pill{padding:8px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:rgba(15,14,12,.35);
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:rgba(255,255,255,.92);font-size:13px;letter-spacing:.5px;
  cursor:pointer;transition:background .25s,color .25s,border-color .25s;font-family:inherit;}
.t360-pill:hover{background:rgba(255,255,255,.18);}
.t360-pill.ativa{background:#f3ede4;color:#2b241c;border-color:#f3ede4;font-weight:600;}
@media (max-width:640px){
  .t360-map{width:128px;}
  .t360-brand{left:18px;top:16px;}
  .t360-pill{padding:7px 12px;font-size:12px;}
  .t360-arrow-c{width:46px;height:46px;}
  .t360-arrow-l{max-width:74px;font-size:10.5px;padding:3px 8px;}
  .t360-arrow-prev{left:6px;}
  .t360-arrow-next{right:6px;}
}
`;
