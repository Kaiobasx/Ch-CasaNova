import type { Metadata } from 'next';
import { Fraunces, Archivo, Archivo_Narrow } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
});

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-archivo',
});

const archivoNarrow = Archivo_Narrow({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-archivo-narrow',
});

export const metadata: Metadata = {
  title: 'Chá de Casa Nova — Kaioba & Yas',
  description:
    'Chá de casa nova de Kaioba e Yas. Confirme sua presença e ajude a montar nosso primeiro apê!',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body
        className={`${fraunces.variable} ${archivo.variable} ${archivoNarrow.variable} bg-noite font-texto leading-relaxed text-champanhe`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
