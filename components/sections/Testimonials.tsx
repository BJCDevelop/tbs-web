// DESACTIVADO TEMPORALMENTE — El cliente planea reactivar esta sección
// cuando tenga testimonios reales en video (estimado: ~1 mes desde abril 2026).
// Para reactivar: agregar <Testimonials /> en app/page.tsx y el link "Resultados" en Header.
import { SectionLabel } from '@/components/ui/SectionLabel';
import { OrangeDot } from '@/components/ui/OrangeDot';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { testimonials } from '@/content/testimonials';

function TestimonialCard({ t, delay }: { t: typeof testimonials[0]; delay: number }) {
  return (
    <RevealOnScroll delay={delay}>
      <div className="flex flex-col h-full group cursor-default">
        {/* ANTES */}
        <div className="flex-1 bg-tbs-slate p-8 flex flex-col gap-4">
          <p className="text-caption uppercase tracking-widest text-tbs-orange font-700">Antes</p>
          <blockquote className="font-editorial italic text-body-lg text-tbs-cream/70 leading-relaxed flex-1">
            &ldquo;{t.before}&rdquo;
          </blockquote>
        </div>

        {/* DESPUÉS */}
        <div className="flex-1 bg-tbs-orange p-8 flex flex-col gap-4 group-hover:gap-5 transition-all duration-300">
          <p className="text-caption uppercase tracking-widest text-tbs-navy font-700">Después</p>
          <blockquote className="font-editorial italic text-body-lg text-tbs-navy leading-relaxed flex-1">
            &ldquo;{t.after}&rdquo;
          </blockquote>
          <footer className="mt-auto pt-4 border-t border-tbs-navy/20">
            <p className="font-display font-800 text-tbs-navy text-body">{t.author.name}</p>
            <p className="text-tbs-navy/70 text-caption">
              {t.author.role} · {t.author.company}
            </p>
          </footer>
        </div>
      </div>
    </RevealOnScroll>
  );
}

export function Testimonials() {
  return (
    <section id="resultados" className="bg-tbs-navy text-tbs-cream py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <RevealOnScroll>
          <SectionLabel label="04 / EL ROI HUMANO" />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h2 className="font-display font-black text-display-xl text-tbs-cream mb-16 leading-tight">
            La cultura{' '}
            <em className="font-editorial font-normal" style={{ fontStyle: 'italic' }}>
              genera dinero
            </em>
            . Y tranquilidad
            <OrangeDot size="sm" inline className="ml-2 mb-1" />
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-2">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.author.name} t={t} delay={i * 0.12 + 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}
