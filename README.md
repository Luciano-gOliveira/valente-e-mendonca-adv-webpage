# Valente & Mendonça — Landing Page com Scrollytelling 3D

Landing page institucional e de conversão para o escritório fictício **Valente & Mendonça Advogados Associados**, construída com **Next.js (App Router)**, **React Three Fiber**, **GSAP (`ScrollTrigger`)** e **Tailwind CSS**.

## Destaques do Projeto

- **Hero com Scrollytelling 3D (`HeroScrollytelling.tsx`):** cena com estátua da Justiça (`lady_justice_marble.glb`) otimizada (~3,7 MB com compressão Draco), sincronizada ao scroll em 3 etapas (*Tradição*, *Independência* e *Resultados*), com camadas de parallax e tratamento de `webglcontextlost`.
- **Áreas de Atuação Interativas (`PracticeAreasSection.tsx`):** seletor de especialidades (*Direito Corporativo & Societário*, *Direito Tributário Estratégico*, *Contencioso de Alta Complexidade* e *Direito Digital & Regulatório*), acordeão de frentes de atuação e disparo direto da área selecionada para o formulário de consulta.
- **Como Atuamos & Conversão via WhatsApp (`CredibilityAndWhatsAppSection.tsx`):** pilares de atendimento e formulário que monta a mensagem formatada com nome, empresa, área e contexto para abertura direta no WhatsApp.
- **Animações Leves e Acessíveis:** entrada inicial no carregamento do hero e revelação por `IntersectionObserver` (`useRevealOnScroll`) sem conflitar com o `pin` do `ScrollTrigger`.

## Stack Principal

- **Framework:** Next.js 16 (App Router + Turbopack)
- **3D & Animação:** Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP
- **Estilização:** Tailwind CSS & `next/font`

## Como Rodar Localmente

```bash
npm install
npm run dev