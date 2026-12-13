'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, useGLTF } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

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

      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        -0.35 + progress * 0.25,
        0.12
      );
    }

    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      5.6 - progress * 1.4,
      0.12
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      0.35 + progress * 0.35,
      0.12
    );
  });

  return (
    <group ref={groupRef} position={[1.15, -0.35, 0]} rotation={[0, -0.24, 0]}>
      <Center scale={1.8}>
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
        { y: -65, ease: 'none', duration: 3.5 },
        0
      );
      pinTimeline.to(
        '.parallax-frame-inner',
        { y: -120, ease: 'none', duration: 3.5 },
        0
      );
      pinTimeline.to(
        '.parallax-ticks',
        { y: -90, ease: 'none', duration: 3.5 },
        0
      );

      pinTimeline
        .to('.slide-1', { opacity: 0, y: -30, duration: 1 }, 0.1)
        .fromTo(
          '.slide-2',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1 },
          0.8
        )
        .to('.slide-2', { opacity: 0, y: -30, duration: 1 }, 1.8)
        .fromTo(
          '.slide-3',
          { opacity: 0, y: 30 },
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
          className="hero-intro opacity-35 parallax-wordmark select-none absolute right-[-4%] md:right-[3%] top-[24%] font-serif text-[7.5rem] md:text-[12.5rem] leading-none tracking-[0.14em] text-white/3"
        >
          IUSTITIA
        </div>

        <div
          className="parallax-glow-gold absolute right-[12%] md:right-[18%] top-[16%] h-95 w-95 md:h-120 md:w-120 rounded-full blur-3xl opacity-30"
          style={{
            background:
              'radial-gradient(circle, rgba(197,160,89,0.20) 0%, rgba(197,160,89,0.04) 52%, transparent 74%)',
          }}
        />

        <div className="hero-intro parallax-frame-outer hidden md:block absolute top-24 bottom-20 right-14 w-[36%] border border-white/9" />

        <div className="hero-intro parallax-frame-inner hidden md:block absolute top-24 bottom-20 right-[26%] w-px bg-[#C5A059]/[0.14]">
          <div className="absolute top-[36%] -left-16 w-32 h-px bg-white/8" />
          <div className="absolute bottom-[28%] -left-16 w-32 h-px bg-white/6" />
        </div>

        <div className="hero-intro parallax-ticks hidden lg:flex flex-col items-end gap-2 absolute right-6 top-1/2 -translate-y-1/2 text-[10px] tracking-[0.2em] text-white/35 uppercase">
          <span>AXIS</span>
          <span className="h-10 w-px bg-[#C5A059]/35 mr-2" />
          <span>SCROLL</span>
        </div>
      </div>

      <div className="absolute left-6 md:left-16 top-1/2 -translate-y-1/2 w-[88%] md:w-[40%] z-20 text-white pointer-events-none">
        <div className="slide-1 absolute top-0 left-0">
          <span className="hero-intro inline-block text-[#C5A059] text-xs md:text-sm tracking-[0.2em] font-medium">
            01 / TRADIÇÃO
          </span>
          <h1 className="hero-intro text-3xl md:text-5xl font-serif mt-4 leading-tight">
            A DEFESA DE SEUS DIREITOS COM RIGOR E SOLIDEZ
          </h1>
          <p className="hero-intro text-gray-400 mt-6 text-base md:text-lg">
            Advocacia de alta performance e assessoria estratégica em direito
            corporativo e tributário.
          </p>
        </div>

        <div className="slide-2 absolute top-0 left-0 opacity-0">
          <span className="text-[#C5A059] text-xs md:text-sm tracking-[0.2em] font-medium">
            02 / INDEPENDÊNCIA
          </span>
          <h2 className="text-3xl md:text-5xl font-serif mt-4 leading-tight">
            EQUILÍBRIO E IMPARCIALIDADE NA JUSTIÇA
          </h2>
          <p className="text-gray-400 mt-6 text-base md:text-lg">
            Atuação técnica pautada pela precisão jurídica e ética intransigente
            perante tribunais superiores.
          </p>
        </div>

        <div className="slide-3 absolute top-0 left-0 opacity-0">
          <span className="text-[#C5A059] text-xs md:text-sm tracking-[0.2em] font-medium">
            03 / RESULTADOS
          </span>
          <h2 className="text-3xl md:text-5xl font-serif mt-4 leading-tight">
            SEGURANÇA JURÍDICA PARA GRANDES DECISÕES
          </h2>
          <p className="text-gray-400 mt-6 text-base md:text-lg">
            Análise preventiva e contencioso de alta complexidade desenhados sob
            medida para o seu negócio.
          </p>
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

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#121417] via-[#121417]/70 to-transparent z-20" />

      <div className="hero-intro absolute bottom-6 left-1/2 -translate-x-1/2 z-30 text-center text-[11px] md:text-xs tracking-widest text-[#C5A059] uppercase pointer-events-none">
        Scroll para explorar • Modelo 3D Interativo
      </div>
    </div>
  );
}