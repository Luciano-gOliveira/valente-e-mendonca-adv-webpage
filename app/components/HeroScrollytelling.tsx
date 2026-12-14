'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Center, useGLTF } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

type ProgressRef = React.MutableRefObject<{ value: number }>;

const MODEL_PATH = '/models/lady_justice_marble.glb';

function createMarbleTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#ddd7cd';
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 24; i++) {
      ctx.beginPath();
      let x = (i / 24) * size;
      let y = 0;
      ctx.moveTo(x, y);

      while (y < size) {
        y += 12;
        x += Math.sin(y * 0.04 + i) * 6 + (Math.random() - 0.5) * 4;
        ctx.lineTo(x, y);
      }

      ctx.strokeStyle =
        i % 3 === 0
          ? 'rgba(96, 91, 83, 0.18)'
          : 'rgba(138, 131, 120, 0.12)';
      ctx.lineWidth = i % 4 === 0 ? 2.5 : 1.2;
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function LadyJusticeModel({
  progressRef,
  contextVersion,
}: {
  progressRef: ProgressRef;
  contextVersion: number;
}) {
  const { scene } = useGLTF(MODEL_PATH);
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  const isMobile = viewport.width < 4.5;
  const baseX = isMobile ? 0.35 : 1.15;
  const baseY = isMobile ? 0.15 : -0.35;
  const modelScale = isMobile ? 1.54 : 1.8;

  const marbleMaterial = useMemo(() => {
    const map = createMarbleTexture();
    return new THREE.MeshStandardMaterial({
      map,
      color: new THREE.Color('#dad4c9'),
      roughness: 0.55,
      metalness: 0.02,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contextVersion]);

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = marbleMaterial;
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        mesh.frustumCulled = true;
      }
    });
  }, [scene, marbleMaterial]);

  useEffect(() => {
    return () => {
      marbleMaterial.map?.dispose();
      marbleMaterial.dispose();
    };
  }, [marbleMaterial]);

  useFrame((state) => {
    const progress = progressRef.current.value;

    if (groupRef.current) {
      const targetRotationY = -0.24 + progress * 0.9;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotationY,
        0.12
      );

      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        baseX,
        0.12
      );

      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        baseY + progress * (isMobile ? 0.15 : 0.25),
        0.12
      );
    }

    const baseZ = isMobile ? 6.1 : 5.6;
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      baseZ - progress * (isMobile ? 0.9 : 1.4),
      0.12
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      0.35 + progress * 0.35,
      0.12
    );
  });

  return (
    <group ref={groupRef} position={[baseX, baseY, 0]} rotation={[0, -0.24, 0]}>
      <Center scale={modelScale}>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

useGLTF.preload(MODEL_PATH);

export default function HeroScrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef({ value: 0 });
  const [contextLost, setContextLost] = useState(false);
  const [contextVersion, setContextVersion] = useState(0);

  const handleCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      const dom = gl.domElement;

      const onLost = (event: Event) => {
        event.preventDefault();
        setContextLost(true);
      };

      const onRestored = () => {
        setContextLost(false);
        setContextVersion((prev) => prev + 1);
      };

      dom.addEventListener('webglcontextlost', onLost, false);
      dom.addEventListener('webglcontextrestored', onRestored, false);
    },
    []
  );

  useGSAP(
    () => {
      gsap.from('.hero-intro', {
        opacity: 0,
        y: 18,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.set(
        [
          '.parallax-wordmark',
          '.parallax-glow-gold',
          '.parallax-frame-outer',
          '.parallax-frame-inner',
          '.parallax-ticks',
        ],
        { force3D: true }
      );

      const pinTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=250% top',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      pinTimeline.to(
        progressRef.current,
        {
          value: 1,
          ease: 'none',
        },
        0
      );

      pinTimeline.to(
        '.parallax-wordmark',
        { y: -50, x: -20, ease: 'none', duration: 3.5 },
        0
      );
      pinTimeline.to(
        '.parallax-glow-gold',
        { y: -105, x: 16, scale: 1.12, ease: 'none', duration: 3.5 },
        0
      );
      pinTimeline.to(
        '.parallax-frame-outer',
        { y: -28, ease: 'none', duration: 3.5 },
        0
      );
      pinTimeline.to(
        '.parallax-frame-inner',
        { y: -48, ease: 'none', duration: 3.5 },
        0
      );
      pinTimeline.to(
        '.parallax-ticks',
        { y: -90, ease: 'none', duration: 3.5 },
        0
      );

      pinTimeline
        .to('.slide-1', { opacity: 0, y: -24, duration: 1 }, 0.1)
        .fromTo(
          '.slide-2',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 1 },
          0.8
        )
        .to('.slide-2', { opacity: 0, y: -24, duration: 1 }, 1.8)
        .fromTo(
          '.slide-3',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 1 },
          2.5
        );
    },
    { scope: containerRef }
  );

  return (
    <div
      id="inicio"
      ref={containerRef}
      className="relative h-screen w-full bg-[#121417] overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          aria-hidden="true"
          className="hero-intro opacity-35 parallax-wordmark select-none absolute right-[-6%] md:right-[3%] top-[20%] md:top-[24%] font-serif text-[5.2rem] sm:text-[7.5rem] md:text-[12.5rem] leading-none tracking-[0.14em] text-white/3"
        >
          IUSTITIA
        </div>

        <div
          className="parallax-glow-gold absolute right-[6%] md:right-[18%] top-[14%] md:top-[16%] h-72 w-72 sm:h-95 sm:w-95 md:h-120 md:w-120 rounded-full blur-3xl opacity-30"
          style={{
            background:
              'radial-gradient(circle, rgba(197,160,89,0.20) 0%, rgba(197,160,89,0.04) 52%, transparent 74%)',
          }}
        />

        {/* Moldura estável sem conflito com animação de entrada ou resize da barra mobile */}
        <div className="parallax-frame-outer will-change-transform block top-24 bottom-24 right-5 left-5 md:left-auto md:top-24 md:bottom-20 md:right-14 md:w-[36%] absolute border border-white/15 md:border-white/9" />

        {/* Eixo vertical e linhas de grid mais perceptíveis no mobile por conta da máscara */}
        <div className="parallax-frame-inner will-change-transform block top-24 bottom-24 right-[32%] md:top-24 md:bottom-20 md:right-[26%] w-px bg-[#C5A059]/22 md:bg-[#C5A059]/[0.14] absolute">
          <div className="absolute top-[36%] -left-16 w-32 h-px bg-white/14 md:bg-white/8" />
          <div className="absolute bottom-[28%] -left-16 w-32 h-px bg-white/12 md:bg-white/6" />
        </div>

        <div className="hero-intro parallax-ticks hidden lg:flex flex-col items-end gap-2 absolute right-6 top-1/2 -translate-y-1/2 text-[10px] tracking-[0.2em] text-white/35 uppercase">
          <span>AXIS</span>
          <span className="h-10 w-px bg-[#C5A059]/35 mr-2" />
          <span>SCROLL</span>
        </div>
      </div>

      {/* Máscara escura sobre a estátua no mobile para recuar o 3D e reforçar o contraste */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#121417]/60 via-[#121417]/78 to-[#121417]/96 z-15 md:hidden" />

      <div className="absolute inset-x-5 top-[34%] sm:top-[36%] md:inset-x-auto md:bottom-auto md:left-16 md:top-1/2 md:-translate-y-1/2 md:w-[40%] z-20 text-white pointer-events-none">
        <div className="relative min-h-[195px] sm:min-h-[220px] md:min-h-[260px]">
          <div className="slide-1 absolute inset-x-0 top-0">
            <span className="hero-intro inline-block text-[#C5A059] text-[11px] sm:text-xs md:text-sm tracking-[0.2em] font-medium">
              01 / TRADIÇÃO
            </span>
            <h1 className="hero-intro text-2xl sm:text-3xl md:text-5xl font-serif mt-2 md:mt-4 leading-tight">
              A DEFESA DE SEUS DIREITOS COM RIGOR E SOLIDEZ
            </h1>
            <p className="hero-intro text-gray-300 md:text-gray-400 mt-2.5 md:mt-6 text-sm sm:text-base md:text-lg leading-relaxed">
              Advocacia de alta performance e assessoria estratégica em direito
              corporativo e tributário.
            </p>
          </div>

          <div className="slide-2 absolute inset-x-0 top-0 opacity-0">
            <span className="text-[#C5A059] text-[11px] sm:text-xs md:text-sm tracking-[0.2em] font-medium">
              02 / INDEPENDÊNCIA
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif mt-2 md:mt-4 leading-tight">
              EQUILÍBRIO E IMPARCIALIDADE NA JUSTIÇA
            </h2>
            <p className="text-gray-300 md:text-gray-400 mt-2.5 md:mt-6 text-sm sm:text-base md:text-lg leading-relaxed">
              Atuação técnica pautada pela precisão jurídica e ética intransigente
              perante tribunais superiores.
            </p>
          </div>

          <div className="slide-3 absolute inset-x-0 top-0 opacity-0">
            <span className="text-[#C5A059] text-[11px] sm:text-xs md:text-sm tracking-[0.2em] font-medium">
              03 / RESULTADOS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif mt-2 md:mt-4 leading-tight">
              SEGURANÇA JURÍDICA PARA GRANDES DECISÕES
            </h2>
            <p className="text-gray-300 md:text-gray-400 mt-2.5 md:mt-6 text-sm sm:text-base md:text-lg leading-relaxed">
              Análise preventiva e contencioso de alta complexidade desenhados sob
              medida para o seu negócio.
            </p>
          </div>
        </div>
      </div>

      <div className="hero-intro absolute inset-0 z-10">
        {contextLost ? (
          <div className="flex h-full w-full items-center justify-center text-xs tracking-[0.18em] text-[#C5A059] uppercase">
            Restaurando cena 3D...
          </div>
        ) : (
          <Canvas
            dpr={[1, 1.25]}
            camera={{ position: [0, 0.35, 5.6], fov: 45 }}
            gl={{
              powerPreference: 'high-performance',
              alpha: true,
              antialias: true,
            }}
            onCreated={handleCreated}
          >
            <hemisphereLight args={['#f5f2ec', '#23272e', 0.9]} />
            <directionalLight position={[5, 6, 5]} intensity={1.1} />
            <directionalLight position={[-4, 2, -3]} intensity={0.4} />
            <LadyJusticeModel
              progressRef={progressRef}
              contextVersion={contextVersion}
            />
          </Canvas>
        )}
      </div>

      {/* Degradê inferior mais alto no mobile cobrindo o pedestal e a faixa marcada */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[44vh] md:h-24 bg-linear-to-t from-[#121417] via-[#121417]/95 to-transparent z-20" />

      <div className="hero-intro absolute bottom-10 sm:bottom-12 md:bottom-6 inset-x-4 z-30 flex flex-col items-center gap-1.5 text-center text-[10px] sm:text-[11px] md:text-xs tracking-[0.16em] md:tracking-widest text-[#C5A059] uppercase pointer-events-none">
        <span>Role pra explorar</span>
        <svg
          className="h-4 w-4 animate-bounce text-[#C5A059]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}