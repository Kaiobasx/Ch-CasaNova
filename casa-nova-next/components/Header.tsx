'use client';

import Link from 'next/link';
import { useState } from 'react';

const LINKS = [
  { href: '/#evento', label: 'O Evento' },
  { href: '/#sobre', label: 'Sobre Nós' },
  { href: '/tour', label: 'Tour' },
  { href: '/presentes', label: 'Presentes' },
  { href: '/#pix', label: 'PIX' },
  { href: '/#contato', label: 'Contato' },
];

export default function Header() {
  const [aberto, setAberto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-linha bg-noite/85 backdrop-blur-md">
      <nav className="relative mx-auto flex max-w-[1160px] items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-2xl font-medium italic text-champanhe-claro">
          K <span className="text-vinho-claro">&amp;</span> Y
        </Link>

        <button
          className="rounded-full border border-linha px-3.5 py-1.5 font-etiqueta text-xs font-bold tracking-[0.2em] text-champanhe md:hidden"
          onClick={() => setAberto((v) => !v)}
          aria-expanded={aberto}
          aria-label="Abrir menu"
        >
          MENU
        </button>

        <ul
          className={`${
            aberto ? 'flex' : 'hidden'
          } absolute left-0 right-0 top-full flex-col items-center gap-1 border-b border-linha bg-noite pb-5 pt-2
          md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}
          onClick={() => setAberto(false)}
        >
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="inline-block py-2 font-etiqueta text-sm font-bold uppercase tracking-[0.15em] text-champanhe/70 transition-colors hover:text-vinho-claro md:py-1"
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/#rsvp"
              className="mt-2 inline-block rounded-full border border-vinho-claro/40 bg-vinho px-5 py-2 font-etiqueta text-sm font-bold uppercase tracking-[0.15em] text-champanhe-claro transition-all hover:bg-[#8A2E40] hover:shadow-brilho-vinho md:mt-0"
            >
              Confirmar presença
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
