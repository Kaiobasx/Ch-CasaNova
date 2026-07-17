import Hero from '@/components/Hero';
import Faixa from '@/components/Faixa';
import Evento from '@/components/Evento';
import SobreNos from '@/components/SobreNos';
import TourChamada from '@/components/TourChamada';
import PresentesChamada from '@/components/PresentesChamada';
import Pix from '@/components/Pix';
import Rsvp from '@/components/Rsvp';
import Contato from '@/components/Contato';

export default function Home() {
  return (
    <main>
      <Hero />
      <Faixa />
      <Evento />
      <SobreNos />
      <TourChamada />
      <PresentesChamada />
      <Pix />
      <Rsvp />
      <Contato />
    </main>
  );
}
