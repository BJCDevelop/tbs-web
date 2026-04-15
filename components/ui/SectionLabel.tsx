import { OrangeBar } from './OrangeBar';
import { cn } from '@/lib/utils';

interface SectionLabelProps {
  label: string;
  light?: boolean;
  className?: string;
}

export function SectionLabel({ label, light = false, className }: SectionLabelProps) {
  return (
    <div className={cn('flex items-center gap-3 mb-10', className)}>
      <OrangeBar height="h-4" />
      <span
        className={cn(
          'text-caption uppercase tracking-widest font-display font-700',
          light ? 'text-tbs-orange' : 'text-tbs-orange'
        )}
      >
        {label}
      </span>
    </div>
  );
}
