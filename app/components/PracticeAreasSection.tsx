'use client';

import { useState } from 'react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

type FrenteDetalhe = {
  titulo: string;
  descricao: string;
};

type AreaItem = {
  id: string;
  codigo: string;
  titulo: string;
  tituloCurto: string;
  subtitulo: string;
  resumo: string;
  publico: string;
  indicador: string;
  frentes: FrenteDetalhe[];
};

const AREAS: AreaItem[] = [
  {
    id: 'corporativo',
    codigo: '01',
    titulo: 'Direito Corporativo & Societário',
    tituloCurto: 'Corporativo',
    subtitulo: 'Governança, contratos e proteção patrimonial',
    resumo:
      'Estruturação societária, governança corporativa, contratos estratégicos e operações de fusões e aquisições com foco na segurança jurídica e continuidade empresarial.',
    publico: 'Empresas de médio e grande porte, holdings e grupos familiares',
    indicador: 'Atuação preventiva & M&A',
    frentes: [
      {
        titulo: 'Acordos de Sócios e Governança',
        descricao:
          'Elaboração de acordos de quotistas/acionistas, regras de sucessão, entrada de investidores e prevenção de impasses societários.',
      },
      {
        titulo: 'Contratos Comerciais Estratégicos',
        descricao:
          'Modelagem e revisão de contratos de fornecimento, distribuição, joint ventures, licenciamento e parcerias de alto valor.',
      },
      {
        titulo: 'Due Diligence e Reestruturações',
        descricao:
          'Auditoria jurídica completa para operações de compra, venda, cisão ou incorporação de sociedades.',
      },
    ],
  },
  {
    id: 'tributario',
    codigo: '02',
    titulo: 'Direito Tributário Estratégico',
    tituloCurto: 'Tributário',
    subtitulo: 'Planejamento fiscal e contencioso administrativo',
    resumo:
      'Planejamento tributário lícito, revisão de carga fiscal e defesa técnica em autuações federais, estaduais e municipais com foco em previsibilidade de caixa.',
    publico: 'Indústrias, operações comerciais, serviços e grupos econômicos',
    indicador: 'CARF, Tribunais e Receita',
    frentes: [
      {
        titulo: 'Planejamento Tributário & Reorganização',
        descricao:
          'Análise de enquadramento, incentivos fiscais e estruturação operacional para redução legítima da carga tributária.',
      },
      {
        titulo: 'Defesa em Autos de Infração',
        descricao:
          'Impugnações e recursos administrativos no CARF e conselhos estaduais, além de medidas judiciais contra cobranças indevidas.',
      },
      {
        titulo: 'Recuperação de Créditos Tributários',
        descricao:
          'Levantamento técnico e habilitação administrativa ou judicial de créditos recolhidos a maior.',
      },
    ],
  },
  {
    id: 'contencioso',
    codigo: '03',
    titulo: 'Contencioso de Alta Complexidade',
    tituloCurto: 'Contencioso',
    subtitulo: 'Litígios empresariais e tribunais superiores',
    resumo:
      'Condução estratégica de disputas empresariais, arbitragem e recursos perante os Tribunais Estaduais, Regionais, STJ e STF.',
    publico: 'Disputas contratuais, societárias e responsabilidade civil',
    indicador: 'STJ, STF e Arbitragem',
    frentes: [
      {
        titulo: 'Litígios Societários e Contratuais',
        descricao:
          'Ações de dissolução parcial, apuração de haveres, execução específica de obrigações e disputas entre parceiros comerciais.',
      },
      {
        titulo: 'Atuação em Tribunais Superiores',
        descricao:
          'Elaboração de memoriais, despachos presenciais e sustentação oral em recursos especiais e extraordinários.',
      },
      {
        titulo: 'Tutelas de Urgência e Gestão de Crise',
        descricao:
          'Medidas liminares rápidas para suspensão de bloqueios, proteção de ativos e continuidade de operações críticas.',
      },
    ],
  },
  {
    id: 'digital',
    codigo: '04',
    titulo: 'Direito Digital & Regulatório',
    tituloCurto: 'Digital',
    subtitulo: 'Proteção de dados, propriedade intelectual e tecnologia',
    resumo:
      'Assessoria jurídica para empresas orientadas a dados, contratos de software, propriedade intelectual e adequação regulatória à LGPD.',
    publico: 'Empresas de tecnologia, plataformas digitais e operações B2B',
    indicador: 'LGPD, PI & Contratos SaaS',
    frentes: [
      {
        titulo: 'Governança e Adequação à LGPD',
        descricao:
          'Mapeamento de fluxos de dados, políticas internas, cláusulas de tratamento e resposta a incidentes de segurança.',
      },
      {
        titulo: 'Contratos de Tecnologia e SaaS',
        descricao:
          'Termos de uso, SLAs, licenciamento de software, desenvolvimento sob encomenda e transferência de tecnologia.',
      },
      {
        titulo: 'Propriedade Intelectual e Ativos Intangíveis',
        descricao:
          'Proteção de marcas, segredos de negócio, acordos de confidencialidade (NDAs) e combate à concorrência desleal.',
      },
    ],
  },
];

export default function PracticeAreasSection() {
  const [selectedId, setSelectedId] = useState<string>(AREAS[0].id);
  const [openFrenteIndex, setOpenFrenteIndex] = useState<number>(0);
  const { ref: revealRef, isVisible } = useRevealOnScroll<HTMLDivElement>();

  const ativa = AREAS.find((item) => item.id === selectedId) ?? AREAS[0];

  const handleSelectArea = (id: string) => {
    setSelectedId(id);
    setOpenFrenteIndex(0);
  };

  const handleConsultArea = () => {
    window.dispatchEvent(
      new CustomEvent('select-practice-area', {
        detail: { area: ativa.titulo },
      })
    );
    document.getElementById('consulta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="areas"
      className="scroll-mt-20 relative border-t border-white/10 bg-[#121417] px-5 sm:px-6 md:px-16 py-16 md:py-28 text-white overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-y-0 right-[16%] hidden lg:block w-px bg-white/4" />

      <div
        ref={revealRef}
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-6">
          <div>
            <span className="text-[11px] md:text-sm tracking-[0.2em] text-[#C5A059] uppercase">
              02 / Áreas de Atuação
            </span>
            <h2 className="mt-2.5 md:mt-4 font-serif text-2xl sm:text-3xl md:text-5xl leading-tight">
              Soluções Jurídicas Estratégicas
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm md:text-base text-gray-400">
            Selecione uma especialidade abaixo para explorar as frentes de
            atuação e o escopo técnico do escritório.
          </p>
        </div>

        {/* Seletor rápido em pílulas no mobile sem scrollbar cinza padrão */}
        <div
          role="tablist"
          aria-label="Áreas de atuação"
          className="mt-6 flex md:hidden gap-2 overflow-x-auto pb-1 no-scrollbar"
        >
          {AREAS.map((area) => {
            const isSelected = area.id === ativa.id;
            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectArea(area.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded border px-3 py-2 text-[11px] transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#C5A059] bg-[#C5A059]/15 text-white font-medium'
                    : 'border-white/12 bg-white/3 text-gray-400 hover:border-white/25 hover:text-gray-200'
                }`}
              >
                <span className="font-mono text-[10px] text-[#C5A059]">
                  {area.codigo}
                </span>
                <span>{area.tituloCurto}</span>
              </button>
            );
          })}
        </div>

        {/* Cards completos no desktop */}
        <div className="mt-12 hidden md:grid grid-cols-2 lg:grid-cols-4 gap-4">
          {AREAS.map((area) => {
            const isSelected = area.id === ativa.id;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => handleSelectArea(area.id)}
                className={`group relative text-left rounded border p-6 transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#C5A059] bg-white/5'
                    : 'border-white/10 bg-white/1.5 hover:border-white/25 hover:bg-white/3'
                }`}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-0.5 transition-opacity duration-200 ${
                    isSelected
                      ? 'bg-[#C5A059] opacity-100'
                      : 'bg-white/20 opacity-0 group-hover:opacity-50'
                  }`}
                />

                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.22em] text-[#C5A059] font-medium">
                    {area.codigo}
                  </span>
                  <span className="text-[10px] tracking-[0.16em] text-gray-500 uppercase">
                    {isSelected ? 'Ativa' : 'Explorar'}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl text-white leading-snug">
                  {area.titulo}
                </h3>

                <p className="mt-2.5 text-xs text-gray-400 leading-relaxed">
                  {area.subtitulo}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-4 md:mt-6 rounded border border-white/15 bg-[#16191e] p-5 sm:p-7 md:p-11">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-10 items-start">
            <div className="lg:col-span-6">
              <div className="inline-flex flex-wrap items-center gap-2.5 text-[11px] md:text-xs tracking-[0.2em] text-[#C5A059] uppercase">
                <span>Especialidade {ativa.codigo}</span>
                <span className="h-1 w-1 rounded-full bg-[#C5A059]" />
                <span>{ativa.indicador}</span>
              </div>

              <h3 className="mt-2.5 md:mt-3 font-serif text-xl sm:text-2xl md:text-4xl text-white leading-tight">
                {ativa.titulo}
              </h3>

              <p className="mt-3.5 md:mt-5 text-gray-300 text-sm md:text-base leading-relaxed">
                {ativa.resumo}
              </p>

              <div className="mt-5 md:mt-6 border-l border-[#C5A059]/40 pl-3.5 md:pl-4">
                <p className="text-[10px] md:text-[11px] tracking-[0.18em] text-gray-400 uppercase">
                  Perfil atendido
                </p>
                <p className="mt-1 text-xs sm:text-sm text-gray-200">
                  {ativa.publico}
                </p>
              </div>

              <div className="mt-6 md:mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={handleConsultArea}
                  className="inline-flex items-center justify-center rounded bg-[#C5A059] px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#121417] uppercase hover:bg-[#d4b26e] transition-colors cursor-pointer"
                >
                  Consultar nesta área
                </button>
                <span className="text-[11px] md:text-xs text-gray-500">
                  Atendimento sigiloso e sob análise prévia
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[10px] md:text-[11px] tracking-[0.2em] text-[#C5A059] uppercase mb-2.5 md:mb-3">
                Frentes de atuação (clique para detalhar)
              </p>

              <div className="divide-y divide-white/10 rounded border border-white/10 bg-[#121417]/80">
                {ativa.frentes.map((frente, idx) => {
                  const isOpen = openFrenteIndex === idx;
                  return (
                    <div key={frente.titulo} className="p-4 md:p-5">
                      <button
                        type="button"
                        onClick={() => setOpenFrenteIndex(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 md:gap-3">
                          <span className="text-xs font-mono text-[#C5A059]">
                            0{idx + 1}
                          </span>
                          <span className="font-serif text-base md:text-lg text-white">
                            {frente.titulo}
                          </span>
                        </div>

                        <span className="text-xs tracking-widest text-[#C5A059] shrink-0">
                          {isOpen ? '—' : '+'}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mt-2.5 md:mt-3 pl-6 md:pl-7 pr-1 md:pr-2 text-xs sm:text-sm text-gray-400 leading-relaxed">
                          {frente.descricao}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}