'use client';

import { painPoints } from '@/content/pain-points';

// Fixed 3 pain points for reproducibility in demo
const demoPainPoints = painPoints.slice(0, 3);

interface StepPainPointProps {
  value: string;
  onChange: (value: string) => void;
}

export function StepPainPoint({ value, onChange }: StepPainPointProps) {
  return (
    <div>
      <h3 className="font-display font-800 text-display-md text-tbs-navy mb-8">
        ¿Qué te trae por aquí?
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {demoPainPoints.map((point) => (
          <button
            key={point.id}
            type="button"
            onClick={() => onChange(point.id)}
            className={`p-6 border-2 text-left font-display font-700 text-body-lg transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tbs-navy ${
              value === point.id
                ? 'border-tbs-navy bg-tbs-navy text-tbs-cream'
                : 'border-tbs-navy text-tbs-navy hover:bg-tbs-navy hover:text-tbs-cream'
            }`}
          >
            {point.label}
          </button>
        ))}
      </div>
    </div>
  );
}
