import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Wave } from './Wave';
import { useI18n } from '../i18n';
import { assetPath, brandAssets, links } from '../data/links';

export function FinalCta() {
  const { t } = useI18n();

  return (
    <section className="cta on-dark" aria-labelledby="cta-title">
      <div className="container cta__grid">
        <Reveal className="cta__copy">
          <h2 className="cta__title" id="cta-title" lang="en">
            {t.cta.title}
          </h2>
          <p className="cta__body">{t.cta.body}</p>
          <div className="cta__actions">
            <a className="btn btn--primary btn--on-dark" href={links.download} target="_blank" rel="noopener noreferrer">
              <Icon name="download" size={20} />
              {t.cta.download}
            </a>
            <a className="btn btn--on-dark" href={links.repo} target="_blank" rel="noopener noreferrer">
              <Icon name="branch" size={20} />
              {t.cta.github}
            </a>
            <a className="btn btn--on-dark" href={links.donate} target="_blank" rel="noopener noreferrer">
              <Icon name="heart" size={20} />
              {t.cta.support}
            </a>
          </div>
        </Reveal>

        <Reveal className="cta__art" delay={120}>
          <img
            src={assetPath(brandAssets.logo)}
            alt={t.cta.mascotAlt}
            width={512}
            height={512}
            loading="lazy"
            decoding="async"
          />
        </Reveal>
      </div>
      <Wave className="cta__wave" />
    </section>
  );
}
