# Chá de Casa Nova — Kaioba & Yas

Site do chá de casa nova em Next.js (App Router) + Tailwind CSS + TypeScript.

## Rodando

```bash
cd casa-nova-next
npm install
npm run dev
```

Abra http://localhost:3000.

> Dica: node_modules dentro de pasta do OneDrive deixa a sincronização lenta.
> Se incomodar, mova o projeto para fora do OneDrive (ex.: C:\dev\casa-nova-next)
> ou pause a sincronização durante o desenvolvimento.

## Onde editar

- **`config/evento.ts`** — data do evento (ativa o countdown), textos de data/horário/local
  (substituem o "Em breve"), link do Google Forms (faz o botão de RSVP aparecer),
  chave PIX e WhatsApp. Tudo num lugar só.
- **`data/presentes.ts`** — lista de presentes (nome, descrição, imagem, links).
- **`public/img/`** — fotos do casal.
- Cores e fontes: `tailwind.config.ts` (paleta) e `app/layout.tsx` (fontes Google).

## Publicando

O projeto está configurado com `output: 'export'` — `npm run build` gera o site
estático na pasta `out/`, que pode ser hospedada em qualquer lugar (Vercel,
Netlify, GitHub Pages). Na Vercel, basta importar o repositório.

## Estrutura

```
app/            páginas (/ e /presentes), layout e estilos globais
components/     Header, Hero, Faixa, Evento, SobreNos, PresentesChamada,
                Pix, Rsvp, Contato, Footer, GiftCard, Revela
config/         dados do evento
data/           lista de presentes
public/img/     fotos
```
