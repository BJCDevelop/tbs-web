'use client';

import { useEffect, useState } from 'react';
import { animate } from 'framer-motion';
import { Clock, TrendingDown, UserMinus } from 'lucide-react';

interface CalcResultProps {
  hoursPerMonth: number;
  strategicCost: number;
  riskedTalent:  number;
  onReset: () => void;
}

function useCountUp(target: number, duration = 1.8) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    setValue(0);
    const controls = animate(0, target, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return controls.stop;
  }, [target, duration]);
  return value;
}

function MetricCard({
  icon: Icon,
  target,
  unit,
  label,
}: {
  icon: React.ElementType;
  target: number;
  unit: string;
  label: string;
}) {
  const animated = useCountUp(target);
  return (
    <div className="flex flex-col items-center text-center p-8 border border-tbs-navy/10 bg-white/50">
      <Icon className="w-8 h-8 text-tbs-orange mb-4" strokeWidth={1.5} />
      <span className="font-display font-black text-display-lg text-tbs-orange mb-1">
        {animated.toLocaleString('es')}
      </span>
      <p className="text-body text-tbs-navy/70">{unit}</p>
      <p className="text-caption text-tbs-navy/40 mt-1 uppercase tracking-wider">{label}</p>
    </div>
  );
}

export function CalcResult({ hoursPerMonth, strategicCost, riskedTalent, onReset }: CalcResultProps) {
  return (
    <div className="flex flex-col items-center gap-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl">
        <MetricCard icon={Clock}        target={hoursPerMonth} unit="horas/mes en operatividad"    label="horas perdidas"   />
        <MetricCard icon={TrendingDown} target={strategicCost} unit="USD/mes en productividad"     label="costo estimado"   />
        <MetricCard icon={UserMinus}    target={riskedTalent}  unit="personas en riesgo de fuga"   label="talento en riesgo" />
      </div>

      <p className="font-editorial italic text-body-lg text-tbs-navy/80 text-center max-w-xl">
        Esto no es un diagnóstico formal — es una señal.<br />
        Si estos números te resultan familiares, hablemos.
      </p>

      <div className="flex flex-col items-center gap-3">
        <a
          href="#contacto"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-8 py-4 bg-tbs-orange text-tbs-cream font-display font-800 text-body-lg hover:bg-tbs-peach transition-colors duration-200"
        >
          Agenda tu Sesión Diagnóstica Gratuita
          <span aria-hidden="true">→</span>
        </a>
        <button
          type="button"
          onClick={onReset}
          className="text-tbs-navy/40 hover:text-tbs-navy text-caption font-display font-600 transition-colors duration-200 underline underline-offset-2"
        >
          Recalcular
        </button>
      </div>

      <p className="text-caption text-tbs-navy/35 text-center max-w-md italic">
        Estimaciones basadas en promedios del sector. Un diagnóstico real requiere una inmersión profunda en tu organización.
      </p>
    </div>
  );
}
