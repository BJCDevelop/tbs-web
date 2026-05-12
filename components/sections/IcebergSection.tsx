'use client';

import { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

const keywords = ['Cultura', 'Rotación', 'Burnout', 'Desalineación', 'Puntos ciegos'];

export function IcebergSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const quoteOpacity  = useTransform(scrollYProgress, [0.05, 0.35], [0, 1]);
  const quoteY        = useTransform(scrollYProgress, [0.05, 0.35], [40, 0]);
  const tagsOpacity   = useTransform(scrollYProgress, [0.3,  0.58], [0, 1]);
  const tagsY         = useTransform(scrollYProgress, [0.3,  0.58], [30, 0]);
  const ctaOpacity    = useTransform(scrollYProgress, [0.55, 0.8 ], [0, 1]);
  const ctaY          = useTransform(scrollYProgress, [0.55, 0.8 ], [20, 0]);

  return (
    <div ref={containerRef} className="relative h-[200vh] bg-tbs-navy">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">

        {/* ── ZONA SUPERFICIE (40% superior) ─────────────────── */}
        <div className="h-[42%] flex flex-col items-center justify-center px-6 gap-3 bg-tbs-navy">
          <p className="text-caption uppercase tracking-widest text-tbs-orange font-display font-700">
            La superficie · lo visible
          </p>
          <h2 className="font-display font-black text-display-xl text-tbs-cream text-center leading-none max-w-3xl">
            Logros, metas, resultados<span className="text-tbs-orange">.</span>
          </h2>
          <p className="text-tbs-cream/50 text-body text-center max-w-sm mt-1">
            El 10% que todos ven.
          </p>
        </div>

        {/* ── LÍNEA DEL AGUA ──────────────────────────────────── */}
        <div className="relative flex-none z-10">
          <div className="flex items-center gap-4 px-8 md:px-20">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-sky-400/60" />
            <span className="text-sky-400/80 text-caption font-display font-700 uppercase tracking-widest whitespace-nowrap shrink-0 py-2">
              ↓ bajo la superficie
            </span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-sky-400/60 to-sky-400/60" />
          </div>
          <div className="h-6 bg-gradient-to-b from-sky-400/10 to-transparent" />
        </div>

        {/* ── ZONA PROFUNDIDAD (resto inferior) ───────────────── */}
        <div className="flex-1 bg-[#060d1f] flex flex-col items-center justify-center px-6 gap-8">
          <motion.p
            style={{ opacity: quoteOpacity, y: quoteY }}
            className="font-editorial italic text-body-lg md:text-display-md text-tbs-cream/85 text-center max-w-2xl"
          >
            &ldquo;El 90% de lo que hunde a una empresa<br className="hidden md:block" /> está oculto bajo la superficie.&rdquo;
          </motion.p>

          <motion.div
            style={{ opacity: tagsOpacity, y: tagsY }}
            className="flex flex-wrap gap-3 justify-center"
          >
            {keywords.map((word) => (
              <span
                key={word}
                className="px-4 py-2 border border-tbs-cream/20 text-tbs-cream/60 font-display font-500 text-body"
              >
                {word}
              </span>
            ))}
          </motion.div>

          <motion.a
            style={{ opacity: ctaOpacity, y: ctaY }}
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-tbs-orange text-tbs-cream font-display font-800 text-body-lg hover:bg-tbs-peach transition-colors duration-200"
          >
            Agenda tu Sesión Diagnóstica
            <span aria-hidden="true">→</span>
          </motion.a>
        </div>

      </div>
    </div>
  );
}
