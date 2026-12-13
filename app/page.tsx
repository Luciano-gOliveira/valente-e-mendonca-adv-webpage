import Navbar from './components/Navbar';
import HeroClientWrapper from './components/HeroClientWrapper';
import PracticeAreasSection from './components/PracticeAreasSection';
import CredibilityAndWhatsAppSection from './components/CredibilityAndWhatsAppSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121417] text-white">
      <Navbar />
      <HeroClientWrapper />
      <PracticeAreasSection />
      <CredibilityAndWhatsAppSection />
      <Footer />
    </main>
  );
}