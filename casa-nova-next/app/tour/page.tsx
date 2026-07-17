import type { Metadata } from 'next';
import Tour360 from '@/components/Tour360';
import { CENAS } from '@/data/tour';
import { PRESENTES } from '@/data/presentes';
import { EVENTO } from '@/config/evento';

export const metadata: Metadata = {
  title: 'Tour Virtual — Kaioba & Yas',
  description:
    'Passeie pelo apê novo de Kaioba e Yas e clique nos itens marcados para presentear: sala, cozinha, quarto e mais.',
};

export default function TourPage() {
  return (
    <main className="h-[calc(100dvh-62px)]">
      <Tour360
        cenas={CENAS}
        inicial="sala"
        basePath="/tour/"
        titulo="Kaioba & Yas"
        subtitulo="Tour pelo apê"
        altura="100%"
        presentes={PRESENTES}
        whatsapp={EVENTO.whatsapp}
      />
    </main>
  );
}
