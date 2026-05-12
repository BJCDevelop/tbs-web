'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import Image from 'next/image';

type Sender = 'visitor' | 'tbs';

interface Message {
  sender: Sender;
  text:   string;
  delay:  number;
}

const TYPING_LEAD = 1.5;
const CTA_DELAY   = 10.5;

const conversation: Message[] = [
  { sender: 'visitor', text: 'Hola, ¿me pueden ayudar con un tema de equipo?',                                                                                   delay: 0.5 },
  { sender: 'tbs',     text: '¡Hola! Claro que sí. ¿Qué está pasando?',                                                                                         delay: 2   },
  { sender: 'visitor', text: 'Tengo un equipo de 25 personas. Siento que no están alineados y perdemos tiempo en reuniones que no llevan a nada.',               delay: 4   },
  { sender: 'tbs',     text: 'Eso es más común de lo que imaginas. Suena a que hay un punto ciego en la estructura de liderazgo.',                               delay: 6.5 },
  { sender: 'tbs',     text: '¿Te gustaría agendar una sesión diagnóstica gratuita? En 45 minutos te damos un mapa claro de lo que está pasando.',               delay: 8.5 },
];

function TypingIndicator() {
  return (
    <div className="flex gap-1 items-center px-4 py-3 bg-tbs-orange rounded-2xl rounded-tl-sm w-fit">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full bg-tbs-cream/70"
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

function Bubble({ sender, text }: { sender: Sender; text: string }) {
  const isVisitor = sender === 'visitor';
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`flex ${isVisitor ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[78%] px-4 py-3 text-body leading-relaxed ${
          isVisitor
            ? 'bg-[#2C3E50] text-tbs-cream rounded-2xl rounded-tr-sm'
            : 'bg-tbs-orange text-tbs-cream rounded-2xl rounded-tl-sm'
        }`}
      >
        {text}
      </div>
    </motion.div>
  );
}

export function WhatsAppSimulation() {
  const messagesRef = useRef<HTMLDivElement>(null);
  const inView      = useInView(messagesRef, { once: true, margin: '-80px' });

  const [visible,  setVisible]  = useState<number[]>([]);
  const [typing,   setTyping]   = useState<number | null>(null);
  const [showCTA,  setShowCTA]  = useState(false);

  useEffect(() => {
    if (!inView) return;

    const timers: ReturnType<typeof setTimeout>[] = [];

    conversation.forEach((msg, i) => {
      if (msg.sender === 'tbs') {
        timers.push(setTimeout(() => setTyping(i),  (msg.delay - TYPING_LEAD) * 1000));
        timers.push(setTimeout(() => { setTyping(null); setVisible((v) => [...v, i]); }, msg.delay * 1000));
      } else {
        timers.push(setTimeout(() => setVisible((v) => [...v, i]), msg.delay * 1000));
      }
    });

    timers.push(setTimeout(() => setShowCTA(true), CTA_DELAY * 1000));

    return () => timers.forEach(clearTimeout);
  }, [inView]);

  return (
    <section className="bg-[#060d1f] py-32 md:py-48">
      <div className="mx-auto max-w-lg px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* Chat header */}
          <div className="bg-tbs-navy px-4 py-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-tbs-navy border border-tbs-cream/10">
              <Image src="/logo/Recurso_318.png" alt="The Blind Spot" width={40} height={40} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-display font-700 text-tbs-cream text-body leading-tight">the blindspot</p>
              <p className="text-caption text-emerald-400">en línea</p>
            </div>
          </div>

          {/* Messages */}
          <div ref={messagesRef} className="bg-[#060d1f] p-4 flex flex-col gap-3 min-h-[380px]">
            {conversation.map((msg, i) => (
              <div key={i}>
                {visible.includes(i) && <Bubble sender={msg.sender} text={msg.text} />}
                <AnimatePresence>
                  {typing === i && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex justify-start"
                    >
                      <TypingIndicator />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* CTA as fake input */}
            <AnimatePresence>
              {showCTA && (
                <motion.button
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-4 w-full flex items-center gap-3 bg-tbs-cream/10 border border-tbs-cream/20 rounded-2xl px-4 py-3 text-tbs-cream/55 text-body hover:bg-tbs-cream/15 transition-colors duration-200 text-left"
                >
                  <span className="flex-1">Escríbenos tu situación...</span>
                  <span className="text-tbs-orange font-display font-800 text-body-lg">→</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
