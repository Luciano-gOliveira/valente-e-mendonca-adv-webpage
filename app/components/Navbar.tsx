'use client';

import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#areas', label: 'Áreas de Atuação' },
  { href: '#escritorio', label: 'Como Atuamos' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#121417]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 md:h-20 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:px-16">
        <a
          href="#inicio"
          onClick={closeMenu}
          className="group flex flex-col leading-none shrink-0"
        >
          <span className="font-serif text-xs sm:text-sm md:text-base tracking-[0.12em] md:tracking-[0.16em] text-white group-hover:text-[#C5A059] transition-colors">
            VALENTE &amp; MENDONÇA
          </span>
          <span className="mt-1 text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.2em] md:tracking-[0.24em] text-[#C5A059] uppercase">
            Advogados Associados
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs tracking-[0.16em] text-gray-300 uppercase">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#C5A059] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#consulta"
            className="whitespace-nowrap rounded border border-[#C5A059]/60 px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#C5A059] uppercase hover:bg-[#C5A059] hover:text-[#121417] transition-colors"
          >
            Agendar Consulta
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="md:hidden inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-white/15 bg-white/5 text-gray-200 hover:border-[#C5A059]/60 hover:text-[#C5A059] transition-colors cursor-pointer"
        >
          {menuOpen ? (
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navegação mobile"
          className="md:hidden border-t border-white/10 bg-[#121417]/95 backdrop-blur-md px-4 py-4"
        >
          <div className="flex flex-col divide-y divide-white/10 text-xs tracking-[0.16em] text-gray-200 uppercase">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="py-3 hover:text-[#C5A059] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3.5 pb-1">
              <a
                href="#consulta"
                onClick={closeMenu}
                className="flex w-full items-center justify-center rounded border border-[#C5A059]/60 px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#C5A059] uppercase hover:bg-[#C5A059] hover:text-[#121417] transition-colors"
              >
                Agendar Consulta
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}