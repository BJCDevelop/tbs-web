import { cn } from '@/lib/utils';

interface OrangeDotProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  inline?: boolean;
}

const sizes = {
  xs: 'w-1.5 h-1.5',
  sm: 'w-2.5 h-2.5',
  md: 'w-4 h-4',
  lg: 'w-6 h-6',
  xl: 'w-10 h-10',
};

export function OrangeDot({ size = 'md', className, inline = false }: OrangeDotProps) {
  return (
    <span
      className={cn(
        'rounded-full bg-tbs-orange flex-shrink-0',
        sizes[size],
        inline ? 'inline-block align-middle' : 'block',
        className
      )}
      aria-hidden="true"
    />
  );
}
