import Link from 'next/link';
import Revela from './Revela';

export default function PresentesChamada() {
  return (
    <Revela id="presentes" className="secao">
      <div className="grid items-center gap-8 rounded-2xl border border-linha bg-gradient-to-br from-vinho-escuro to-[#33101A] p-10 text-champanhe shadow-brilho-vinho md:grid-cols-[1.3fr_0.7fr] md:p-14">
        <div>
          <p className="kicker text-vinho-claro">Lista de presentes</p>
          <h2 className="mb-4 mt-2 font-display text-3xl font-medium leading-tight md:text-4xl">
            Ajude a montar o <em className="font-normal italic text-vinho-claro">nosso lar</em>
          </h2>
          <p className="mb-7 max-w-[48ch] text-champanhe/85">
            Montamos uma lista com tudo o que falta no apê — de batedeira a aspirador robô. Escolha
            um item e compre direto pela Amazon ou Shopee, sem complicação.
          </p>
          <Link
            href="/presentes"
            className="inline-block rounded-full border border-champanhe/40 bg-champanhe-claro px-8 py-3.5 font-etiqueta text-sm font-bold uppercase tracking-[0.2em] text-vinho-escuro no-underline transition-all duration-200 hover:bg-white hover:shadow-brilho-vinho active:translate-y-px"
          >
            Ver a lista completa
          </Link>
        </div>
        <div
          className="hidden select-none text-center font-display text-8xl italic leading-none text-vinho-claro/50 md:block"
          aria-hidden="true"
        >
          ❖
        </div>
      </div>
    </Revela>
  );
}
