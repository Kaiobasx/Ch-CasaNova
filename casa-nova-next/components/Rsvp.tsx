import { EVENTO } from '@/config/evento';
import Revela from './Revela';

export default function Rsvp() {
  return (
    <Revela id="rsvp" className="secao">
      <div className="rounded-2xl border border-linha bg-gradient-to-b from-marinho to-marinho-escuro p-10 text-center text-champanhe shadow-brilho-azul md:p-14">
        <p className="kicker text-salvia">Confirmação de presença</p>
        <h2 className="mb-4 mt-2 font-display text-4xl font-medium md:text-5xl">
          Você <em className="font-normal italic text-vinho-claro">vem</em>, né?
        </h2>
        <p className="mx-auto mb-8 max-w-[52ch] text-champanhe/85">
          Sua presença é o maior presente. Confirme pelo formulário abaixo — leva menos de um minuto
          e nos ajuda demais a organizar tudo.
        </p>
        {EVENTO.formularioRSVP ? (
          <a
            href={EVENTO.formularioRSVP}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta text-base"
          >
            Confirmar presença
          </a>
        ) : (
          <p className="font-display italic text-salvia">
            O formulário de confirmação estará disponível em breve — junto com a data!
          </p>
        )}
      </div>
    </Revela>
  );
}
