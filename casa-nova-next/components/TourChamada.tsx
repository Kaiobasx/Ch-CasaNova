import Link from 'next/link';
import Revela from './Revela';

export default function TourChamada() {
  return (
    <Revela id="tour" className="secao">
      <div className="grid items-center gap-8 rounded-2xl border border-linha bg-gradient-to-br from-marinho to-marinho-escuro p-10 text-champanhe shadow-brilho-azul md:grid-cols-[0.9fr_1.1fr] md:p-14">
        <Link
          href="/tour"
          className="group relative block overflow-hidden rounded-xl border border-linha"
          aria-label="Abrir o tour virtual"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/tour/sala.jpg"
            alt="Sala de estar do apê"
            className="block aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-noite/35 transition-colors group-hover:bg-noite/15">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-champanhe/80 bg-noite/40 text-2xl text-champanhe-claro backdrop-blur-sm">
              ➜
            </span>
          </span>
        </Link>
        <div>
          <p className="kicker text-salvia">Tour virtual</p>
          <h2 className="mb-4 mt-2 font-display text-3xl font-medium leading-tight md:text-4xl">
            Conheça o apê <em className="font-normal italic text-vinho-claro">por dentro</em>
          </h2>
          <p className="mb-7 max-w-[48ch] text-champanhe/85">
            Passeie pelos 6 ambientes do nosso futuro lar — da sala ao home office — navegando pelas
            setas, como se estivesse lá. E de quebra: clique nos itens marcados com 🎁 para escolher
            um presente direto do cenário!
          </p>
          <Link href="/tour" className="btn-cta">
            Fazer o tour
          </Link>
        </div>
      </div>
    </Revela>
  );
}
