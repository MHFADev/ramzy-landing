import { Reveal } from './Reveal';
import { useI18n } from '../i18n';

export function Compare() {
  const { t } = useI18n();
  const c = t.compare;

  return (
    <section className="section compare" id="compare" aria-labelledby="compare-title">
      <div className="container compare__grid">
        <Reveal className="compare__intro">
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 className="h-section" id="compare-title">
            {c.title}
          </h2>
          <p className="lede">{c.intro}</p>
        </Reveal>

        <Reveal className="compare__table-wrap" delay={100}>
          <table className="compare__table">
            <caption className="sr-only">{c.caption}</caption>
            <thead>
              <tr>
                <th scope="col">{c.headers[0]}</th>
                <th scope="col" className="is-ramzy">
                  {c.headers[1]}
                </th>
                <th scope="col">{c.headers[2]}</th>
              </tr>
            </thead>
            <tbody>
              {c.rows.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  <td className="is-ramzy num">{row[1]}</td>
                  <td>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
