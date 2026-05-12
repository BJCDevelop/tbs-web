import { Header }             from '@/components/layout/Header';
import { Footer }             from '@/components/layout/Footer';
import { Hero }               from '@/components/sections/Hero';
import { IcebergSection }     from '@/components/sections/IcebergSection';
import { Manifesto }          from '@/components/sections/Manifesto';
import { Alliances }          from '@/components/sections/Alliances';
import { CostCalculator }     from '@/components/sections/CostCalculator';
import { Gallery }            from '@/components/sections/Gallery';
import { BlindSpotReveal }    from '@/components/sections/BlindSpotReveal';
import { WhatsAppSimulation } from '@/components/sections/WhatsAppSimulation';
import { ContactForm }        from '@/components/sections/ContactForm';
import { WhatsAppFloat }      from '@/components/ui/WhatsAppFloat';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <IcebergSection />
        <Manifesto />
        <Alliances />
        <CostCalculator />
        <Gallery />
        {/* Separador entre Gallery y BlindSpotReveal (ambas navy) */}
        <div className="h-px bg-tbs-orange/25 mx-auto max-w-2xl" />
        <BlindSpotReveal />
        <WhatsAppSimulation />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
