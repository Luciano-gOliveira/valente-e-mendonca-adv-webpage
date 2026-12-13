'use client';

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#121417]/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 md:px-16">
        <a href="#inicio" className="group flex flex-col leading-none">
          <span className="font-serif text-sm md:text-base tracking-[0.16em] text-white group-hover:text-[#C5A059] transition-colors">
            VALENTE &amp; MENDONÇA
          </span>
          <span className="mt-1 text-[9px] md:text-[10px] tracking-[0.24em] text-[#C5A059] uppercase">
            Advogados Associados
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs tracking-[0.16em] text-gray-300 uppercase">
          <a href="#areas" className="hover:text-[#C5A059] transition-colors">
            Áreas de Atuação
          </a>
          <a
            href="#escritorio"
            className="hover:text-[#C5A059] transition-colors"
          >
            Como Atuamos
          </a>
        </nav>

        <a
          href="#consulta"
          className="rounded border border-[#C5A059]/60 px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#C5A059] uppercase hover:bg-[#C5A059] hover:text-[#121417] transition-colors"
        >
          Agendar Consulta
        </a>
      </div>
    </header>
  );
}