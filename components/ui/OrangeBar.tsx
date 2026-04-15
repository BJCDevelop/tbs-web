import { cn } from '@/lib/utils';

interface OrangeBarProps {
  height?: string;
  className?: string;
  horizontal?: boolean;
}

export function OrangeBar({ height = 'h-8', className, horizontal = false }: OrangeBarProps) {
  if (horizontal) {
    return (
      <div className={cn('w-full h-px bg-tbs-orange/30', className)} />
    );
  }
  return (
    <div className={cn('w-1.5 flex-shrink-0 bg-tbs-orange rounded-full', height, className)} />
  );
}
