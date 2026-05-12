'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { OrangeDot } from '@/components/ui/OrangeDot';

const words = ['Where', 'others', 'see'];
const line2 = ['processes'];
const line3 = ['We', 'see', 'people'];

function WordReveal({ text, delay = 0, large = false }: { text: string; delay?: number; large?: boolean }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.span
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`inline-block ${large ? 'mr-[0.15em]' : 'mr-[0.2em]'}`}
    >
      {text}
    </motion.span>
  );
}

export function Hero() {
  const prefersReduced = useReducedMotion();
  let wordIndex = 0;

  return (
    <section
      id="inicio"
      className="relative min-h-screen bg-tbs-navy text-tbs-cream flex flex-col justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, #0f2447 0%, #0A1935 60%)' }}
    >
      {/* Horizon line animation */}
      <motion.div
        initial={{ scaleX: 0, transformOrigin: 'left' }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.8, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.2 }}
        className="absolute bottom-[30%] left-0 right-0 h-px bg-tbs-orange/20 pointer-events-none"
      />

      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16 py-32">
        {/* Caption */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-caption uppercase tracking-widest text-tbs-orange mb-8 font-display font-700"
        >
          TBS · CARACAS · VENEZUELA
        </motion.p>

        {/* Tagline */}
        <h1 className="font-display font-black text-display-xl leading-none mb-8" aria-label="Where others see processes. We see people.">
          <div className="block">
            {words.map((w) => {
              const d = (wordIndex++) * 0.15 + 0.3;
              return <WordReveal key={w + d} text={w} delay={d} />;
            })}
          </div>

          <div className="block">
            {line2.map((w) => {
              const d = (wordIndex++) * 0.15 + 0.3;
              return <WordReveal key={w + d} text={w} delay={d} large />;
            })}
            {/* Punctuation OrangeDot */}
            <motion.span
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: wordIndex * 0.15 + 0.3, type: 'spring', stiffness: 300 }}
              className="inline-block align-middle mb-3 ml-1"
            >
              <OrangeDot size="lg" inline />
            </motion.span>
          </div>

          <div className="block">
            {line3.map((w) => {
              const d = (wordIndex++) * 0.15 + 0.3;
              return <WordReveal key={w + d} text={w} delay={d} />;
            })}
            {/* Punctuation OrangeDot for PEOPLE */}
            <motion.span
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: wordIndex * 0.15 + 0.3, type: 'spring', stiffness: 300 }}
              className="inline-block align-middle mb-3 ml-1"
            >
              <OrangeDot size="lg" inline />
            </motion.span>
          </div>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.4 }}
          className="font-editorial italic text-body-lg text-tbs-cream/80 max-w-xl mb-10"
        >
          &ldquo;El 90% de lo que hunde a una empresa está oculto bajo la superficie.&rdquo;
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-tbs-orange text-tbs-cream font-display font-800 text-body-lg hover:bg-tbs-peach transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tbs-cream"
          >
            Agenda tu Sesión Diagnóstica
            <span aria-hidden="true">→</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 right-10 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-caption text-tbs-cream/40 tracking-widest uppercase rotate-90 origin-center mb-4">scroll</span>
        <div className="w-px h-12 bg-tbs-cream/20 relative overflow-hidden">
          <motion.div
            className="absolute inset-x-0 top-0 bg-tbs-orange"
            animate={{ height: ['20%', '100%', '20%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
