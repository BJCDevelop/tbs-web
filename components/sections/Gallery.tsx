import { SectionLabel } from '@/components/ui/SectionLabel';
import { OrangeDot } from '@/components/ui/OrangeDot';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

// TODO: Reemplazar con fotos reales del cliente
const placeholders = [
  { label: 'Sesión de diagnóstico — Cliente PYME 2024',         span: 'col-span-12 md:col-span-5', aspect: 'aspect-[4/3]' },
  { label: 'Workshop de liderazgo — Equipo directivo',           span: 'col-span-12 md:col-span-7', aspect: 'aspect-[16/9]' },
  { label: 'Entrevistas de talento — Proceso de selección',      span: 'col-span-12 md:col-span-4', aspect: 'aspect-[3/4]' },
  { label: 'Co-creación de OKRs — Startup B2B',                  span: 'col-span-12 md:col-span-4', aspect: 'aspect-square' },
  { label: 'Feedback estructurado — Plan de carrera',             span: 'col-span-12 md:col-span-4', aspect: 'aspect-[3/4]' },
  { label: 'Fractional HR en acción — Reunión estratégica 2025',  span: 'col-span-12 md:col-span-7', aspect: 'aspect-[4/3]' },
  { label: 'Mapeo de cultura — Diagnóstico organizacional',       span: 'col-span-12 md:col-span-5', aspect: 'aspect-[4/3]' },
];

export function Gallery() {
  return (
    <section id="metodologia" className="bg-tbs-cream text-tbs-navy py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <RevealOnScroll>
          <SectionLabel label="03 / METODOLOGÍA EN ACCIÓN" />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h2 className="font-display font-black text-display-xl text-tbs-navy mb-4 leading-tight">
            Bajamos{' '}
            <em className="font-editorial font-normal" style={{ fontStyle: 'italic' }}>
              al barro
            </em>{' '}
            contigo
            <OrangeDot size="sm" inline className="ml-2 mb-1" />
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <p className="font-editorial italic text-body-lg text-tbs-navy/60 mb-16 max-w-lg">
            No es una galería de logos. Es nuestra arquitectura, en vivo.
          </p>
        </RevealOnScroll>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {placeholders.map((item, i) => (
            <RevealOnScroll key={item.label} delay={i * 0.07} className={item.span}>
              <div
                className={`${item.aspect} relative overflow-hidden bg-tbs-navy group hover:-translate-y-1 transition-transform duration-300`}
              >
                {/* Placeholder content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
                  <OrangeDot size="xl" />
                  <p className="text-tbs-cream/50 text-caption text-center leading-relaxed">
                    {item.label}
                  </p>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-tbs-navy/0 group-hover:bg-tbs-navy/20 transition-colors duration-300" />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
