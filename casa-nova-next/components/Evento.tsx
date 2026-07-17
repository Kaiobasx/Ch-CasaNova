'use client';

import { useEffect, useState } from 'react';
import { EVENTO } from '@/config/evento';
import Revela from './Revela';

type Restante = { d: number; h: number; m: number; s: number } | 'acabou' | null;

function Cartao({
  etiqueta,
  valor,
  obs,
}: {
  etiqueta: string;
  valor: string | null;
  obs: string;
}) {
  return (
    <div className="rounded-lg border border-linha bg-noite-2 px-6 pb-6 pt-5">
      <span className="font-etiqueta text-[0.7rem] font-bold uppercase tracking-[0.28em] text-salvia">
        {etiqueta}
      </span>
      <p className="mt-2 font-display text-2xl font-medium text-champanhe-claro">{valor ?? 'Em breve'}</p>
      {!valor && <small className="mt-1 block text-sm italic text-vinho-claro">{obs}</small>}
    </div>
  );
}

export default function Evento() {
  const [restante, setRestante] = useState<Restante>(null);

  useEffect(() => {
    if (!EVENTO.data) return;
    const alvo = new Date(EVENTO.data).getTime();
    if (isNaN(alvo)) return;

    const calcular = () => {
      const diff = alvo - Date.now();
      if (diff <= 0) {
        setRestante('acabou');
        return false;
      }
      setRestante({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
      return true;
    };

    if (!calcular()) return;
    const timer = setInterval(() => {
      if (!calcular()) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Revela id="evento" className="secao">
      <p className="kicker">Anota na agenda</p>
      <h2 className="section-title mb-6 mt-2">
        O <em>evento</em>
      </h2>
      <p className="max-w-[60ch]">
        Assim que fecharmos os detalhes, tudo estará confirmado aqui. Enquanto isso, já garante sua
        presença lá embaixo!
      </p>

      <div className="mx-auto mt-10 grid max-w-[480px] gap-6 md:max-w-none md:grid-cols-3">
        <Cartao etiqueta="Data" valor={EVENTO.dataTexto} obs="estamos escolhendo o dia perfeito" />
        <Cartao
          etiqueta="Horário"
          valor={EVENTO.horarioTexto}
          obs="provavelmente uma tarde de sábado"
        />
        <Cartao
          etiqueta="Local"
          valor={EVENTO.localTexto}
          obs="no nosso novo cantinho, é claro"
        />
      </div>

      {restante && (
        <div className="mt-12 text-center">
          <h3 className="mb-5 font-display text-xl italic text-vinho-claro">
            {restante === 'acabou' ? 'É hoje! Nos vemos daqui a pouco 🎉' : 'Contagem regressiva para o grande dia'}
          </h3>
          {restante !== 'acabou' && (
            <div className="flex flex-wrap justify-center gap-4">
              {(
                [
                  [restante.d, 'dias'],
                  [restante.h, 'horas'],
                  [restante.m, 'min'],
                  [restante.s, 'seg'],
                ] as const
              ).map(([valor, rotulo]) => (
                <div
                  key={rotulo}
                  className="min-w-[80px] rounded-lg border border-linha bg-marinho px-3 pb-3 pt-4 text-champanhe-claro md:min-w-[92px]"
                >
                  <span className="block font-display text-3xl font-medium leading-none md:text-4xl">
                    {valor}
                  </span>
                  <small className="font-etiqueta text-[0.7rem] font-bold uppercase tracking-[0.2em] text-salvia">
                    {rotulo}
                  </small>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </Revela>
  );
}
