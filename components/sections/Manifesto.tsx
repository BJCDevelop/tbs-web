import { SectionLabel } from '@/components/ui/SectionLabel';
import { OrangeDot } from '@/components/ui/OrangeDot';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { site } from '@/content/site';
import { Play } from 'lucide-react';

export function Manifesto() {
  return (
    <section id="manifiesto" className="bg-tbs-cream text-tbs-navy py-32 md:py-48">
      <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-16">
        <RevealOnScroll>
          <SectionLabel label="01 / EL MANIFIESTO" />
        </RevealOnScroll>

        {/* Main title */}
        <RevealOnScroll delay={0.1}>
          <h2 className="font-display font-black text-display-xl text-tbs-navy mb-16 leading-tight">
            Esto no es un{' '}
            <em className="font-editorial font-normal not-italic" style={{ fontStyle: 'italic' }}>
              manual de RRHH
            </em>
            . Es una invitación a la{' '}
            <span className="font-black">
              ruptura estratégica
            </span>
            <OrangeDot size="sm" inline className="ml-1 mb-1" />
          </h2>
        </RevealOnScroll>

        {/* TODO: Reemplazar con video real cuando el cliente lo envíe.
            El video debería ser formato horizontal (16:9), adaptado de contenido
            existente de redes sociales de TBS. */}
        <RevealOnScroll delay={0.05}>
          <div className="aspect-video w-full max-w-4xl mx-auto rounded-2xl bg-tbs-navy/10 flex items-center justify-center mb-16">
            <div className="text-center">
              <Play className="w-16 h-16 text-tbs-orange mx-auto mb-4" />
              <p className="text-tbs-navy/50 text-sm">Video institucional — próximamente</p>
            </div>
          </div>
        </RevealOnScroll>

        {/* Body — 2 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-24">
          <RevealOnScroll delay={0.15}>
            <div className="space-y-6 text-body-lg text-tbs-navy/80 leading-relaxed">
              <p>
                Llevamos años observando lo mismo. Empresas jóvenes que crecen en facturación
                pero descuidan a su gente. Fundadores que trabajan 14 horas al día atrapados
                en la operatividad. Equipos talentosos que se van porque nadie los escucha.
                Cultura que nadie diseñó.
              </p>
              <p>
                El 90% de lo que hunde a una empresa está oculto bajo la superficie. La punta
                del iceberg son los logros visibles. La masa sumergida es la cultura.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.25}>
            <div className="space-y-6 text-body-lg text-tbs-navy/80 leading-relaxed">
              <p>
                <strong className="text-tbs-navy font-800">Nosotros atacamos los puntos ciegos.</strong>{' '}
                Los que estancan tu negocio sin que te des cuenta. Los que tu equipo no te dice.
                Los que tú mismo no quieres ver.
              </p>
              <p>
                No somos una agencia de reclutamiento. Somos el socio estratégico que te
                devuelve el control. Para que vuelvas a hacer lo que mejor sabes hacer: dirigir.
              </p>
            </div>
          </RevealOnScroll>
        </div>

        {/* Founders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {site.founders.map((founder, i) => (
            <RevealOnScroll key={founder.name} delay={i * 0.15 + 0.2}>
              <div
                className={`flex gap-6 p-8 border border-tbs-navy/10 bg-white/60 ${
                  i === 1 ? 'md:mt-10' : ''
                }`}
              >
                {/* Avatar */}
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-tbs-navy flex items-center justify-center">
                  <span className="text-tbs-orange font-display font-900 text-body-lg">
                    {founder.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>

                <div>
                  <p className="font-display font-800 text-display-md text-tbs-navy leading-tight mb-1">
                    {founder.name}
                  </p>
                  <p className="font-editorial italic text-tbs-navy/60 text-body mb-4">
                    {founder.role}
                  </p>
                  <p className="text-body text-tbs-navy/70 leading-relaxed">
                    &ldquo;{founder.quote}&rdquo;
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
