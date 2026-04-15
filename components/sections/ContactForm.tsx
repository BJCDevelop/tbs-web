import { SectionLabel } from '@/components/ui/SectionLabel';
import { OrangeDot } from '@/components/ui/OrangeDot';
import { ConversationalForm } from '@/components/form/ConversationalForm';

export function ContactForm() {
  return (
    <section id="contacto" className="bg-tbs-orange py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: copy */}
          <div>
            <SectionLabel label="05 / EL FILTRO ESTRATÉGICO" />

            <h2 className="font-display font-black text-display-xl text-tbs-cream mb-6 leading-tight">
              Esto{' '}
              <span className="font-black">no es un buzón</span>
              . Es el{' '}
              <span className="font-black">primer paso</span>
              <OrangeDot size="sm" inline className="ml-2 mb-1 bg-tbs-navy" />
            </h2>

            <p className="font-editorial italic text-body-lg text-tbs-navy/80 max-w-md">
              Contanos qué te trae por aquí. Kevin o Valentina te van a escribir en menos de 24 horas.
            </p>
          </div>

          {/* Right: form */}
          <div className="bg-tbs-cream p-8 md:p-12">
            <ConversationalForm />
          </div>
        </div>
      </div>
    </section>
  );
}
