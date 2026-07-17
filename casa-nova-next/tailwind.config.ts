import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta "buquê à noite" (referência do casal): azul-carvão de
        // fundo, marinho e bordô das rosas como destaques, sálvia da
        // folhagem nas etiquetas e marfim para o texto.
        noite: '#121420',
        'noite-2': '#202332',
        marinho: '#2F3B5F',
        'marinho-escuro': '#212B49',
        salvia: '#7F8779',
        vinho: '#6E2433',
        'vinho-escuro': '#481621',
        'vinho-claro': '#A63A4E',
        champanhe: '#EFECE3',
        'champanhe-claro': '#F8F6F0',
        linha: 'rgba(245,243,238,0.16)',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        texto: ['var(--font-archivo)', 'sans-serif'],
        etiqueta: ['var(--font-archivo-narrow)', 'sans-serif'],
      },
      boxShadow: {
        'brilho-vinho': '0 0 70px rgba(110, 36, 51, 0.45)',
        'brilho-azul': '0 0 70px rgba(47, 59, 95, 0.5)',
        cartao: '0 14px 44px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
};

export default config;
