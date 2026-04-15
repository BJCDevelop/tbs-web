'use client';

import { motion } from 'framer-motion';
import { OrangeDot } from '@/components/ui/OrangeDot';

export function StepConfirmation() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center text-center gap-8 py-8"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
      >
        <OrangeDot size="xl" className="w-20 h-20 bg-tbs-navy" />
      </motion.div>

      <div>
        <h3 className="font-display font-black text-display-lg text-tbs-navy mb-4">
          Listo
          <OrangeDot size="sm" inline className="ml-1 mb-1" />
        </h3>
        <p className="font-editorial italic text-body-lg text-tbs-navy/80 max-w-md">
          Recibimos tu mensaje. Kevin o Valentina te van a escribir en menos de 24 horas.
        </p>
      </div>
    </motion.div>
  );
}
