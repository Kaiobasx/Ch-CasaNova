import Link from 'next/link';

export default function Hero() {
  return (
    <section className="entrada mx-auto max-w-[860px] px-6 pb-16 pt-16 text-center md:pt-24">
      <p className="kicker">Chá de casa nova</p>
      <h1 className="mt-5 font-display text-6xl font-medium leading-[1.02] text-champanhe-claro md:text-8xl">
        Kaioba <em className="font-normal italic text-vinho-claro">&amp;</em> Yas
      </h1>

      <div className="ornamento" aria-hidden="true">
        ❖
      </div>

      <p className="font-display text-xl italic text-vinho-claro md:text-2xl">
        nosso primeiro apê, nossa conquista
      </p>
      <p className="mx-auto mb-10 mt-5 max-w-[46ch] text-lg text-champanhe/85">
        Depois de muito sonho (e muita planta de apartamento), a chave finalmente é nossa. Agora
        falta o principal: você aqui com a gente pra celebrar.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/#rsvp" className="btn-cta">
          Confirmar presença
        </Link>
        <Link href="/presentes" className="btn-secundario">
          Ver lista de presentes
        </Link>
      </div>

      <figure className="mx-auto mt-16 w-full max-w-[380px]">
        <div className="rounded-t-full rounded-b-xl border border-linha p-3 shadow-brilho-vinho">
          <img
            src="/img/IMG_2347_VSCO.jpg"
            alt="Kaioba e Yas comemorando a chave do primeiro apartamento"
            className="aspect-[3/4] w-full rounded-t-full rounded-b-lg object-cover"
            style={{ objectPosition: '50% 30%' }}
          />
        </div>
        <figcaption className="mt-5 font-display text-lg italic text-vinho-claro">
          a chave é nossa!
        </figcaption>
      </figure>
    </section>
  );
}
