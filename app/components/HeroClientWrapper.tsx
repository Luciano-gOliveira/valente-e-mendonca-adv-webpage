'use client';

import dynamic from 'next/dynamic';

const HeroScrollytelling = dynamic(() => import('./HeroScrollytelling'), {
  ssr: false,
  loading: () => (
    <div className="h-screen w-full bg-[#121417] flex items-center justify-center text-[#C5A059] text-xs tracking-widest uppercase">
      Carregando experiência...
    </div>
  ),
});

export default function HeroClientWrapper() {
  return <HeroScrollytelling />;
}