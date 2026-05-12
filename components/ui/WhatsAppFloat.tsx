'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed bottom-8 right-8 z-50 group"
        >
          <a
            href="https://wa.me/584000000000" // TODO: Reemplazar con número real del cliente
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chatea con nosotros por WhatsApp"
            className="flex items-center justify-center w-14 h-14 rounded-full bg-tbs-orange shadow-lg hover:scale-110 transition-transform duration-200"
          >
            <MessageCircle className="w-6 h-6 text-tbs-cream" />
          </a>
          <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-tbs-navy text-tbs-cream text-caption whitespace-nowrap rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            Chatea con nosotros
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
