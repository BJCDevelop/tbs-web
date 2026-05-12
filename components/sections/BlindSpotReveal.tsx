'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useMotionValueEvent } from 'framer-motion';
import { blindSpots } from '@/content/blind-spots';

export function BlindSpotReveal() {
  const sectionRef   = useRef<HTMLElement>(null);
  const revealRef    = useRef<HTMLDivElement>(null);
  const touchTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [hasInteracted, setHasInteracted] = useState(false);

  const rawX  = useMotionValue(-2000);
  const rawY  = useMotionValue(-2000);
  const spotX = useSpring(rawX, { damping: 25, stiffness: 200 });
  const spotY = useSpring(rawY, { damping: 25, stiffness: 200 });

  const applyMask = useCallback((x: number, y: number) => {
    const el = revealRef.current;
    if (!el) return;
    const mask = `radial-gradient(circle 140px at ${x}px ${y}px, black 0%, transparent 100%)`;
    el.style.maskImage = mask;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (el.style as any).webkitMaskImage = mask;
  }, []);

  useMotionValueEvent(spotX, 'change', (x) => applyMask(x, spotY.get()));
  useMotionValueEvent(spotY, 'change', (y) => applyMask(spotX.get(), y));

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (!hasInteracted) setHasInteracted(true);
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    rawX.set(-2000);
    rawY.set(-2000);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (!hasInteracted) setHasInteracted(true);
    const touch = e.touches[0];
    rawX.set(touch.clientX - rect.left);
    rawY.set(touch.clientY - rect.top);
    clearTimeout(touchTimeout.current);
    touchTimeout.current = setTimeout(() => {
      rawX.set(-2000);
      rawY.set(-2000);
    }, 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="puntos-ciegos"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      className="relative min-h-screen bg-tbs-navy overflow-hidden select-none md:cursor-none"
    >
      {/* Instruction */}
      <div className="absolute top-10 left-0 right-0 text-center z-20 pointer-events-none">
        <p className="text-caption uppercase tracking-widest text-tbs-orange font-display font-700">
          <span className="hidden md:inline">
            {hasInteracted ? '¿Ya los ves?' : 'Mueve tu cursor para descubrir'}
          </span>
          <span className="md:hidden">
            {hasInteracted ? '¿Ya los ves?' : 'Desliza para descubrir'}
          </span>
        </p>
      </div>

      {/* Background title (barely visible) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <h2 className="font-display font-black text-display-xl text-tbs-cream/[0.06] text-center px-6 leading-none">
          ¿Qué no<br />estás viendo?
        </h2>
      </div>

      {/* Revealed layer — only visible inside the flashlight circle */}
      <div ref={revealRef} className="absolute inset-0 z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[#0f1d35]" />
        {blindSpots.map((spot, i) => (
          <p
            key={i}
            className="absolute font-display font-600 text-tbs-cream leading-tight"
            style={{
              left:      spot.x,
              top:       spot.y,
              transform: `rotate(${spot.rotation}deg)`,
              fontSize:  spot.size,
              maxWidth:  '260px',
            }}
          >
            {spot.text}
          </p>
        ))}
      </div>

      {/* Cursor ring (desktop only) */}
      <motion.div
        style={{ x: spotX, y: spotY, translateX: '-50%', translateY: '-50%' }}
        className="pointer-events-none absolute top-0 left-0 w-64 h-64 rounded-full border border-tbs-orange/30 z-30 hidden md:block"
      />

      {/* CTA */}
      <div className="absolute bottom-16 left-0 right-0 text-center z-20 px-6">
        <p className="font-editorial italic text-body-lg text-tbs-cream/65 mb-6">
          Estos son solo algunos. ¿Quieres saber cuáles son los tuyos?
        </p>
        <a
          href="#contacto"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-8 py-4 bg-tbs-orange text-tbs-cream font-display font-800 text-body-lg hover:bg-tbs-peach transition-colors duration-200"
        >
          Agenda tu Sesión Diagnóstica
          <span aria-hidden="true">→</span>
        </a>
      </div>

      {/* Screen reader content */}
      <ul className="sr-only">
        {blindSpots.map((spot, i) => <li key={i}>{spot.text}</li>)}
      </ul>
    </section>
  );
}
