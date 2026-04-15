import { Header }      from '@/components/layout/Header';
import { Footer }      from '@/components/layout/Footer';
import { Hero }        from '@/components/sections/Hero';
import { Manifesto }   from '@/components/sections/Manifesto';
import { Alliances }   from '@/components/sections/Alliances';
import { Gallery }     from '@/components/sections/Gallery';
import { Testimonials } from '@/components/sections/Testimonials';
import { ContactForm } from '@/components/sections/ContactForm';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <Alliances />
        <Gallery />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
