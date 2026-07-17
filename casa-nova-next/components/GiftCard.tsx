import type { Presente } from '@/data/presentes';

export default function GiftCard({ presente }: { presente: Presente }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-linha bg-noite-2 transition-all duration-200 hover:border-vinho-claro/50 hover:shadow-brilho-vinho">
      <div className="border-b border-linha bg-[#F7F2E9] p-4">
        <img
          src={presente.imagem}
          alt={presente.nome}
          loading="lazy"
          className="h-44 w-full object-contain md:h-52"
        />
      </div>
      <h3 className="mx-5 mb-1 mt-4 font-display text-xl font-medium leading-tight text-champanhe-claro">
        {presente.nome}
      </h3>
      <p className="mx-5 mb-5 flex-grow text-sm text-champanhe/75">{presente.descricao}</p>
      <div className="flex flex-col gap-2.5 px-5 pb-5 sm:flex-row">
        <a
          href={presente.amazon}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center rounded-full border border-salvia/30 bg-marinho px-2 py-2.5 font-etiqueta text-xs font-bold uppercase tracking-wider text-champanhe-claro transition-all hover:border-salvia/70 active:translate-y-px"
        >
          Amazon
        </a>
        <a
          href={presente.shopee}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center rounded-full border border-vinho-claro/30 bg-vinho px-2 py-2.5 font-etiqueta text-xs font-bold uppercase tracking-wider text-champanhe-claro transition-all hover:border-vinho-claro/70 active:translate-y-px"
        >
          Shopee
        </a>
      </div>
    </div>
  );
}
