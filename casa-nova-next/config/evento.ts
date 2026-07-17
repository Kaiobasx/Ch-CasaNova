// ==========================================================
// CONFIGURAÇÃO DO EVENTO — edite apenas este arquivo!
// ==========================================================
export const EVENTO = {
  // Quando definirem a data, preencha assim: "2026-09-12T16:00:00"
  // (ano-mês-dia T hora:minuto:segundo). Deixe null enquanto não houver data.
  data: null as string | null,

  // Textos exibidos na seção "O Evento". Deixe null para mostrar "Em breve".
  dataTexto: null as string | null, // ex.: "12 de setembro de 2026"
  horarioTexto: null as string | null, // ex.: "16h"
  localTexto: null as string | null, // ex.: "Rua Exemplo, 123 — São Paulo"

  // Cole aqui o link do Google Forms de confirmação de presença.
  // Ex.: "https://forms.gle/abc123"
  formularioRSVP: null as string | null,

  // Dados do PIX
  pixChave: '11 976277421',
  pixNome: 'Kaio Vinicius Carneiro de Oliveira',
  pixBanco: 'Banco Santander',

  // WhatsApp para dúvidas (código do país + DDD + número)
  whatsapp: '5511976277421',
  whatsappExibicao: '(11) 97627-7421',
};
