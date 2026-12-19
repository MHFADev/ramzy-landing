import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { useI18n } from '../i18n';
import { links } from '../data/links';

export function HowItWorks() {
  const { t } = useI18n();
  const h = t.how;

  return (
    <section className="section how" id="how" aria-labelledby="how-title">
      <div className="container how__grid">
        <Reveal className="how__intro">
          <p className="eyebrow">{h.eyebrow}</p>
          <h2 className="how__lead" id="how-title">
            {h.lead}
          </h2>
          <p className="lede">{h.body}</p>
        </Reveal>

        <ul className="how__modes" aria-label={h.modesLabel}>
          {h.modes.map((mode, index) => (
            <Reveal as="li" className="mode" key={mode.name} delay={index * 90}>
              <div className="mode__head">
                <h3>{mode.name}</h3>
                <span className="mode__tag">{mode.tag}</span>
              </div>
              <p>{mode.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>

      <div className="container">
        <Reveal className="steps-panel panel panel--dark on-dark">
          <div className="steps-panel__head">
            <h3 className="steps-panel__title">{h.stepsTitle}</h3>
            <a className="btn btn--primary btn--on-dark" href={links.download} target="_blank" rel="noopener noreferrer">
              <Icon name="download" size={20} />
              {t.nav.download}
            </a>
          </div>
          <ol className="steps">
            {h.steps.map((step, index) => (
              <li key={step.title}>
                <span className="steps__num num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h4>{step.title}</h4>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
