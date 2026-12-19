import { Icon } from './Icon';
import { PhoneMockup } from './PhoneMockup';
import { Wave } from './Wave';
import { useI18n } from '../i18n';
import { assetPath, brandAssets, links } from '../data/links';

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 className="hero__title" id="hero-title" lang="en">
            <span className="hero__line">{t.hero.title1}</span>
            <span className="hero__line hero__line--mark">{t.hero.title2}</span>
          </h1>
          <p className="lede hero__sub">{t.hero.sub}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={links.download} target="_blank" rel="noopener noreferrer">
              <Icon name="download" size={20} />
              {t.hero.download}
            </a>
            <a className="btn btn--ghost" href={links.repo} target="_blank" rel="noopener noreferrer">
              <Icon name="branch" size={20} />
              {t.hero.github}
            </a>
          </div>
          <ul className="hero__chips" aria-label={t.hero.chipsLabel}>
            {t.hero.chips.map((chip) => (
              <li key={chip}>
                <Icon name="check" size={16} />
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__stage">
          <div className="hero__block" aria-hidden="true" />
          <img
            className="hero__mascot"
            src={assetPath(brandAssets.logo)}
            alt=""
            width={512}
            height={512}
            decoding="async"
          />
          <PhoneMockup alt={t.hero.phoneAlt} eager className="hero__phone" />
          <p className="hero__tag">
            <Icon name="bolt" size={18} />
            {t.hero.boostTag}
          </p>
        </div>
      </div>
      <Wave className="hero__wave" label={t.hero.waveLabel} />
    </section>
  );
}
