'use client';

import { useEffect, useRef, useState } from 'react';

type Props = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export default function Revela({ id, className = '', children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setVisivel(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} className={`${className} revela${visivel ? ' visivel' : ''}`}>
      {children}
    </section>
  );
}
