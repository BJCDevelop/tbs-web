'use client';

const companySizes = [
  { value: '1-10',   label: '1 – 10' },
  { value: '11-50',  label: '11 – 50' },
  { value: '51-200', label: '51 – 200' },
  { value: '200+',   label: '200+' },
];

const urgencies = [
  { value: 'inmediato',    label: 'Necesito ayuda ya' },
  { value: '1-3meses',     label: 'En 1 – 3 meses' },
  { value: '3-6meses',     label: 'En 3 – 6 meses' },
  { value: 'explorando',   label: 'Solo estoy explorando' },
];

interface StepContextProps {
  companySize: string;
  urgency: string;
  onChangeSize: (v: string) => void;
  onChangeUrgency: (v: string) => void;
}

function RadioGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <p className="font-display font-700 text-body-lg text-tbs-navy mb-4">{label}</p>
      <div className="flex flex-wrap gap-3">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`px-5 py-3 border-2 font-display font-700 text-body transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tbs-navy ${
              value === opt.value
                ? 'border-tbs-navy bg-tbs-navy text-tbs-cream'
                : 'border-tbs-navy/30 text-tbs-navy hover:border-tbs-navy'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function StepContext({ companySize, urgency, onChangeSize, onChangeUrgency }: StepContextProps) {
  return (
    <div className="flex flex-col gap-10">
      <h3 className="font-display font-800 text-display-md text-tbs-navy">
        Cuéntanos un poco más
      </h3>
      <RadioGroup
        label="¿Cuántas personas tiene tu empresa?"
        options={companySizes}
        value={companySize}
        onChange={onChangeSize}
      />
      <RadioGroup
        label="¿Cuál es tu urgencia?"
        options={urgencies}
        value={urgency}
        onChange={onChangeUrgency}
      />
    </div>
  );
}
