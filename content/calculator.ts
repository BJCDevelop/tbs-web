export const teamSizes = [
  { value: '1-10',  label: '1 – 10',  count: 7  },
  { value: '11-30', label: '11 – 30', count: 20 },
  { value: '31-50', label: '31 – 50', count: 40 },
  { value: '50+',   label: '50+',     count: 75 },
];

export const painOptions = [
  { value: 'rotacion',  label: 'Alta rotación',       multiplier: 3   },
  { value: 'liderazgo', label: 'Falta de liderazgo',  multiplier: 2   },
  { value: 'desorden',  label: 'Desorden operativo',  multiplier: 1.5 },
  { value: 'delegar',   label: 'No puedo delegar',    multiplier: 2.5 },
];

export const hoursOptions = [
  { value: 'less-2', label: 'Menos de 2h', hours: 1.5 },
  { value: '2-4',    label: '2 – 4h',      hours: 3   },
  { value: '4-6',    label: '4 – 6h',      hours: 5   },
  { value: 'more-6', label: 'Más de 6h',   hours: 7   },
];

export function calculateImpact(teamSize: string, pain: string, hours: string) {
  const team       = teamSizes.find(t => t.value === teamSize)?.count       ?? 20;
  const dailyHours = hoursOptions.find(h => h.value === hours)?.hours       ?? 3;
  const multiplier = painOptions.find(p => p.value === pain)?.multiplier    ?? 2;

  return {
    hoursPerMonth: Math.round(dailyHours * 22),
    strategicCost: Math.round(team * multiplier * 100),
    riskedTalent:  Math.max(1, Math.round(team * 0.15)),
  };
}
