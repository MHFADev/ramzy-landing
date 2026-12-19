import { useInView } from '../../hooks/useInView';

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SAMPLE_PERCENT = 69;

interface MiniRingProps {
  label: string;
  ariaLabel: string;
}

export function MiniRing({ label, ariaLabel }: MiniRingProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.5 });
  const offset = CIRCUMFERENCE * (1 - (inView ? SAMPLE_PERCENT : 0) / 100);

  return (
    <div className="mini-ring" ref={ref} role="img" aria-label={ariaLabel}>
      <svg viewBox="0 0 140 140" aria-hidden="true" focusable="false">
        <circle className="mini-ring__track" cx="70" cy="70" r={RADIUS} />
        <circle
          className="mini-ring__bar"
          cx="70"
          cy="70"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          transform="rotate(-90 70 70)"
        />
      </svg>
      <div className="mini-ring__text" aria-hidden="true">
        <span className="mini-ring__value num">{SAMPLE_PERCENT}%</span>
        <span className="mini-ring__label">{label}</span>
      </div>
    </div>
  );
}
