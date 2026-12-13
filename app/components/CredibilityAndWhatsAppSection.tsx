'use client';

import { useEffect, useState } from 'react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const WHATSAPP_NUMBER = '5592984286739';

const PILARES = [
  {
    numero: '01',
    titulo: 'Diagnóstico Objetivo',
    descricao:
      'Leitura técnica do cenário jurídico, riscos envolvidos e viabilidade antes de qualquer passo processual ou contratual.',
  },
  {
    numero: '02',
    titulo: 'Estratégia Sob Medida',
    descricao:
      'Atuação alinhada ao impacto real no negócio, combinando prevenção, negociação e firmeza contenciosa.',
  },
  {
    numero: '03',
    titulo: 'Sigilo e Proximidade',
    descricao:
      'Comunicação direta com a equipe jurídica, confidencialidade rigorosa e clareza em cada etapa.',
  },
];

const OPCOES_AREA = [
  'Direito Corporativo & Societário',
  'Direito Tributário Estratégico',
  'Contencioso de Alta Complexidade',
  'Direito Digital & Regulatório',
];

type SelectAreaEventDetail = {
  area?: string;
};

export default function CredibilityAndWhatsAppSection() {
  const [nome, setNome] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [area, setArea] = useState(OPCOES_AREA[0]);
  const [mensagem, setMensagem] = useState('');
  const [highlighted, setHighlighted] = useState(false);

  const { ref: pilaresRef, isVisible: pilaresVisible } =
    useRevealOnScroll<HTMLDivElement>();
  const { ref: consultaRef, isVisible: consultaVisible } =
    useRevealOnScroll<HTMLDivElement>();

  useEffect(() => {
    const handleSelectArea = (event: Event) => {
      const customEvent = event as CustomEvent<SelectAreaEventDetail>;
      const chosenArea = customEvent.detail?.area;

      if (chosenArea && OPCOES_AREA.includes(chosenArea)) {
        setArea(chosenArea);
        setHighlighted(true);
        window.setTimeout(() => setHighlighted(false), 1200);
      }
    };

    window.addEventListener('select-practice-area', handleSelectArea);
    return () => {
      window.removeEventListener('select-practice-area', handleSelectArea);
    };
  }, []);

  const buildWhatsAppUrl = () => {
    const linhas = [
      'Olá, gostaria de agendar uma avaliação jurídica.',
      nome.trim() ? `Nome: ${nome.trim()}` : null,
      empresa.trim() ? `Empresa: ${empresa.trim()}` : null,
      `Área de interesse: ${area}`,
      mensagem.trim() ? `Contexto: ${mensagem.trim()}` : null,
    ].filter(Boolean);

    const texto = encodeURIComponent(linhas.join('\n'));
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section
        id="escritorio"
        className="scroll-mt-20 border-t border-white/10 bg-[#14171c] px-6 md:px-16 py-24 text-white"
      >
        <div
          ref={pilaresRef}
          className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${
            pilaresVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-2xl">
            <span className="text-xs md:text-sm tracking-[0.2em] text-[#C5A059] uppercase">
              03 / Como Atuamos
            </span>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl leading-tight">
              Rigor técnico sem rodeios
            </h2>
            <p className="mt-3 text-sm md:text-base text-gray-400">
              Cada demanda é conduzida com critério jurídico, transparência de
              cenários e foco na decisão certa.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILARES.map((pilar) => (
              <div
                key={pilar.numero}
                className="rounded border border-white/10 bg-[#121417] p-6"
              >
                <span className="text-xs font-mono tracking-[0.2em] text-[#C5A059]">
                  {pilar.numero}
                </span>
                <h3 className="mt-3 font-serif text-xl text-white">
                  {pilar.titulo}
                </h3>
                <p className="mt-2.5 text-sm text-gray-400 leading-relaxed">
                  {pilar.descricao}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="consulta"
        className="scroll-mt-20 border-t border-white/10 bg-[#0e1013] px-6 md:px-16 py-24 text-white"
      >
        <div
          ref={consultaRef}
          className={`mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start transition-all duration-700 ease-out ${
            consultaVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs md:text-sm tracking-[0.2em] text-[#C5A059] uppercase">
                04 / Agendar Consulta
              </span>
              <h2 className="mt-4 font-serif text-3xl md:text-4xl leading-tight">
                Leve seu caso para análise
              </h2>
              <p className="mt-4 text-sm md:text-base text-gray-400 leading-relaxed">
                Organize os pontos principais ao lado para iniciar a conversa no
                WhatsApp já com o contexto da sua demanda.
              </p>
            </div>

            <div className="border-l border-[#C5A059]/40 pl-4 space-y-2 text-sm text-gray-300">
              <p>Atendimento empresarial e estratégico</p>
              <p className="text-gray-400">
                Sigilo profissional e triagem prévia antes da reunião.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded border border-white/10 bg-[#121417] p-7 md:p-9 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs tracking-[0.14em] text-gray-300 uppercase mb-2">
                  Seu nome
                </label>
                <input
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex.: Rafael Almeida"
                  className="w-full rounded border border-white/15 bg-[#171a1f] px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs tracking-[0.14em] text-gray-300 uppercase mb-2">
                  Empresa (opcional)
                </label>
                <input
                  type="text"
                  value={empresa}
                  onChange={(e) => setEmpresa(e.target.value)}
                  placeholder="Nome da empresa"
                  className="w-full rounded border border-white/15 bg-[#171a1f] px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs tracking-[0.14em] text-gray-300 uppercase mb-2">
                Área de interesse
              </label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className={`w-full rounded border bg-[#171a1f] px-4 py-3 text-sm text-white focus:border-[#C5A059] focus:outline-none transition-colors ${
                  highlighted ? 'border-[#C5A059]' : 'border-white/15'
                }`}
              >
                {OPCOES_AREA.map((opcao) => (
                  <option key={opcao} value={opcao}>
                    {opcao}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs tracking-[0.14em] text-gray-300 uppercase mb-2">
                Resumo breve da demanda
              </label>
              <textarea
                rows={4}
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
                placeholder="Descreva em poucas linhas o cenário, urgência ou dúvida..."
                className="w-full rounded border border-white/15 bg-[#171a1f] px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-[#C5A059] focus:outline-none resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded bg-[#C5A059] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#121417] uppercase hover:bg-[#d4b26e] transition-colors cursor-pointer"
              >
                Enviar para o WhatsApp
              </button>

              <span className="text-xs text-gray-500">
                Abre o WhatsApp com os dados preenchidos
              </span>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}