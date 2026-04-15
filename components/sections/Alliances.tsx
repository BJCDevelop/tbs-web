'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { OrangeDot } from '@/components/ui/OrangeDot';
import { OrangeBar } from '@/components/ui/OrangeBar';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { alliances } from '@/content/alliances';

function AllianceCard({ alliance }: { alliance: typeof alliances[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  return (
    <RevealOnScroll>
      <div
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 py-12 border-b border-tbs-cream/10 group cursor-default"
      >
        {/* Left: number + title */}
        <div className="md:col-span-2 flex flex-col justify-start">
          <motion.div style={{ y }} className="relative">
            <span
              className="block font-display font-black text-display-2xl leading-none select-none"
              style={{
                color: 'transparent',
                WebkitTextStroke: '1px rgba(241,241,241,0.2)',
              }}
              aria-hidden="true"
            >
              {alliance.number}
            </span>
            <div className="absolute inset-x-0 bottom-0 h-px bg-tbs-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </motion.div>

          <h3 className="font-display font-black text-display-lg text-tbs-cream mt-4 flex items-center gap-2">
            {alliance.title}
            <OrangeDot
              size="sm"
              inline
              className="group-hover:scale-150 transition-transform duration-200"
            />
          </h3>
        </div>

        {/* Right: pain / solution / outcome */}
        <div className="md:col-span-3 flex flex-col gap-8">
          {[
            { label: 'EL DOLOR',     text: alliance.pain },
            { label: 'LA SOLUCIÓN',  text: alliance.solution },
            { label: 'EL RESULTADO', text: alliance.outcome },
          ].map((item) => (
            <div key={item.label} className="flex gap-4">
              <OrangeBar height="h-full" className="min-h-[1.5rem]" />
              <div>
                <p className="text-caption uppercase tracking-widest text-tbs-orange font-700 mb-2">
                  {item.label}
                </p>
                <p className="text-body-lg text-tbs-cream/80 leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}

          <button className="self-start mt-2 text-tbs-cream/50 hover:text-tbs-orange transition-colors duration-200 text-body font-display font-700 flex items-center gap-1">
            Conocer más <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </RevealOnScroll>
  );
}

export function Alliances() {
  return (
    <section id="alianzas" className="bg-tbs-navy text-tbs-cream py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <RevealOnScroll>
          <SectionLabel label="02 / MODELOS DE ALIANZA" />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h2 className="font-display font-black text-display-xl text-tbs-cream mb-16 leading-tight">
            <span className="font-black">Cómo iluminamos</span>{' '}
            <em className="font-editorial font-normal" style={{ fontStyle: 'italic', color: 'rgba(241,241,241,0.7)' }}>
              tus puntos ciegos
            </em>
            <OrangeDot size="sm" inline className="ml-2 mb-1" />
          </h2>
        </RevealOnScroll>

        <div className="flex flex-col">
          {alliances.map((alliance) => (
            <AllianceCard key={alliance.id} alliance={alliance} />
          ))}
        </div>
      </div>
    </section>
  );
}
