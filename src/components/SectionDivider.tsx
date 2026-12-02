interface WavyDividerProps {
  fillColor: string;
  flip?: boolean;
  className?: string;
}

/**
 * Clean wavy SVG divider for smooth transitions between colored page bands.
 */
export function WavyDivider({ fillColor, flip = false, className = '' }: WavyDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-14 block"
      >
        <path
          d="M0,32 C240,72 480,0 720,32 C960,64 1200,12 1440,36 L1440,72 L0,72 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}

export type EyebrowTone = 'green' | 'saffron' | 'sky' | 'rose' | 'amber' | 'sunshine';

const EYEBROW_TONE_STYLES: Record<EyebrowTone, { bg: string; text: string; border: string; dot: string }> = {
  green: { bg: '#D1FAE5', text: '#064E3B', border: '#1E7B4F', dot: '#1E7B4F' },
  saffron: { bg: '#FFE4C4', text: '#7C2D12', border: '#D96A00', dot: '#D96A00' },
  sky: { bg: '#DBEAFE', text: '#0C4A6E', border: '#0369A1', dot: '#0369A1' },
  rose: { bg: '#FCE7F3', text: '#831843', border: '#BE185D', dot: '#BE185D' },
  amber: { bg: '#FEF3C7', text: '#78350F', border: '#B45309', dot: '#B45309' },
  sunshine: { bg: '#FFC83D', text: '#1F2933', border: '#FFF3C4', dot: '#0F4D33' },
};

function resolveToneFromColor(eyebrowColor?: string, darkBackground?: boolean): EyebrowTone {
  if (darkBackground) return 'sunshine';
  if (!eyebrowColor) return 'green';
  const c = eyebrowColor.toLowerCase();
  if (c.includes('accent') || c.includes('9a3412') || c.includes('f58220')) return 'saffron';
  if (c.includes('0369a1') || c.includes('0284c7')) return 'sky';
  if (c.includes('be185d')) return 'rose';
  if (c.includes('92400e') || c.includes('b45309')) return 'amber';
  return 'green';
}

interface EyebrowBadgeProps {
  children: React.ReactNode;
  tone?: EyebrowTone;
  className?: string;
}

/**
 * Bold, high-contrast boxed highlight for section eyebrows.
 */
export function EyebrowBadge({ children, tone = 'green', className = '' }: EyebrowBadgeProps) {
  const palette = EYEBROW_TONE_STYLES[tone];
  return (
    <p
      style={{
        backgroundColor: palette.bg,
        color: palette.text,
        borderColor: palette.border,
      }}
      className={`eyebrow-box inline-flex items-center gap-2.5 px-4 py-1.5 rounded-lg border-2 text-[18px] sm:text-[19px] font-black uppercase tracking-wide ${className}`}
    >
      <span
        aria-hidden="true"
        className="w-2.5 h-2.5 rounded-xs shrink-0"
        style={{ backgroundColor: palette.dot }}
      />
      <span>{children}</span>
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  eyebrowColor?: string;
  darkBackground?: boolean;
  align?: 'left' | 'center';
  headingId?: string;
}

/**
 * Editorial section heading with highlighted boxed eyebrow label and bold rounded heading.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  eyebrowColor = 'var(--color-primary)',
  darkBackground = false,
  align = 'left',
  headingId,
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const tone = resolveToneFromColor(eyebrowColor, darkBackground);

  return (
    <div className={`space-y-3.5 ${isCentered ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}`}>
      <EyebrowBadge tone={tone}>{eyebrow}</EyebrowBadge>
      <h2
        id={headingId}
        className={`text-[34px] sm:text-[42px] font-extrabold ${
          darkBackground ? 'text-[var(--text-on-deep)]' : 'text-[var(--text-primary)]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-[20px] pt-1 ${
            darkBackground ? 'text-white/95' : 'text-[var(--text-secondary)]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
