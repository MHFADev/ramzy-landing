import { useI18n } from '../i18n';
import { useInView } from '../hooks/useInView';
import { useCountUp } from '../hooks/useCountUp';
import { factValues } from '../data/facts';
import type { FactValue } from '../data/facts';

interface FactProps {
  value: FactValue;
  label: string;
  unit: string;
}

function Fact({ value, label, unit }: FactProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 });
  const animate = value.to > 1;
  const counted = useCountUp(value.to, inView && animate);
  const shown = animate ? counted : value.to;

  return (
    <div className="fact" ref={ref}>
      <dt className="fact__label">{label}</dt>
      <dd className="fact__value">
        <span className="fact__number num">
          {value.prefix}
          {shown}
        </span>
        <span className="fact__unit">{unit}</span>
      </dd>
    </div>
  );
}

export function Facts() {
  const { t } = useI18n();

  return (
    <section className="facts on-dark" aria-label={t.facts.label}>
      <div className="container">
        <dl className="facts__grid">
          {factValues.map((value, index) => (
            <Fact
              key={t.facts.items[index].label}
              value={value}
              label={t.facts.items[index].label}
              unit={t.facts.units[index]}
            />
          ))}
        </dl>
        <p className="facts__note">{t.facts.note}</p>
      </div>
    </section>
  );
}
