interface Option {
  value: string;
  label: string;
}

interface CalcStepProps {
  question: string;
  options: Option[];
  selected: string;
  onSelect: (value: string) => void;
}

export function CalcStep({ question, options, selected, onSelect }: CalcStepProps) {
  return (
    <div className="flex flex-col gap-8 items-center">
      <p className="font-display font-800 text-display-md text-tbs-navy text-center max-w-lg">{question}</p>
      <div className="flex flex-wrap gap-3 justify-center">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onSelect(opt.value)}
            className={`px-6 py-4 border-2 font-display font-700 text-body transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tbs-navy ${
              selected === opt.value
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
