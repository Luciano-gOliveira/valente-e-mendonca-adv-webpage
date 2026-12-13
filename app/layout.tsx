import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
});

export const metadata: Metadata = {
  title: {
    default: 'Valente & Mendonça | Advogados Associados',
    template: '%s | Valente & Mendonça',
  },
  description:
    'Advocacia estratégica e assessoria jurídica em Direito Corporativo & Societário, Direito Tributário, Contencioso de Alta Complexidade e Direito Digital.',
  keywords: [
    'Valente e Mendonça',
    'advocacia estratégica',
    'direito corporativo',
    'direito tributário',
    'contencioso estratégico',
    'direito digital',
  ],
  openGraph: {
    title: 'Valente & Mendonça | Advogados Associados',
    description:
      'Segurança jurídica para grandes decisões. Scrollytelling 3D interativo, áreas de atuação e atendimento direto via WhatsApp.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Valente & Mendonça Advogados Associados',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased bg-[#121417] text-white">
        {children}
      </body>
    </html>
  );
}