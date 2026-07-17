# Prompt para o Claude Code — melhorias no Tour Virtual

Trabalhe no projeto Next.js em `casa-nova-next/` (Next 15 App Router, React 19, TypeScript, Tailwind). O site é um chá de casa nova e já tem um tour virtual integrado: `components/Tour360.tsx` (viewer), `data/tour.ts` (cenas/hotspots), `app/tour/page.tsx` (página), `components/TourChamada.tsx` (seção na home) e imagens em `public/tour/`. Há também uma pasta legada `tour-360/` na raiz do repositório (fora do projeto Next) com um demo standalone em HTML e imagens duplicadas.

Faça as melhorias abaixo, nesta ordem de prioridade:

## 1. NUNCA cortar as imagens (bug principal)

Hoje o viewer usa `object-fit: cover` com pan pelo excesso — na prática o render do quarto abre sem mostrar a cama, e o usuário precisa mexer o mouse para "achar" o cômodo. Os renders são quadrados (1200×1200) e as telas são 16:9, então o corte é grande. Corrija para que **100% da imagem fique visível sem nenhuma interação**:

- Imagem principal com `object-fit: contain`, centralizada.
- Para não sobrar barras pretas, preencha o fundo com a MESMA imagem em `cover` + `blur(30px)` + escurecida (~50%) — efeito "ambiente" comum em players de vídeo.
- O parallax com o mouse deve virar apenas um deslocamento sutil de profundidade (±1–2%) no fundo e ±0,5% na imagem principal — nunca mais esconder conteúdo.
- Hotspots ancorados na imagem devem usar a geometria do `contain` (não do `cover`) para continuar colados nos elementos visuais.
- Teste mentalmente em 16:9, ultrawide e mobile portrait: a cama do quarto precisa estar inteira na tela em todos, já no primeiro frame.

## 2. Padronizar os botões de navegação

Os hotspots hoje ficam espalhados em posições arbitrárias da imagem, o que confunde. Padronize:

- **Uma seta em cada extremo da tela**: esquerda (ambiente anterior) e direita (próximo), centralizadas verticalmente, sempre no mesmo lugar em todas as cenas — estilo carrossel.
- A ordem é a do array em `data/tour.ts` (sala → cozinha → área de serviço → quarto → banheiro → home office), com wrap-around.
- Mostre o nome do ambiente de destino junto à seta (label discreto no hover / sempre visível no touch).
- Remova os hotspots de porta/passagem da navegação atual, mas **mantenha os tipos e o campo `hotspots` em `data/tour.ts`** — serão usados na fase 2 (hotspots de itens abrindo modal de reserva de presente ligado a `data/presentes.ts`). Não implemente a fase 2 agora.
- Transição direcional: seta direita = cena sai para a esquerda com zoom+fade; seta esquerda = inverso. Pills e teclado continuam funcionando.

## 3. Navegação fluida e polimento

- Manter as transições zoom+fade+blur (~1s), sem jank: `will-change` só durante a transição, imagens pré-carregadas (preload das adjacentes primeiro), sem layout shift.
- Mobile: swipe horizontal troca de ambiente; setas com área de toque ≥44px; minimapa colapsado por padrão em telas <640px.
- Respeitar `prefers-reduced-motion` (transição vira fade simples).
- Bloquear duplo-clique durante transição (já existe `busy`, revise se cobre teclado+swipe).

## 4. Limpar o legado

- Apagar a pasta `tour-360/` inteira (demo.html, README e imagens duplicadas) — antes, mova `tour-360/imagens/extras/` (renders de outros ângulos) para `casa-nova-next/public/tour/extras/`.
- Conferir que nada no projeto referencia a pasta antiga.

## Restrições

- Não adicionar nenhuma dependência.
- Manter o componente sem CSS externo (estilos embutidos como estão) e a API atual de props do `Tour360`.
- Código e comentários em português, seguindo o padrão dos arquivos existentes.

## Verificação (obrigatória antes de concluir)

- `npx tsc --noEmit` limpo e `npm run build` sem erros.
- `npm run dev` → conferir `/tour` e a seção "Conheça o apê" na home.
- Checklist: cama do quarto visível sem interação; setas nos dois extremos em todas as cenas; swipe no mobile; sem barras pretas cruas (fundo blur presente); planta com marcador correto.
