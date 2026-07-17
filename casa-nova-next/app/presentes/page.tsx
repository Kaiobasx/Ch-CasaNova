import type { Metadata } from 'next';
import Link from 'next/link';
import GiftCard from '@/components/GiftCard';
import { PRESENTES } from '@/data/presentes';

export const metadata: Metadata = {
  title: 'Lista de Presentes — Kaioba & Yas',
  description: 'Lista de presentes do chá de casa nova de Kaioba e Yas.',
};

export default function PresentesPage() {
  return (
    <main className="secao">
      <p className="kicker">Lista de presentes</p>
      <h2 className="section-title mb-6 mt-2">
        Nossos desejos para a <em>casa nova</em>
      </h2>
      <p className="max-w-[62ch] text-champanhe/85">
        Escolha um item e compre direto pela Amazon ou Shopee — o link já leva para a busca certa. E
        se preferir contribuir de outro jeito, o{' '}
        <Link href="/#pix" className="font-bold text-vinho-claro hover:underline">
          PIX
        </Link>{' '}
        também é muito bem-vindo!
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-7 xl:grid-cols-4">
        {PRESENTES.map((presente) => (
          <GiftCard key={presente.nome} presente={presente} />
        ))}
      </div>
    </main>
  );
}
