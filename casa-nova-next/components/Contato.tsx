import Link from 'next/link';
import { EVENTO } from '@/config/evento';
import Revela from './Revela';

export default function Contato() {
  const linkWhats = `https://wa.me/${EVENTO.whatsapp}?text=${encodeURIComponent(
    'Oi! Vi o site do chá de casa nova e tenho uma dúvida.'
  )}`;

  return (
    <Revela id="contato" className="secao">
      <p className="kicker text-center">Ficou com dúvida?</p>
      <h2 className="section-title mb-6 mt-2 text-center">
        Fale com a <em>gente</em>
      </h2>
      <div className="mt-8 flex flex-wrap justify-center gap-6">
        <div className="min-w-[240px] rounded-lg border border-linha bg-noite-2 px-8 py-6 text-center">
          <strong className="mb-2 block font-etiqueta text-xs font-bold uppercase tracking-[0.25em] text-vinho-claro">
            WhatsApp
          </strong>
          <a
            href={linkWhats}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-xl font-medium text-champanhe-claro transition-colors hover:text-vinho-claro"
          >
            {EVENTO.whatsappExibicao}
          </a>
        </div>
        <div className="min-w-[240px] rounded-lg border border-linha bg-noite-2 px-8 py-6 text-center">
          <strong className="mb-2 block font-etiqueta text-xs font-bold uppercase tracking-[0.25em] text-vinho-claro">
            Sobre presentes
          </strong>
          <Link
            href="/presentes"
            className="font-display text-xl font-medium text-champanhe-claro transition-colors hover:text-vinho-claro"
          >
            Ver a lista de desejos
          </Link>
        </div>
      </div>
    </Revela>
  );
}
