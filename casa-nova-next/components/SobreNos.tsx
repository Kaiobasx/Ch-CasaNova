import Revela from './Revela';

export default function SobreNos() {
  return (
    <Revela id="sobre" className="secao">
      <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <figure className="mx-auto w-full max-w-[400px]">
          <div className="rounded-xl border border-linha p-3 shadow-brilho-vinho">
            <img
              src="/img/IMG_4662.JPG"
              alt="Kaioba e Yas se beijando em frente ao letreiro LOVE"
              className="aspect-[4/5] w-full rounded-lg object-cover"
              style={{ objectPosition: '50% 45%' }}
            />
          </div>
          <figcaption className="mt-5 text-center font-display text-sm italic text-vinho-claro">
            nós dois, como sempre
          </figcaption>
        </figure>

        <div>
          <p className="kicker">Quem somos</p>
          <h2 className="section-title mb-6 mt-2">
            Sobre <em>nós</em>
          </h2>
          <p className="mb-4 max-w-[55ch] text-lg">
            Olá! Somos Kaioba e Yas, e acabamos de conquistar nosso primeiro apê. Cada canto da casa
            nova está sendo pensado com muito carinho — e queremos dividir essa alegria com quem a
            gente ama.
          </p>
          <p className="mb-4 max-w-[55ch] text-lg">
            Criamos este site para facilitar a escolha dos presentes e para você acompanhar tudo de
            perto. Qualquer contribuição, do jogo de panelas ao PIX, vai ajudar a transformar o
            apartamento vazio no nosso lar.
          </p>
          <p className="max-w-[55ch] text-lg">Obrigado pelo carinho. Mal podemos esperar para receber você!</p>
          <p className="mt-6 font-display text-2xl italic text-champanhe-claro">— Kaioba &amp; Yas</p>
        </div>
      </div>
    </Revela>
  );
}
