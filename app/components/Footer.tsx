'use client';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#0b0d0f] px-6 md:px-16 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <span className="font-serif text-base tracking-[0.14em] text-white">
              VALENTE &amp; MENDONÇA
            </span>
            <p className="mt-1 text-[10px] tracking-[0.22em] text-[#C5A059] uppercase">
              Advogados Associados • Advocacia Estratégica
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-xs tracking-[0.14em] text-gray-400 uppercase">
            <a href="#inicio" className="hover:text-[#C5A059] transition-colors">
              Início
            </a>
            <a href="#areas" className="hover:text-[#C5A059] transition-colors">
              Áreas de Atuação
            </a>
            <a
              href="#escritorio"
              className="hover:text-[#C5A059] transition-colors"
            >
              Como Atuamos
            </a>
            <a
              href="#consulta"
              className="hover:text-[#C5A059] transition-colors"
            >
              Atendimento
            </a>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="self-start md:self-auto rounded border border-white/15 px-4 py-2 text-xs tracking-[0.14em] text-gray-300 uppercase hover:border-[#C5A059] hover:text-[#C5A059] transition-colors cursor-pointer"
          >
            Voltar ao topo
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-gray-500">
          <p>
            © 2026 Valente &amp; Mendonça Advogados Associados. Todos os
            direitos reservados.
          </p>
          <p>
            Conteúdo meramente informativo • Consultas sob análise e sigilo
            profissional.
          </p>
        </div>
      </div>
    </footer>
  );
}