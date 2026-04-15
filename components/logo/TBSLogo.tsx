import { cn } from '@/lib/utils';

interface TBSLogoProps {
  variant?: 'full' | 'mark' | 'horizontal';
  theme?: 'light' | 'dark';
  className?: string;
}

export function TBSLogo({ variant = 'full', theme = 'light', className }: TBSLogoProps) {
  // 'light' = logo claro (cream) para fondos oscuros
  // 'dark'  = logo oscuro (navy) para fondos claros
  const textColor = theme === 'light' ? '#F1F1F1' : '#0A1935';

  if (variant === 'horizontal') {
    return (
      <span
        className={cn('inline-flex items-center gap-2 leading-none', className)}
        aria-label="The Blind Spot"
      >
        {/* Wordmark */}
        <span className="inline-flex items-baseline font-display font-black tracking-tight text-xl">
          <span style={{ color: textColor }}>bl</span>
          <span
            className="inline-block bg-tbs-orange rounded-sm mx-px"
            style={{ width: '0.18em', height: '0.9em', verticalAlign: 'baseline', position: 'relative', top: '0.05em' }}
            aria-hidden="true"
          />
          <span style={{ color: textColor }}>ndsp</span>
          <span
            className="inline-block rounded-full bg-tbs-orange mx-px"
            style={{ width: '0.6em', height: '0.6em', verticalAlign: 'middle' }}
            aria-hidden="true"
          />
          <span style={{ color: textColor }}>t</span>
        </span>
        {/* Tagline */}
        <span
          className="font-editorial italic text-xs tracking-wide hidden sm:inline"
          style={{ color: textColor, opacity: 0.5 }}
        >
          hr boutique
        </span>
      </span>
    );
  }

  if (variant === 'mark') {
    return (
      <span
        className={cn('inline-flex items-baseline font-display font-black text-2xl', className)}
        aria-label="The Blind Spot"
      >
        <span style={{ color: textColor }}>b</span>
        <span
          className="inline-block rounded-full bg-tbs-orange mx-0.5"
          style={{ width: '0.55em', height: '0.55em', verticalAlign: 'middle' }}
          aria-hidden="true"
        />
      </span>
    );
  }

  return (
    <span
      className={cn('inline-flex flex-col leading-none', className)}
      aria-label="The Blind Spot"
    >
      {/* "the" in editorial italic */}
      <span
        className="font-editorial italic text-sm tracking-wide"
        style={{ color: textColor, opacity: 0.75 }}
      >
        the
      </span>

      {/* "blindspot" wordmark with brand elements */}
      <span className="inline-flex items-baseline font-display font-black tracking-tight text-2xl md:text-3xl">
        <span style={{ color: textColor }}>bl</span>
        {/* "i" replaced by orange vertical bar */}
        <span
          className="inline-block bg-tbs-orange rounded-sm mx-px"
          style={{ width: '0.18em', height: '1em', verticalAlign: 'baseline', position: 'relative', top: '0.05em' }}
          aria-hidden="true"
        />
        <span style={{ color: textColor }}>ndsp</span>
        {/* "o" replaced by orange circle */}
        <span
          className="inline-block rounded-full bg-tbs-orange mx-px"
          style={{ width: '0.65em', height: '0.65em', verticalAlign: 'middle' }}
          aria-hidden="true"
        />
        <span style={{ color: textColor }}>t</span>
      </span>
    </span>
  );
}
