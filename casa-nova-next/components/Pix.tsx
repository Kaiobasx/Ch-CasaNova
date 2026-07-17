'use client';

import { useState } from 'react';
import { EVENTO } from '@/config/evento';
import Revela from './Revela';

export default function Pix() {
  const [copiado, setCopiado] = useState(false);

  const copiar = () => {
    navigator.clipboard.writeText(EVENTO.pixChave).then(() => {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    });
  };

  return (
    <Revela id="pix" className="secao">
      <p className="kicker text-center">Prefere contribuir em dinheiro?</p>
      <h2 className="section-title mb-6 mt-2 text-center">
        Contribua com <em>PIX</em>
      </h2>

      <div className="mx-auto mt-10 max-w-[640px] rounded-2xl border border-linha bg-noite-2 px-8 py-10 text-center">
        <span className="font-etiqueta text-xs font-bold uppercase tracking-[0.35em] text-salvia">
          Chave PIX
        </span>
        <p className="mb-1 mt-3 font-display text-3xl font-medium tracking-wide text-vinho-claro md:text-4xl">
          {EVENTO.pixChave}
        </p>
        <p className="mb-7 text-sm text-champanhe/70">
          {EVENTO.pixNome} · {EVENTO.pixBanco}
        </p>
        <button onClick={copiar} className="btn-cta">
          {copiado ? 'Copiado! ❖' : 'Copiar chave PIX'}
        </button>
      </div>
      <p className="mt-6 text-center font-display italic text-vinho-claro">
        Qualquer valor ajuda — e vira história no nosso apê. Obrigado!
      </p>
    </Revela>
  );
}
