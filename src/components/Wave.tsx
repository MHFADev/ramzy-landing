import { useInView } from '../hooks/useInView';

interface WaveProps {
  label?: string;
  className?: string;
}

const PATH =
  'M0 46 C 80 46, 130 28, 210 32 S 340 60, 430 46 S 570 18, 670 30 S 810 62, 910 42 S 1070 22, 1200 34';

export function Wave({ label, className = '' }: WaveProps) {
  const [ref, inView] = useInView<SVGSVGElement>({ threshold: 0.4 });
  return (
    <svg
      ref={ref}
      className={`wave ${inView ? 'is-drawn' : ''} ${className}`.trim()}
      viewBox="0 0 1200 80"
      preserveAspectRatio="none"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path
        d={PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
