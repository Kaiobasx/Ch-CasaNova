import type { Cena } from '@/components/Tour360';

// Cenas do tour virtual — imagens em /public/tour
// A ordem do array define a navegação em carrossel (setas
// fixas nos extremos da tela, com wrap-around no fim/início).
// mx, my = posição do marcador na planta (minimapa)
// hotspots = itens presenteáveis sobre a imagem: x, y em % da
// imagem (geometria do contain) e presenteId ligando ao item
// correspondente em data/presentes.ts. Clicar abre o modal de
// presente dentro do tour.
export const CENAS: Cena[] = [
  {
    id: 'sala',
    nome: 'Sala de Estar',
    imagem: 'sala.jpg',
    mx: 18,
    my: 25,
    hotspots: [
      { presenteId: 'aparelho-jantar', x: 72, y: 66 },
      { presenteId: 'tacas', x: 86, y: 79 },
      { presenteId: 'aspirador', x: 30, y: 90 },
    ],
  },
  {
    id: 'cozinha',
    nome: 'Cozinha',
    imagem: 'cozinha.jpg',
    mx: 26,
    my: 57,
    hotspots: [
      { presenteId: 'batedeira', x: 33, y: 64 },
      { presenteId: 'panelas', x: 45, y: 66 },
      { presenteId: 'cafeteira', x: 58, y: 41 },
      { presenteId: 'airfryer', x: 73, y: 64 },
    ],
  },
  {
    id: 'area',
    nome: 'Área de Serviço',
    imagem: 'area-servico.jpg',
    mx: 25,
    my: 75,
    hotspots: [{ presenteId: 'utensilios', x: 55, y: 35 }],
  },
  {
    id: 'quarto',
    nome: 'Quarto',
    imagem: 'quarto.jpg',
    mx: 69,
    my: 68,
    hotspots: [{ presenteId: 'jogo-de-cama', x: 50, y: 80 }],
  },
  {
    id: 'banheiro',
    nome: 'Banheiro',
    imagem: 'banheiro.jpg',
    mx: 47,
    my: 72,
    hotspots: [{ presenteId: 'toalhas', x: 71, y: 91 }],
  },
  {
    id: 'homeoffice',
    nome: 'Home Office',
    imagem: 'homeoffice.jpg',
    mx: 48,
    my: 25,
    hotspots: [],
  },
];
