import { useState } from 'react';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { useI18n } from '../i18n';

export function Faq() {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <Reveal className="faq__intro">
          <p className="eyebrow">{t.faq.eyebrow}</p>
          <h2 className="h-section" id="faq-title">
            {t.faq.title}
          </h2>
        </Reveal>

        <ul className="faq__list">
          {t.faq.items.map((item, index) => {
            const open = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;
            return (
              <Reveal as="li" className={`faq__item ${open ? 'is-open' : ''}`} key={item.q} delay={index * 50}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    className="faq__button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    <span>{item.q}</span>
                    <Icon name="chevronDown" size={22} />
                  </button>
                </h3>
                <div className="faq__panel" id={panelId} role="region" aria-labelledby={buttonId}>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
